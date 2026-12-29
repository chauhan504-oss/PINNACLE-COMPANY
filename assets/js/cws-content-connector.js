/* CWS public content connector — published fields only */
(() => {
  const SUPABASE_URL = "https://bqyjqsweuybhktznftpi.supabase.co";
  const SUPABASE_KEY = "sb_publishable_BJtcd_AAzLwznixndZnjnA_v3YOXvvi";
  const SITE_ID = "b50a65d2-4eb0-4f8b-b43e-f9d198ad0f43";

  async function applyPublishedContent() {
    try {
      if (!window.supabase?.createClient) return;
      const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      const { data, error } = await client
        .from("site_content")
        .select("section_key,published_content")
        .eq("site_id", SITE_ID)
        .not("published_content", "is", null);

      if (error) throw error;
      for (const section of data || []) {
        const content = section.published_content || {};
        for (const [field, value] of Object.entries(content)) {
          if (typeof value !== "string" || !value.trim()) continue;
          document.querySelectorAll('[data-cws-section="' + CSS.escape(section.section_key) + '"][data-cws-field="' + CSS.escape(field) + '"]').forEach((node) => {
            if (field === "header_phone") {
              node.textContent = value;
              const link = node.closest("a");
              if (link) {
                const digits = value.replace(/[^0-9+]/g, "");
                link.href = "tel:" + (digits.startsWith("+") ? digits : "+977" + digits.replace(/^977/, ""));
                link.setAttribute("aria-label", "Call Pinnacle at " + value);
                link.title = "Call " + value;
              }
              return;
            }

            if (/(image|photo|logo|banner|url)$/i.test(field)) {
              let safeUrl;
              try {
                safeUrl = new URL(value, window.location.href);
              } catch {
                return;
              }
              if (!["http:", "https:"].includes(safeUrl.protocol)) return;
              if (node instanceof HTMLImageElement) {
                node.src = safeUrl.href;
              } else {
                node.style.backgroundImage = 'url("' + safeUrl.href.replace(/["\\\\]/g, "\\\\$&") + '")';
              }
              return;
            }

            node.textContent = value;
          });
        }
      }
      document.documentElement.dataset.cwsContent = "loaded";
    } catch (error) {
      console.warn("CWS content connector could not load published content:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyPublishedContent, { once: true });
  } else {
    applyPublishedContent();
  }
})();
