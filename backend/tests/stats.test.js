const { computeStats } = require("../src/data/analytics/stats");

describe("analytics stats", () => {
  it("computes aggregate stats from offers", () => {
    const fakeOffers = [
      {
        skills: ["React", "TypeScript"],
        location: "Paris, France",
        company: "Acme Corp",
        contractTypes: ["CDI"],
        remote: "partial",
        salaryMin: 45000,
        salaryMax: 60000,
        requiredExperience: 2,
      },
      {
        skills: ["React", "Node.js"],
        location: "Paris, France",
        company: "Beta Inc",
        contractTypes: ["Stage"],
        remote: "full",
        salaryMin: 1200,
        salaryMax: 1500,
        requiredExperience: 0,
      },
      {
        skills: ["Python", "Django"],
        location: "Lyon, France",
        company: "Acme Corp",
        contractTypes: ["CDI"],
        remote: "none",
        salaryMin: null,
        salaryMax: null,
        requiredExperience: 3,
      },
    ];

    const stats = computeStats(fakeOffers);

    expect(stats.totalOffers).toBe(3);
    expect(stats.topSkills[0]).toEqual({ name: "React", count: 2 });
    expect(stats.topLocations[0]).toEqual({ name: "Paris, France", count: 2 });
    expect(stats.topCompanies[0]).toEqual({ name: "Acme Corp", count: 2 });
    expect(stats.contractTypeDistribution.CDI).toBe(2);
    expect(stats.remoteDistribution.partial).toBe(1);
  });
});
