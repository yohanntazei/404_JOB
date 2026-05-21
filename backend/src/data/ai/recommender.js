const { pipeline } = require("@xenova/transformers");

let embedder = null;
const embeddingCache = new Map();

async function loadModel() {

  if (embedder !== null) {
    return embedder;
  }

  console.log("[AI] Loading recommendation model...");
  console.log("[AI] First load may take a moment (downloading ~80MB)...");

  embedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");

  console.log("[AI] Model loaded successfully");

  return embedder;
}


async function getEmbedding(text, cacheKey) {

  if (cacheKey && embeddingCache.has(cacheKey)) {
    return embeddingCache.get(cacheKey);
  }

  const model = await loadModel();

  const result = await model(text, { pooling: "mean", normalize: true });

  const embedding = Array.from(result.data);

  if (cacheKey) embeddingCache.set(cacheKey, embedding);

  return embedding;
}

function cosineSimilarity(embeddingA, embeddingB) {

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < embeddingA.length; i++) {
    dotProduct = dotProduct + (embeddingA[i] * embeddingB[i]);
    magnitudeA = magnitudeA + (embeddingA[i] * embeddingA[i]);
    magnitudeB = magnitudeB + (embeddingB[i] * embeddingB[i]);
  }

  magnitudeA = Math.sqrt(magnitudeA);
  magnitudeB = Math.sqrt(magnitudeB);

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return dotProduct / (magnitudeA * magnitudeB);
}


function buildOfferText(offer) {

  const parts = [];

  if (offer.title) {
    parts.push(offer.title);
  }

  if (offer.skills && offer.skills.length > 0) {
    parts.push("Skills: " + offer.skills.join(", "));
  }

  if (offer.location) {
    parts.push("Location: " + offer.location);
  }

  if (offer.contractTypes && offer.contractTypes.length > 0) {
    parts.push("Contract: " + offer.contractTypes.join(", "));
  }

  if (offer.remote) {
    parts.push("Remote: " + offer.remote);
  }

  if (offer.descriptionRaw) {

    parts.push(offer.descriptionRaw.substring(0, 300));
  }

  return parts.join(" | ");
}


async function getRecommendations(targetOffer, allOffers, numberOfResults) {

  if (!numberOfResults) {
    numberOfResults = 5;
  }

  console.log("[AI] Generating recommendations for : " + targetOffer.title);

  const targetText = buildOfferText(targetOffer);
  const targetEmbedding = await getEmbedding(targetText, targetOffer.sourceId);

  const scoredOffers = [];

  for (let i = 0; i < allOffers.length; i++) {
    const offer = allOffers[i];

    if (offer.sourceId === targetOffer.sourceId) {
      continue;
    }

    const offerText = buildOfferText(offer);
    const offerEmbedding = await getEmbedding(offerText, offer.sourceId);

    const score = cosineSimilarity(targetEmbedding, offerEmbedding);

    scoredOffers.push({
      offer: offer,
      score: score,
    });
  }

  scoredOffers.sort(function(a, b) {
    return b.score - a.score;
  });

  const topOffers = [];

  for (let i = 0; i < numberOfResults && i < scoredOffers.length; i++) {
    topOffers.push({
      offer: scoredOffers[i].offer,
      score: Math.round(scoredOffers[i].score * 100) / 100,
    });
  }

  console.log("[AI] Recommendations generated");

  return topOffers;
}


module.exports = { getRecommendations, loadModel };