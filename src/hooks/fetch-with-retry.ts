export const fetchWithRetry = async <T>(
  url: string,
  searchString: string,
  maxRetries: number,
  delayMs: number,
): Promise<T> => {
  const fullUrl = new URL(url);
  fullUrl.searchParams.set("searchString", searchString);

  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(fullUrl.toString(), {
        method: "GET",
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as T;
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }

  throw lastError;
};
