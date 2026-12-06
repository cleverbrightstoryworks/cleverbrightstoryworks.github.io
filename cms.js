// Read-only public resource listing. No write token belongs in browser code.
(async function () {
  const target = document.querySelector("[data-sanity-resources]");
  if (!target || !window.CLEVERBRIGHT_CMS) return;
  const { projectId, dataset, apiVersion } = window.CLEVERBRIGHT_CMS;
  if (!projectId || projectId === "ADD_SANITY_PROJECT_ID") return;
  const query = encodeURIComponent('*[_type == "article" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc)[0...30]{title, "slug": slug.current, excerpt, publishedAt, "image": featuredImage.asset->url, seoTitle, seoDescription}');
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Resource request failed");
    const payload = await response.json();
    const articles = payload.result || [];
    if (!articles.length) return;
    target.innerHTML = "";
    for (const article of articles) {
      const card = document.createElement("article");
      card.className = "feature-card resource-card";
      if (article.image) {
        const image = document.createElement("img");
        image.src = article.image; image.alt = ""; image.loading = "lazy";
        card.append(image);
      }
      const title = document.createElement("h2"); title.textContent = article.title || "Untitled resource";
      const summary = document.createElement("p"); summary.textContent = article.excerpt || "";
      const date = document.createElement("p"); date.className = "resource-date";
      date.textContent = article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : "";
      card.append(title, summary, date); target.append(card);
    }
    const emptyState = target.nextElementSibling;
    if (emptyState && emptyState.classList.contains("empty-state")) emptyState.hidden = true;
  } catch (error) {
    console.error("CleverBright resources could not be loaded.", error);
  }
})();
