jest.mock("../src/config/db", () => ({
  query: jest.fn(),
}));

const db = require("../src/config/db");
const Role = require("../src/models/Role.model");
const User = require("../src/models/User.model");

describe("Role model", () => {
  beforeEach(() => {
    db.query.mockReset();
  });

  it("finds a role by name", async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 1, name: "user" }],
    });

    const role = await Role.findByName("user");

    expect(role).toEqual({ id: 1, name: "user" });
    expect(db.query).toHaveBeenCalledWith(expect.stringContaining("FROM roles"), ["user"]);
  });

  it("returns null when a role does not exist", async () => {
    db.query.mockResolvedValueOnce({ rows: [] });

    await expect(Role.findByName("moderator")).resolves.toBeNull();
  });

  it("finds the company role", async () => {
    db.query.mockResolvedValueOnce({
      rows: [{ id: 2, name: "company" }],
    });

    const role = await Role.findCompanyRole();

    expect(role).toEqual({ id: 2, name: "company" });
    expect(db.query).toHaveBeenCalledWith(expect.stringContaining("FROM roles"), ["company"]);
  });
});

describe("User model", () => {
  const userRow = {
    id: "user-id",
    email: "test@example.com",
    first_name: "Jane",
    last_name: "Doe",
    password_hash: "hashed-password",
    role_id: 1,
    role_name: "user",
    refresh_token_hash: null,
    created_at: new Date("2026-01-01T00:00:00.000Z"),
    updated_at: new Date("2026-01-01T00:00:00.000Z"),
  };

  beforeEach(() => {
    db.query.mockReset();
  });

  it("finds a user by email and maps database fields", async () => {
    db.query.mockResolvedValueOnce({ rows: [userRow] });

    const user = await User.findByEmail("TEST@example.com");

    expect(user).toEqual({
      id: "user-id",
      email: "test@example.com",
      firstName: "Jane",
      lastName: "Doe",
      passwordHash: "hashed-password",
      roleId: 1,
      role: "user",
      refreshTokenHash: null,
      createdAt: userRow.created_at,
      updatedAt: userRow.updated_at,
    });
    expect(db.query).toHaveBeenCalledWith(expect.stringContaining("WHERE users.email = $1"), [
      "test@example.com",
    ]);
  });

  it("creates a user with a normalized email", async () => {
    db.query
      .mockResolvedValueOnce({ rows: [{ id: "user-id" }] })
      .mockResolvedValueOnce({ rows: [userRow] });

    const user = await User.create({
      email: "TEST@example.com",
      passwordHash: "hashed-password",
      roleId: 1,
      firstName: "Jane",
      lastName: "Doe",
    });

    expect(user.email).toBe("test@example.com");
    expect(db.query).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining("INSERT INTO users"),
      ["test@example.com", "hashed-password", 1, "Jane", "Doe"]
    );
  });

  it("updates a refresh token hash", async () => {
    db.query
      .mockResolvedValueOnce({ rowCount: 1, rows: [{ id: "user-id" }] })
      .mockResolvedValueOnce({ rows: [{ ...userRow, refresh_token_hash: "refresh-hash" }] });

    const user = await User.updateRefreshTokenHash("user-id", "refresh-hash");

    expect(user.refreshTokenHash).toBe("refresh-hash");
    expect(db.query).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining("UPDATE users"),
      ["user-id", "refresh-hash"]
    );
  });
});
