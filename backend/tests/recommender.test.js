jest.mock("@xenova/transformers", () => ({
  pipeline: jest.fn(async () => {
    return async (text) => {
      const lowerText = text.toLowerCase();

      return {
        data: [
          lowerText.includes("react") ? 1 : 0,
          lowerText.includes("typescript") ? 1 : 0,
          lowerText.includes("node") ? 1 : 0,
          lowerText.includes("swift") ? 1 : 0,
        ],
      };
    };
  }),
}));

const { getRecommendations } = require("../src/data/ai/recommender");

describe("AI recommender", () => {
  it("returns the most similar offers first", async () => {
    const targetOffer = {
      sourceId: "001",
      title: "React Developer",
      skills: ["React", "TypeScript", "Node.js"],
      location: "Paris, France",
      contractTypes: ["CDI"],
      remote: "partial",
      descriptionRaw: "We are looking for a React developer with experience in TypeScript",
    };

    const allOffers = [
      {
        sourceId: "002",
        title: "Fullstack JavaScript Developer",
        skills: ["React", "Node.js", "MongoDB"],
        location: "Paris, France",
        contractTypes: ["CDI"],
        remote: "partial",
        descriptionRaw: "Fullstack developer with React and Node.js experience needed",
      },
      {
        sourceId: "003",
        title: "iOS Mobile Developer",
        skills: ["Swift", "Xcode", "iOS"],
        location: "Lyon, France",
        contractTypes: ["CDD"],
        remote: "none",
        descriptionRaw: "We need an iOS developer to build mobile applications",
      },
      {
        sourceId: "004",
        title: "Frontend React Engineer",
        skills: ["React", "TypeScript", "CSS"],
        location: "Paris, France",
        contractTypes: ["CDI"],
        remote: "full",
        descriptionRaw: "Frontend engineer specialized in React and TypeScript",
      },
    ];

    const results = await getRecommendations(targetOffer, allOffers, 2);

    expect(results).toHaveLength(2);
    expect(results[0].offer.sourceId).toBe("002");
    expect(results[0].score).toBeGreaterThan(0);
    expect(results.map((result) => result.offer.sourceId)).not.toContain("001");
  });
});
