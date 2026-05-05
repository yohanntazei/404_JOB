const request = require("supertest");
const app = require("../src/app");
const { signAccessToken, signRefreshToken } = require("../src/services/token.service");

describe("role protected routes", () => {
  const user = {
    id: "user-id",
    email: "user@example.com",
    role: "user",
  };

  const admin = {
    id: "admin-id",
    email: "admin@example.com",
    role: "admin",
  };

  const company = {
    id: "company-id",
    email: "company@example.com",
    role: "company",
  };

  it("rejects admin routes without a token", async () => {
    const response = await request(app).get("/api/admin/stats");

    expect(response.status).toBe(401);
    expect(response.body.error).toMatch(/missing bearer token/i);
  });

  it("rejects admin routes for a regular user", async () => {
    const accessToken = signAccessToken(user);

    const response = await request(app)
      .get("/api/admin/stats")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(response.status).toBe(403);
    expect(response.body.error).toBe("Forbidden.");
  });

  it("rejects admin routes for a company account", async () => {
    const accessToken = signAccessToken(company);

    const response = await request(app)
      .get("/api/admin/stats")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(response.status).toBe(403);
    expect(response.body.error).toBe("Forbidden.");
  });

  it("lets an admin reach the protected handler", async () => {
    const accessToken = signAccessToken(admin);

    const response = await request(app)
      .get("/api/admin/stats")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(response.status).toBe(501);
    expect(response.body.error).toMatch(/not implemented/i);
  });

  it("rejects refresh tokens on access-token protected routes", async () => {
    const refreshToken = signRefreshToken(admin);

    const response = await request(app)
      .get("/api/admin/stats")
      .set("Authorization", `Bearer ${refreshToken}`);

    expect(response.status).toBe(401);
    expect(response.body.error).toMatch(/invalid or expired token/i);
  });
});
