jest.mock("../src/data/collectors/welovedevs.collector", () => ({
  collectAll: jest.fn(),
}));

jest.mock("../src/models/Offer.model", () => ({
  upsertManyFromNormalized: jest.fn(),
}));

const request = require("supertest");
const app = require("../src/app");
const Offer = require("../src/models/Offer.model");
const { collectAll } = require("../src/data/collectors/welovedevs.collector");
const { signAccessToken } = require("../src/services/token.service");

describe("ingest routes", () => {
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

  it("rejects unauthenticated ingestion", async () => {
    const response = await request(app).post("/api/ingest/welovedevs");

    expect(response.status).toBe(401);
  });

  it("rejects non-admin ingestion", async () => {
    const response = await request(app)
      .post("/api/ingest/welovedevs")
      .set("Authorization", `Bearer ${userToken}`);

    expect(response.status).toBe(403);
  });

  it("collects and saves WeLoveDevs offers for admins", async () => {
    const normalizedOffer = {
      sourceId: "wld-1",
      source: "welovedevs",
      title: "Backend Developer",
      company: "Acme",
      location: "Paris",
      contractTypes: ["CDI"],
      salaryMin: 45000,
      salaryMax: 60000,
      description: "Build APIs",
    };

    collectAll.mockResolvedValueOnce([normalizedOffer]);
    Offer.upsertManyFromNormalized.mockResolvedValueOnce({
      saved: [{ id: "offer-id", externalId: "wld-1" }],
      failed: [],
    });

    const response = await request(app)
      .post("/api/ingest/welovedevs")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      source: "welovedevs",
      collected: 1,
      saved: 1,
      failed: 0,
      errors: [],
    });
    expect(collectAll).toHaveBeenCalledTimes(1);
    expect(Offer.upsertManyFromNormalized).toHaveBeenCalledWith([normalizedOffer]);
  });
});
