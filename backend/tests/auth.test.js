jest.mock("../src/models/User.model", () => ({
  create: jest.fn(),
  findByEmail: jest.fn(),
  findById: jest.fn(),
  updateProfile: jest.fn(),
  updatePasswordHash: jest.fn(),
  deleteById: jest.fn(),
  updateRefreshTokenHash: jest.fn(),
  clearRefreshTokenHash: jest.fn(),
}));

jest.mock("../src/models/Role.model", () => ({
  findDefaultUserRole: jest.fn(),
}));

jest.mock("bcryptjs", () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

const request = require("supertest");
const bcrypt = require("bcryptjs");
const app = require("../src/app");
const User = require("../src/models/User.model");
const Role = require("../src/models/Role.model");
const { signAccessToken } = require("../src/services/token.service");

describe("auth routes", () => {
  const user = {
    id: "user-id",
    email: "user@example.com",
    firstName: "Jane",
    lastName: "Doe",
    birthDate: "1998-03-14",
    passwordHash: "hashed-password",
    roleId: 1,
    role: "user",
    refreshTokenHash: "hashed-refresh-token",
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("registers a new user and returns tokens", async () => {
    User.findByEmail.mockResolvedValueOnce(null);
    Role.findDefaultUserRole.mockResolvedValueOnce({ id: 1, name: "user" });
    bcrypt.hash
      .mockResolvedValueOnce("hashed-password")
      .mockResolvedValueOnce("hashed-refresh-token");
    User.create.mockResolvedValueOnce(user);
    User.updateRefreshTokenHash.mockResolvedValueOnce({
      ...user,
      refreshTokenHash: "hashed-refresh-token",
    });

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        email: "user@example.com",
        password: "Password123!",
        firstName: "Jane",
        lastName: "Doe",
      });

    expect(response.status).toBe(201);
    expect(response.body.user).toEqual({
      id: "user-id",
      email: "user@example.com",
      firstName: "Jane",
      lastName: "Doe",
      birthDate: "1998-03-14",
      role: "user",
      createdAt: user.createdAt.toISOString(),
    });
    expect(response.body.accessToken).toEqual(expect.any(String));
    expect(response.body.refreshToken).toEqual(expect.any(String));
    expect(User.create).toHaveBeenCalledWith({
      email: "user@example.com",
      passwordHash: "hashed-password",
      roleId: 1,
      firstName: "Jane",
      lastName: "Doe",
    });
  });

  it("returns the current authenticated user", async () => {
    const accessToken = signAccessToken(user);
    User.findById.mockResolvedValueOnce(user);

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(response.status).toBe(200);
    expect(response.body.user.email).toBe("user@example.com");
    expect(response.body.user.firstName).toBe("Jane");
    expect(response.body.user.lastName).toBe("Doe");
  });

  it("updates the authenticated user profile", async () => {
    const accessToken = signAccessToken(user);
    const updatedUser = {
      ...user,
      email: "updated@example.com",
      firstName: "Janet",
      birthDate: "1999-04-20",
    };

    User.findByEmail.mockResolvedValueOnce(null);
    User.updateProfile.mockResolvedValueOnce(updatedUser);

    const response = await request(app)
      .patch("/api/auth/me")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        email: "updated@example.com",
        firstName: "Janet",
        lastName: "Doe",
        birthDate: "1999-04-20",
      });

    expect(response.status).toBe(200);
    expect(response.body.user.email).toBe("updated@example.com");
    expect(response.body.user.firstName).toBe("Janet");
    expect(User.updateProfile).toHaveBeenCalledWith("user-id", {
      email: "updated@example.com",
      firstName: "Janet",
      lastName: "Doe",
      birthDate: "1999-04-20",
    });
  });

  it("updates the authenticated user password", async () => {
    const accessToken = signAccessToken(user);

    User.findById.mockResolvedValueOnce(user);
    bcrypt.compare.mockResolvedValueOnce(true);
    bcrypt.hash.mockResolvedValueOnce("new-hashed-password");
    User.updatePasswordHash.mockResolvedValueOnce({
      ...user,
      passwordHash: "new-hashed-password",
    });

    const response = await request(app)
      .patch("/api/auth/password")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        currentPassword: "Password123!",
        newPassword: "NewPassword123!",
      });

    expect(response.status).toBe(204);
    expect(User.updatePasswordHash).toHaveBeenCalledWith("user-id", "new-hashed-password");
  });

  it("deletes the authenticated user account", async () => {
    const accessToken = signAccessToken(user);

    User.findById.mockResolvedValueOnce(user);
    bcrypt.compare.mockResolvedValueOnce(true);
    User.deleteById.mockResolvedValueOnce(true);

    const response = await request(app)
      .delete("/api/auth/me")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ password: "Password123!" });

    expect(response.status).toBe(204);
    expect(User.deleteById).toHaveBeenCalledWith("user-id");
  });

  it("rejects register when email already exists", async () => {
    User.findByEmail.mockResolvedValueOnce(user);

    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "user@example.com", password: "Password123!" });

    expect(response.status).toBe(409);
    expect(response.body.error).toMatch(/already registered/i);
  });

  it("rejects register with an invalid email", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "invalid-email", password: "Password123!" });

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/email format/i);
    expect(User.findByEmail).not.toHaveBeenCalled();
  });

  it("logs in an existing user", async () => {
    User.findByEmail.mockResolvedValueOnce(user);
    bcrypt.compare.mockResolvedValueOnce(true);
    bcrypt.hash.mockResolvedValueOnce("new-refresh-hash");
    User.updateRefreshTokenHash.mockResolvedValueOnce(user);

    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "user@example.com", password: "Password123!" });

    expect(response.status).toBe(200);
    expect(response.body.accessToken).toEqual(expect.any(String));
    expect(response.body.refreshToken).toEqual(expect.any(String));
  });

  it("rejects login with invalid credentials", async () => {
    User.findByEmail.mockResolvedValueOnce(user);
    bcrypt.compare.mockResolvedValueOnce(false);

    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "user@example.com", password: "wrong-password" });

    expect(response.status).toBe(401);
    expect(response.body.error).toMatch(/invalid email or password/i);
  });

  it("rejects refresh without a refresh token", async () => {
    const response = await request(app).post("/api/auth/refresh").send({});

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/refresh token is required/i);
  });

  it("refreshes tokens when refresh token is valid", async () => {
    User.findByEmail.mockResolvedValueOnce(user);
    bcrypt.compare.mockResolvedValueOnce(true);
    bcrypt.hash
      .mockResolvedValueOnce("first-refresh-hash")
      .mockResolvedValueOnce("second-refresh-hash");
    User.updateRefreshTokenHash.mockResolvedValue(user);

    const loginResponse = await request(app)
      .post("/api/auth/login")
      .send({ email: "user@example.com", password: "Password123!" });

    User.findById.mockResolvedValueOnce({
      ...user,
      refreshTokenHash: "first-refresh-hash",
    });
    bcrypt.compare.mockResolvedValueOnce(true);

    const response = await request(app)
      .post("/api/auth/refresh")
      .send({ refreshToken: loginResponse.body.refreshToken });

    expect(response.status).toBe(200);
    expect(response.body.accessToken).toEqual(expect.any(String));
    expect(response.body.refreshToken).toEqual(expect.any(String));
  });
});
