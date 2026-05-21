jest.mock("../src/models/User.model", () => ({
  create: jest.fn(),
  findByEmail: jest.fn(),
  findById: jest.fn(),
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

describe("auth routes", () => {
  const user = {
    id: "user-id",
    email: "user@example.com",
    firstName: "Jane",
    lastName: "Doe",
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
