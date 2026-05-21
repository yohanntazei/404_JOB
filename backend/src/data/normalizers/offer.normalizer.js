function normalizeSalary(salary) {
  if (!salary) return null;
  if (!salary.min && !salary.max) return null;

  return {
    min: salary.min ?? null,
    max: salary.max ?? null,
    currency: salary.currency ?? null,
    recurrence: salary.recurrence ?? null,
    maxPerYear: salary.maxPerYear ?? null,
  };
}

function normalizeLocation(formattedPlaces, acceptRemote) {
  if (formattedPlaces && formattedPlaces.length > 0) {
    return formattedPlaces[0];
  }
  if (acceptRemote === "full") return "Remote";
  return "Not specified";
}

function extractOfferUrl(raw) {
  return (
    raw.publicUrl ||
    raw.url ||
    raw.applyUrl ||
    raw.jobUrl ||
    raw.link ||
    raw.links?.public ||
    raw.links?.apply ||
    raw.links?.self ||
    null
  );
}

function normalizeOffer(raw) {
  const salary = normalizeSalary(raw.details?.salary);

  return {
    sourceId:           raw.id,
    source:             "welovedevs",

    url:                extractOfferUrl(raw),
    title:              raw.title               ?? "No title",
    description:        raw.description || raw.rawDescription || raw.descriptionPreview || "",
    descriptionRaw:     raw.rawDescription      ?? null,
    descriptionPreview: raw.descriptionPreview  ?? null,
    status:             raw.status              ?? null,
    contractTypes:      raw.contractTypes       ?? [],
    start:              raw.details?.start      ?? null,

    company:            raw.smallCompany?.companyName        ?? "Unknown",
    companyId:          raw.smallCompany?.id                 ?? null,
    companyLogo:        raw.smallCompany?.fallbackGalleryUrl ?? null,
    companySectors:     raw.smallCompany?.sectors            ?? [],
    companyType:        raw.smallCompany?.companyTypeExplicit ?? null,

    location:   normalizeLocation(raw.formattedPlaces, raw.details?.acceptRemote),
    locations:  raw.formattedPlaces ?? [],
    latitude:   raw._geoloc?.[0]?.lat ?? null,
    longitude:  raw._geoloc?.[0]?.lng ?? null,

    remote:            raw.details?.acceptRemote            ?? null,
    remoteDaysPerWeek: raw.details?.remotePolicy?.daysPerWeek ?? null,

    salaryMin:        salary?.min          ?? null,
    salaryMax:        salary?.max          ?? null,
    salaryCurrency:   salary?.currency     ?? null,
    salaryRecurrence: salary?.recurrence   ?? null,
    salaryMaxPerYear: salary?.maxPerYear   ?? null,

    requiredExperience: raw.details?.requiredExperience ?? null,
    skills: (raw.skillsList ?? []).map((s) => s.name),

    publishDate:  raw.publishDate ? new Date(raw.publishDate) : null,
    collectedAt:  new Date(),

    visitsCount:       raw.analytics?.visitsCount        ?? null,
    applicationsCount: raw.analytics?.totalApplications  ?? null,
    acceptanceRate:    raw.applicationStats?.allTime?.acceptanceRate ?? null,
    replyTime:         raw.applicationStats?.allTime?.replyTime      ?? null,
  };
}

module.exports = { normalizeOffer };