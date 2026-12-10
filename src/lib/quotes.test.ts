import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchRandomDevQuote } from "@/lib/quotes";

/** Ersetzt fetch durch eine Attrappe, die die angegebene Antwort liefert. */
function mockFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify(body), { status }),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchRandomDevQuote", () => {
  it("fragt die Kategorie „dev“ ab und gibt nur id und value zurück", async () => {
    const fetchMock = mockFetch({ id: "abc", value: "Chuck Norris schreibt fehlerfreien Code.", icon_url: "x" });

    const quote = await fetchRandomDevQuote();

    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.chucknorris.io/jokes/random?category=dev",
      expect.objectContaining({ cache: "no-store" }),
    );
    expect(quote).toEqual({ id: "abc", value: "Chuck Norris schreibt fehlerfreien Code." });
  });

  it("wirft einen Fehler, wenn die API mit einem Fehlerstatus antwortet", async () => {
    mockFetch({ error: "Server Error" }, 500);

    await expect(fetchRandomDevQuote()).rejects.toThrow("Status 500");
  });

  it("wirft einen Fehler, wenn die Antwort kein gültiges Zitat enthält", async () => {
    mockFetch({ id: "abc", value: "" });

    await expect(fetchRandomDevQuote()).rejects.toThrow("unerwartetes Format");
  });

  it("gibt Netzwerkfehler weiter", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")));

    await expect(fetchRandomDevQuote()).rejects.toThrow("fetch failed");
  });
});
