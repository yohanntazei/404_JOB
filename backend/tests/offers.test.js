const request = require("supertest");
const app = require("../src/app");

describe("offers routes", () => {
  it("returns an empty offers list while persistence is not implemented", async () => {
    const response = await request(app).get("/api/offers");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: [] });
  });
});
