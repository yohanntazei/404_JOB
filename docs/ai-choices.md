# AI Choices

## Why

The project includes AI-oriented features to make the job aggregator more useful than a simple offer list.
The current AI layer focuses on recommending similar offers from the stored dataset.

The goal is practical: when a user opens an offer, the backend can suggest other offers with similar title, skills, contract, location, remote policy, and description.

## How

Recommendations are implemented in:

- `backend/src/data/ai/recommender.js`

The recommender uses `@xenova/transformers` with the `Xenova/all-MiniLM-L6-v2` model.
It builds a text representation of each offer, generates embeddings, compares them with cosine similarity, and returns the best matches.

The route exposing this feature is:

```txt
GET /api/offers/:id/recommendations
```

This route is authenticated because recommendations are part of the logged-in user experience.

## Data Flow

Current flow:

- stored offers are loaded from PostgreSQL
- the target offer is selected by UUID
- each offer is converted into a text summary
- embeddings are generated through the local transformer pipeline
- cosine similarity ranks offers from most similar to least similar
- the backend returns the top 5 recommendations

The recommendation result shape is:

```json
{
  "data": [
    {
      "offer": {
        "id": "uuid",
        "title": "Frontend React Engineer"
      },
      "score": 0.87
    }
  ]
}
```

## Model Choice

`Xenova/all-MiniLM-L6-v2` was selected because:

- it is lightweight compared to larger embedding models
- it can run locally inside the backend container
- it does not require sending offer data to an external AI API
- it is enough for semantic similarity between short job offer texts

## Docker Choice

The backend image uses `node:20-slim` instead of Alpine because `@xenova/transformers` depends on `onnxruntime-node`.
That dependency expects glibc-compatible runtime libraries, which are not available by default in Alpine.

Using a Debian-based slim image avoids runtime loading errors for the recommendation model.

## Trade-off

Benefits:

- no external AI provider is required
- recommendations work from locally stored offers
- the implementation is explainable during presentation
- the feature integrates directly with the existing API and PostgreSQL data

Limits:

- first model load can be slow
- recommendations can be expensive if computed over many offers
- no caching layer is implemented yet
- offer text quality affects recommendation quality
- the model increases backend image size

## Possible Improvements

Future improvements could include:

- caching embeddings in PostgreSQL
- precomputing recommendations after ingestion
- using richer normalized skills and descriptions
- adding user preferences to recommendation scoring
- limiting candidate offers before embedding comparison

## Evidence

- recommender implementation: `backend/src/data/ai/recommender.js`
- recommendation route: `backend/src/routes/offers.routes.js`
- recommendation controller: `backend/src/controllers/offers.controller.js`
- offer mapping for recommendations: `backend/src/models/Offer.model.js`
- recommender tests: `backend/tests/recommender.test.js`
