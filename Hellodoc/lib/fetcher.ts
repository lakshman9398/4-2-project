export async function jsonFetch<T>(url: string, init?: RequestInit): Promise<T | null> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    credentials: "include",
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const message = body?.error || `Request failed: ${res.status}`

    // For 401/403, return null instead of force-redirecting.
    // Pages that require auth should handle null themselves.
    if (res.status === 401 || res.status === 403) {
      return null as unknown as T
    }

    const err: any = new Error(message)
    err.status = res.status
    throw err
  }
  return res.json()
}
