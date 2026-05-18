jest.mock("../src/config/db", () => ({
  query: jest.fn(),
}));

const db = require("../src/config/db");
const Offer = require("../src/models/Offer.model");

describe("Offer model persistence", () => {
  beforeEach(() => {
    db.query.mockReset();
  });

  it("upserts a normalized offer", async () => {
    const row = {
      id: "offer-id",
      external_id: "wld-1",
      title: "Backend Developer",
      company: "Acme",
      location: "Paris",
      contract_type: "CDI",
      salary_min: 45000,
      salary_max: 60000,
      source: "welovedevs",
      url: null,
      description: "Build APIs",
      skills: [],
      remote: null,
      required_experience: null,
      created_at: new Date("2026-01-01T00:00:00.000Z"),
      updated_at: new Date("2026-01-01T00:00:00.000Z"),
    };

    db.query.mockResolvedValueOnce({ rows: [row] });

    const offer = await Offer.upsertFromNormalized({
      sourceId: "wld-1",
      source: "welovedevs",
      title: "Backend Developer",
      company: "Acme",
      location: "Paris",
      contractTypes: ["CDI"],
      salaryMin: 45000,
      salaryMax: 60000,
      description: "Build APIs",
    });

    expect(offer.externalId).toBe("wld-1");
    expect(offer.contractType).toBe("CDI");
    expect(db.query).toHaveBeenCalledWith(expect.stringContaining("ON CONFLICT"), [
      "wld-1",
      "Backend Developer",
      "Acme",
      "Paris",
      "CDI",
      45000,
      60000,
      "welovedevs",
      null,
      "Build APIs",
      [],
      null,
      null,
    ]);
  });

  it("keeps saving other offers when one upsert fails", async () => {
    db.query
      .mockRejectedValueOnce(new Error("duplicate failure"))
      .mockResolvedValueOnce({
        rows: [
          {
            id: "offer-id",
            external_id: "wld-2",
            title: "Frontend Developer",
            company: "Acme",
            location: "Remote",
            contract_type: "CDI",
            salary_min: null,
            salary_max: null,
            source: "welovedevs",
            url: null,
            description: "",
            created_at: new Date("2026-01-01T00:00:00.000Z"),
            updated_at: new Date("2026-01-01T00:00:00.000Z"),
          },
        ],
      });

    const result = await Offer.upsertManyFromNormalized([
      { sourceId: "wld-1", title: "Broken", source: "welovedevs" },
      { sourceId: "wld-2", title: "Frontend Developer", source: "welovedevs" },
    ]);

    expect(result.saved).toHaveLength(1);
    expect(result.failed).toEqual([
      {
        sourceId: "wld-1",
        error: "duplicate failure",
      },
    ]);
  });

  it("maps offers for recommendations", async () => {
    db.query.mockResolvedValueOnce({
      rows: [
        {
          id: "11111111-1111-4111-8111-111111111111",
          external_id: "wld-1",
          title: "Backend Developer",
          company: "Acme",
          location: "Paris",
          contract_type: "CDI",
          description: "Build APIs with Node",
        },
      ],
    });

    const offers = await Offer.findAllForRecommendations();

    expect(offers).toEqual([
      {
        id: "11111111-1111-4111-8111-111111111111",
        sourceId: "wld-1",
        title: "Backend Developer",
        company: "Acme",
        location: "Paris",
        contractTypes: ["CDI"],
        remote: null,
        descriptionRaw: "Build APIs with Node",
        skills: [],
      },
    ]);
  });
});
