const { normalizeOffer } = require("../src/data/normalizers/offer.normalizer");

describe("offer normalizer", () => {
  it("normalizes a WeLoveDevs raw offer", () => {
    const fakeRaw = {
      id: "abc123",
      title: "Senior React Developer",
      description: "<p>We are looking for...</p>",
      rawDescription: "We are looking for...",
      publishDate: 1704067200000,
      contractTypes: ["CDI"],
      formattedPlaces: ["Paris, France"],
      smallCompany: {
        companyName: "Acme Corp",
        id: "company-456",
        sectors: ["saas"],
        companyTypeExplicit: "startup",
        fallbackGalleryUrl: "https://logo.png",
      },
      details: {
        acceptRemote: "partial",
        salary: {
          min: 50000,
          max: 70000,
          currency: "EUR",
          recurrence: "yearly",
          maxPerYear: 70000,
        },
        requiredExperience: 3,
        start: "ASAP",
        remotePolicy: { daysPerWeek: 2, frequency: "weekly" },
      },
      skillsList: [
        { name: "React", value: 95 },
        { name: "TypeScript", value: 80 },
      ],
      status: "published",
      analytics: { visitsCount: 142, totalApplications: 18 },
      applicationStats: { allTime: { acceptanceRate: 0.4, replyTime: 3 } },
      publicUrl: "https://welovedevs.com/app/en/job/senior-react-developer-abc123",
    };

    const result = normalizeOffer(fakeRaw);

    expect(result.sourceId).toBe("abc123");
    expect(result.source).toBe("welovedevs");
    expect(result.title).toBe("Senior React Developer");
    expect(result.company).toBe("Acme Corp");
    expect(result.location).toBe("Paris, France");
    expect(result.url).toBe("https://welovedevs.com/app/en/job/senior-react-developer-abc123");
    expect(result.salaryMin).toBe(50000);
    expect(result.salaryMax).toBe(70000);
    expect(result.skills).toEqual(["React", "TypeScript"]);
    expect(result.publishDate).toBeInstanceOf(Date);
    expect(result.collectedAt).toBeInstanceOf(Date);
    expect(result.visitsCount).toBe(142);
  });
});
