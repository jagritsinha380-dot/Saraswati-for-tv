/**
 * Saraswati for TV — API Configuration (Cloudflare Worker Proxy)
 * Uses the existing proxy so students never need personal API keys.
 */
window.SARASWATI_API = {
  WORKER_BASE: "https://saraswati-tv-api-updatezip.jagritsinha78.workers.dev",
  get AI_ENDPOINT() { return `${this.WORKER_BASE}/ai`; },
  get YT_ENDPOINT() { return `${this.WORKER_BASE}/yt`; },
  TIMEOUT_MS: 12000,

  /**
   * Robust AI fetch supporting multiple Worker response shapes.
   */
  async askAI(prompt, context = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.TIMEOUT_MS);

    try {
      const res = await fetch(this.AI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          question: prompt,
          message: prompt,
          classLevel: context.classLevel || "11",
          subject: context.subject || "General",
          language: context.language || "hinglish",
          mode: context.mode || "doubt"
        }),
        signal: controller.signal
      });
      clearTimeout(timer);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const rawText = await res.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        // Worker returned plain text directly
        if (rawText && rawText.trim().length > 2) {
          return { ok: true, text: rawText.trim(), source: "worker-text" };
        }
        throw new Error("Empty response");
      }

      // Extract answer across common JSON schemas
      const extracted =
        data.reply ||
        data.answer ||
        data.response ||
        data.text ||
        data.output ||
        data.result ||
        data?.choices?.[0]?.message?.content ||
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "";

      if (extracted && String(extracted).trim().length > 0) {
        return { ok: true, text: String(extracted).trim(), source: "worker-ai" };
      }
      throw new Error("No answer field in response");
    } catch (err) {
      clearTimeout(timer);
      return { ok: false, error: err.message || "Network error" };
    }
  },

  /**
   * Search embeddable YouTube lectures via Cloudflare Worker proxy.
   */
  async searchVideos(query) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.TIMEOUT_MS);
    try {
      const url = `${this.YT_ENDPOINT}?q=${encodeURIComponent(query)}&videoEmbeddable=true`;
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return { ok: true, items: data.items || data.videos || [] };
    } catch (err) {
      clearTimeout(timer);
      return { ok: false, error: err.message, items: [] };
    }
  }
};
