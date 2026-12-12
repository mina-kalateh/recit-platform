// Article page: reads ?id=... from the address and renders that article.
const detailBox = document.getElementById("detail");
const articleId = new URLSearchParams(location.search).get("id");
const article = ARTICLES.find((item) => item.id === articleId);
const commentsKey = `recit-comments-article-${articleId}`;

function renderArticle(t) {
    if (!article) {
        detailBox.innerHTML = `<p>${t.arMissing}</p>`;
        return;
    }
    const info = article[state.lang];
    document.title = `${info.title} — RÉCIT`;
    const meta = [info.author ? `${t.arBy} ${info.author}` : "", info.mins ? `${info.mins} ${t.mn}` : ""].filter(Boolean).join(" · ");
    const body = (info.body || []).map((p) => `<p>${p}</p>`).join("");
    detailBox.innerHTML = `
        <a class="mu" href="journal.html">${t.arBack}</a>
        <div class="ah">
            <span class="ct">${info.kind} · ${info.date}</span>
            <h1 class="hd">${info.title}</h1>
            ${info.excerpt ? `<p class="lead">${info.excerpt}</p>` : ""}
            ${meta ? `<span class="mu">${meta}</span>` : ""}
        </div>
        ${article.image ? `<div class="ph hero-img"><img src="${ROOT}${article.image}" alt="${info.title}"></div>` : ""}
        <div class="prose">${body}</div>
        ${commentsHtml(t, commentsKey)}`;
}

bindComments(detailBox, commentsKey, renderArticle);
languageHooks.push(renderArticle);
