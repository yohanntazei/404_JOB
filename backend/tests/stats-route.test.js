jest.mock("../src/models/Offer.model", () => ({
  findAllForStats: jest.fn(),
}));

const request = require("supertest");
const app = require("../src/app");
const Offer = require("../src/models/Offer.model");
const { signAccessToken } = require("../src/services/token.service");

describe("stats route", () => {
  const adminToken = signAccessToken({
    id: "admin-id",
    email: "admin@example.com",
    role: "admin",
  });

  const userToken = signAccessToken({
    id: "user-id",
    email: "user@example.com",
    role: "user",
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("rejects stats without authentication", async () => {
    const response = await request(app).get("/api/stats");

    expect(response.status).toBe(401);
    expect(Offer.findAllForStats).not.toHaveBeenCalled();
  });

  it("rejects stats for non-admin users", async () => {
    const response = await request(app)
      .get("/api/stats")
      .set("Authorization", `Bearer ${userToken}`);

    expect(response.status).toBe(403);
    expect(Offer.findAllForStats).not.toHaveBeenCalled();
  });

  it("returns computed stats for admins", async () => {
    Offer.findAllForStats.mockResolvedValueOnce([
      {
        skills: ["React", "Node.js"],
        location: "Paris",
        company: "Acme",
        contractTypes: ["CDI"],
        remote: "partial",
        salaryMin: 45000,
        salaryMax: 60000,
        requiredExperience: 2,
      },
      {
        skills: ["React"],
        location: "Lyon",
        company: "Beta",
        contractTypes: ["CDD"],
        remote: "full",
        salaryMin: null,
        salaryMax: null,
        requiredExperience: 0,
      },
    ]);

    const response = await request(app)
      .get("/api/stats")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data.totalOffers).toBe(2);
    expect(response.body.data.topSkills[0]).toEqual({ name: "React", count: 2 });
    expect(response.body.data.contractTypeDistribution.CDI).toBe(1);
    expect(Offer.findAllForStats).toHaveBeenCalledTimes(1);
  });
});
