
/* ========================================
   FLIPPLAY - CENTRAL API CONFIGURATION
======================================== */

const API_BASE_URL = "http://127.0.0.1:8000/api";

const TOKEN_KEY = "flipplay_token";
const USER_KEY = "flipplay_user";

/* ========================================
   SESSION MANAGEMENT
======================================== */

function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

function saveSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}

function getCurrentUser() {
    const user = localStorage.getItem(USER_KEY);

    try {
        return user ? JSON.parse(user) : null;
    } catch {
        clearSession();
        return null;
    }
}

/* ========================================
   CENTRAL API FETCH
======================================== */

async function apiFetch(endpoint, options = {}) {
    const token = getToken();

    const headers = {
        Accept: "application/json",
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    if (
        options.body !== undefined &&
        !(options.body instanceof FormData)
    ) {
        headers["Content-Type"] = "application/json";
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                ...options,
                headers,
            }
        );

        const result = await response.json().catch(() => ({}));

        if (response.status === 401) {
            clearSession();
        }

        if (!response.ok) {
            const error = new Error(
                result.message || "Terjadi kesalahan pada server."
            );

            error.status = response.status;
            error.data = result;

            throw error;
        }

        return result;

    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error(
                "Tidak dapat terhubung ke server. Periksa koneksi dan server Laravel."
            );
        }

        throw error;
    }
}

/* ========================================
   AUTHENTICATION API
======================================== */

const AuthAPI = {

    async register(data) {
        return apiFetch("/auth/register", {
            method: "POST",
            body: JSON.stringify(data),
        });
    },

    async login(data) {
        const result = await apiFetch("/auth/login", {
            method: "POST",
            body: JSON.stringify(data),
        });

        if (!result.access_token || !result.user) {
            throw new Error(
                "Respons login tidak memiliki token atau data pengguna."
            );
        }

        saveSession(result.access_token, result.user);

        return result;
    },

    async me() {
        return apiFetch("/auth/me");
    },

    async logout() {
        try {
            return await apiFetch("/auth/logout", {
                method: "POST",
            });
        } finally {
            clearSession();
        }
    },
};

/* ========================================
   MEDIA API
======================================== */

const MediaAPI = {

    getAll(search = "") {
        const query = search
            ? `?search=${encodeURIComponent(search)}`
            : "";

        return apiFetch(`/media${query}`);
    },

    getById(id) {
        return apiFetch(`/media/${id}`);
    },

    create(data) {
        return apiFetch("/creator/media", {
            method: "POST",
            body: data,
        });
    },

    update(id, data) {
        data.append("_method", "PUT");

        return apiFetch(`/creator/media/${id}`, {
            method: "POST",
            body: data,
        });
    },

    delete(id) {
        return apiFetch(`/creator/media/${id}`, {
            method: "DELETE",
        });
    },
};

/* ========================================
   USER COLLECTION API
======================================== */

const CollectionAPI = {

    getAll() {
        return apiFetch("/my/collection");
    },

    add(mediaId) {
        return apiFetch("/my/collection", {
            method: "POST",
            body: JSON.stringify({
                media_id: mediaId,
            }),
        });
    },

    remove(mediaId) {
        return apiFetch(`/my/collection/${mediaId}`, {
            method: "DELETE",
        });
    },
};
