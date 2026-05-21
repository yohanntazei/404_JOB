const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

const ACCESS_TOKEN_KEY = "jobAggregatorAccessToken";
const REFRESH_TOKEN_KEY = "jobAggregatorRefreshToken";
const USER_KEY = "jobAggregatorUser";

const buildUrl = (path, params = {}) => {
  const url = new URL(path, API_BASE_URL);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
};

export const getAccessToken = () => localStorage.getItem(ACCESS_TOKEN_KEY);
export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_KEY);

export const getStoredAuth = () => {
  const user = localStorage.getItem(USER_KEY);
  let parsedUser = null;

  if (user) {
    try {
      parsedUser = JSON.parse(user);
    } catch {
      clearAuth();
    }
  }

  return {
    user: parsedUser,
    accessToken: getAccessToken(),
    refreshToken: getRefreshToken(),
  };
};

export const storeAuth = ({ user, accessToken, refreshToken }) => {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  if (accessToken) localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

export const storeUser = (user) => {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearAuth = () => {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

const request = async (path, options = {}) => {
  const {
    method = "GET",
    body,
    params,
    token = getAccessToken(),
  } = options;

  const response = await fetch(buildUrl(path, params), {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  let payload = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { error: text };
    }
  }

  if (!response.ok) {
    throw new Error(payload?.error || "Request failed.");
  }

  return payload;
};

export const authApi = {
  register: ({ email, password, firstName, lastName }) =>
    request("/api/auth/register", {
      method: "POST",
      body: { email, password, firstName, lastName },
      token: null,
    }),

  login: ({ email, password }) =>
    request("/api/auth/login", {
      method: "POST",
      body: { email, password },
      token: null,
    }),

  logout: (refreshToken = getRefreshToken()) =>
    request("/api/auth/logout", {
      method: "POST",
      body: { refreshToken },
    }),

  me: () => request("/api/auth/me"),

  updateProfile: ({ email, firstName, lastName, birthDate }) =>
    request("/api/auth/me", {
      method: "PATCH",
      body: { email, firstName, lastName, birthDate },
    }),

  updatePassword: ({ currentPassword, newPassword }) =>
    request("/api/auth/password", {
      method: "PATCH",
      body: { currentPassword, newPassword },
    }),

  deleteAccount: ({ password }) =>
    request("/api/auth/me", {
      method: "DELETE",
      body: { password },
    }),
};

export const offersApi = {
  list: (params = {}) => request("/api/offers", { params }),
  detail: (id) => request(`/api/offers/${id}`),
  recommendations: (id) => request(`/api/offers/${id}/recommendations`),
};

export const adminApi = {
  stats: () => request("/api/stats"),
  ingestWeLoveDevs: () => request("/api/ingest/welovedevs", { method: "POST" }),
  listUsers: () => request("/api/admin/users"),
  updateUserRole: (id, role) =>
    request(`/api/admin/users/${id}/role`, { method: "PATCH", body: { role } }),
};

export const companyApi = {
  createOffer: (offer) =>
    request("/api/company/offers", {
      method: "POST",
      body: offer,
    }),
  myOffers: () => request("/api/company/offers"),
  updateOffer: (id, offer) =>
    request(`/api/company/offers/${id}`, {
      method: "PATCH",
      body: offer,
    }),
  deleteOffer: (id) =>
    request(`/api/company/offers/${id}`, {
      method: "DELETE",
    }),
};

export const normalizeOffer = (offer) => {
  const formatSalary = (value) => {
    if (!value) return "?";
    return value >= 1000 ? Math.round(value / 1000) : value;
  };

  const salary =
    offer.salaryMin || offer.salaryMax
      ? `${formatSalary(offer.salaryMin)}-${formatSalary(offer.salaryMax)}k€`
      : null;

  return {
    id: offer.id,
    title: offer.title,
    company: offer.company,
    publishedAt: offer.createdAt ? offer.createdAt.slice(0, 10) : "",
    description: offer.description || offer.descriptionRaw || "",
    salary,
    salaryMin: offer.salaryMin,
    salaryMax: offer.salaryMax,
    skills: offer.skills || [],
    location: offer.location,
    contractType: Array.isArray(offer.contractTypes)
      ? offer.contractTypes[0]
      : offer.contractType,
    remoteType: offer.remote,
    companyType: offer.source,
    experience: offer.requiredExperience,
    source: offer.source,
    url: (() => {
      const rawUrl = offer.url || offer.link || offer.originUrl;
      if (rawUrl) {
        return rawUrl.startsWith('http://') || rawUrl.startsWith('https://')
            ? rawUrl
            : `https://${rawUrl}`;
      }

      if (offer.source === 'welovedevs' && offer.title) {
        const searchText = offer.company
            ? `${offer.title} ${offer.company}`
            : offer.title;

        const encodedQuery = encodeURIComponent(searchText);

        return `https://welovedevs.com/fr/app/jobs?query=${encodedQuery}`;
      }
      return null;
    })(),
  };
};
