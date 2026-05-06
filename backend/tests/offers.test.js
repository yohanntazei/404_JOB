jest.mock("../src/models/Offer.model", () => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  upsertManyFromNormalized: jest.fn(),
}));

const request = require("supertest");
const app = require("../src/app");
const Offer = require("../src/models/Offer.model");

describe("offers routes", () => {
  const offer = {
    id: "offer-id",
    title: "Backend Developer",
    company: "Acme",
    location: "Paris",
    contractType: "CDI",
    salaryMin: 45000,
    salaryMax: 60000,
  };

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

    const response = await request(app).get("/api/offers/offer-id");

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(offer);
    expect(Offer.findById).toHaveBeenCalledWith("offer-id");
  });

  it("returns 404 when offer does not exist", async () => {
    Offer.findById.mockResolvedValueOnce(null);

    const response = await request(app).get("/api/offers/missing-id");

    expect(response.status).toBe(404);
    expect(response.body.error).toMatch(/not found/i);
  });
});
