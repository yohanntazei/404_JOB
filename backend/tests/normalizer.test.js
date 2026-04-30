const { normalizeOffer } = require("../src/data/normalizers/offer.normalizer");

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
    salary: { min: 50000, max: 70000, currency: "EUR", recurrence: "yearly", maxPerYear: 70000 },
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
};

const result = normalizeOffer(fakeRaw);

console.assert(result.sourceId === "abc123",         "sourceId");
console.assert(result.source === "welovedevs",       "source");
console.assert(result.title === "Senior React Developer", "title");
console.assert(result.company === "Acme Corp",       "company");
console.assert(result.location === "Paris, France",  "location");
console.assert(result.salaryMin === 50000,           "salaryMin");
console.assert(result.salaryMax === 70000,           "salaryMax");
console.assert(result.skills[0] === "React",         "skills");
console.assert(result.publishDate instanceof Date,   "publishDate");
console.assert(result.collectedAt instanceof Date,   "collectedAt");
console.assert(result.visitsCount === 142,           "visitsCount");

console.log("All tests passed");
console.log(result);