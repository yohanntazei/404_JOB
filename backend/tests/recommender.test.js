const { getRecommendations } = require("../src/data/ai/recommender");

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
  {
    sourceId: "005",
    title: "Data engineer",
    skills: ["SQL and Database Management", "Python Programming", "Data Modeling and Schema Design"],
    location: "Paris, France",
    contractTypes: ["CDI"],
    remote: "full",
    descriptionRaw: "Data engineer specialized in SQL and Database Management and Python Programming",
  },
];

async function runTest() {
  const results = await getRecommendations(targetOffer, allOffers, 3);

  console.log("\nTarget offer : " + targetOffer.title);
  console.log("Recommendations :");

  for (let i = 0; i < results.length; i++) {
    console.log(
      "  " + (i + 1) + ". " + results[i].offer.title +
      " (score: " + results[i].score + ")"
    );
  }

  console.assert(results.length > 0, "Should return at least 1 recommendation");
  console.log("\n All tests passed");
}

runTest();