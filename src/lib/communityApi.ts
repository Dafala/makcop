type ApiError = { message?: string };
const BASE_URL = import.meta.env.VITE_COMMUNITY_API_URL || "/api/community";

export async function communityApi<T = { message: string }>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(BASE_URL + endpoint, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = (await response.json().catch(() => ({}))) as T & ApiError;
  if (!response.ok) {
    throw new Error(data.message || "Unable to complete this request.");
  }
  return data;
}
