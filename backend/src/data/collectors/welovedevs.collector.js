const { normalizeOffer } = require("../normalizers/offer.normalizer");

const BASE_URL = "https://epi-api.welovedevs.com";
const PAGE_SIZE = 10;

function getApiKey() {
  return process.env.WELOVEDEVS_API_KEY || process.env.WLD_API_KEY;
}

function sleep(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });
}

async function fetchPage(page, retries = 3) {
  const url = BASE_URL + "/v1?page=" + page + "&size=" + PAGE_SIZE;
  const apiKey = getApiKey();

  console.log("[WLD] Fetching URL : " + url);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  let response;
  try {
    response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    clearTimeout(timeout);
    if (err.name === "AbortError") {
      if (retries > 0) {
        console.warn("[WLD] Request timed out on page " + page + ". Retrying (" + retries + " left)...");
        await sleep(3000);
        return fetchPage(page, retries - 1);
      }
      throw new Error("[WLD] Page " + page + " timed out after 3 retries.");
    }
    throw err;
  }
  clearTimeout(timeout);

  if (response.status === 429) {
    if (retries > 0) {
      console.warn("[WLD] Rate limit hit. Waiting 3 seconds before retrying (" + retries + " left)...");
      await sleep(3000);
      return fetchPage(page, retries - 1);
    }
    throw new Error("[WLD] Rate limit on page " + page + " after 3 retries.");
  }

  if (response.status === 403) {
    throw new Error(
      "[WLD] API key is invalid or missing. " +
      "Make sure WELOVEDEVS_API_KEY is set in your .env file."
    );
  }

  if (!response.ok) {
    throw new Error(
      "[WLD] Something went wrong on page " + page +
      ". Status code : " + response.status
    );
  }

  const data = await response.json();
  return data;
}

async function collectAll() {
  if (!getApiKey()) {
    throw new Error(
      "[WLD] WELOVEDEVS_API_KEY is not defined. " +
      "Add it to your .env file."
    );
  }

  console.log("[WLD] Starting collection from WeLoveDevs...");

  const firstPage = await fetchPage(0);

  const totalCount = firstPage.totalCount;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  console.log("[WLD] Total offers available : " + totalCount);
  console.log("[WLD] Total pages to fetch : " + totalPages);

  const allOffers = [];

  for (let i = 0; i < firstPage.values.length; i++) {
    const rawOffer = firstPage.values[i];
    const cleanOffer = normalizeOffer(rawOffer);
    allOffers.push(cleanOffer);
  }

  console.log("[WLD] Page 1 / " + totalPages + " done");

  for (let page = 1; page < totalPages; page++) {
    await sleep(1100);

    const data = await fetchPage(page);

    for (let i = 0; i < data.values.length; i++) {
      const rawOffer = data.values[i];
      const cleanOffer = normalizeOffer(rawOffer);
      allOffers.push(cleanOffer);
    }

    console.log("[WLD] Page " + (page + 1) + " / " + totalPages + " done");
  }

  console.log("[WLD] Collection finished. Total offers collected : " + allOffers.length);

  return allOffers;
}

module.exports = { collectAll };
