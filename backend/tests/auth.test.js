const request = require("supertest");
const app = require("../src/app");

describe("auth routes", () => {
  it("exposes the register endpoint", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "user@example.com", password: "Password123!" });

    expect(response.status).toBe(501);
    expect(response.body.error).toMatch(/not implemented/i);
  });
});
