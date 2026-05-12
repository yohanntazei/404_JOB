jest.mock("../src/models/Offer.model", () => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  findAllForRecommendations: jest.fn(),
  upsertManyFromNormalized: jest.fn(),
}));

jest.mock("../src/data/ai/recommender", () => ({
  getRecommendations: jest.fn(),
}));

const request = require("supertest");
const app = require("../src/app");
const Offer = require("../src/models/Offer.model");
const { getRecommendations } = require("../src/data/ai/recommender");
const { signAccessToken } = require("../src/services/token.service");

describe("offers routes", () => {
  const offer = {
    id: "11111111-1111-4111-8111-111111111111",
    title: "Backend Developer",
    company: "Acme",
    location: "Paris",
    contractType: "CDI",
    salaryMin: 45000,
    salaryMax: 60000,
  };

  const userToken = signAccessToken({
    id: "user-id",
    email: "user@example.com",
    role: "user",
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns a paginated offers list", async () => {
    Offer.findAll.mockResolvedValueOnce({
      data: [offer],
      pagination: {
        page: 1,
        limit: 20,
        total: 1,
        totalPages: 1,
      },
    });

    const response = await request(app)
      .get("/api/offers")
      .query({ search: "backend", location: "Paris", contractType: "CDI" });

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([offer]);
    expect(response.body.pagination.total).toBe(1);
    expect(Offer.findAll).toHaveBeenCalledWith({
      page: undefined,
      limit: undefined,
      filters: {
        search: "backend",
        location: "Paris",
        contractType: "CDI",
        salaryMin: undefined,
        salaryMax: undefined,
      },
    });
  });

  it("returns offer detail by id", async () => {
    Offer.findById.mockResolvedValueOnce(offer);

    const response = await request(app).get("/api/offers/11111111-1111-4111-8111-111111111111");

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(offer);
    expect(Offer.findById).toHaveBeenCalledWith("11111111-1111-4111-8111-111111111111");
  });

  it("returns 404 when offer does not exist", async () => {
    Offer.findById.mockResolvedValueOnce(null);

    const response = await request(app).get("/api/offers/22222222-2222-4222-8222-222222222222");

    expect(response.status).toBe(404);
    expect(response.body.error).toMatch(/not found/i);
  });

  it("rejects invalid offer ids", async () => {
    const response = await request(app).get("/api/offers/not-a-uuid");

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/valid uuid/i);
    expect(Offer.findById).not.toHaveBeenCalled();
  });

  it("rejects invalid numeric query params", async () => {
    const response = await request(app).get("/api/offers").query({ salaryMin: "abc" });

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/salaryMin must be a number/i);
    expect(Offer.findAll).not.toHaveBeenCalled();
  });

  it("rejects recommendations without authentication", async () => {
    const response = await request(app).get(
      "/api/offers/11111111-1111-4111-8111-111111111111/recommendations"
    );

    expect(response.status).toBe(401);
    expect(Offer.findAllForRecommendations).not.toHaveBeenCalled();
  });

  it("returns recommendations for authenticated users", async () => {
    const targetOffer = {
      id: "11111111-1111-4111-8111-111111111111",
      sourceId: "wld-1",
      title: "Backend Developer",
      skills: [],
    };
    const similarOffer = {
      id: "22222222-2222-4222-8222-222222222222",
      sourceId: "wld-2",
      title: "Node Developer",
      skills: [],
    };

    Offer.findAllForRecommendations.mockResolvedValueOnce([targetOffer, similarOffer]);
    getRecommendations.mockResolvedValueOnce([{ offer: similarOffer, score: 0.87 }]);

    const response = await request(app)
      .get("/api/offers/11111111-1111-4111-8111-111111111111/recommendations")
      .set("Authorization", `Bearer ${userToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([{ offer: similarOffer, score: 0.87 }]);
    expect(getRecommendations).toHaveBeenCalledWith(targetOffer, [targetOffer, similarOffer], 5);
  });

  it("returns 404 for recommendations when the target offer does not exist", async () => {
    Offer.findAllForRecommendations.mockResolvedValueOnce([]);

    const response = await request(app)
      .get("/api/offers/11111111-1111-4111-8111-111111111111/recommendations")
      .set("Authorization", `Bearer ${userToken}`);

    expect(response.status).toBe(404);
    expect(getRecommendations).not.toHaveBeenCalled();
  });
});
