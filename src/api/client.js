const BASE_URL = import.meta.env.VITE_API_URL ?? '';

let authToken = null;

export function setAuthToken(token) {
    authToken = token;
}

export async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(authToken && { Authorization: `Bearer ${authToken}` }),
            ...options.headers,
        }
    });

    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? `HTTP ${res.status}`);
    }

    return res.status === 204 ? null : res.json();
}
