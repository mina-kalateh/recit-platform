// Search dialog for every page. Load it after common.js and data.js.
(() => {
    const prefix = ROOT ? "" : "pages/";
    const SECTIONS = [
        { label: "n1", items: PLAYS, page: "play.html", sub: (i) => `${i.author} · ${i.year}` },
        { label: "n2", items: PERFORMANCES, page: "performance.html", sub: (i) => `${i.director} · ${i.venue}` },
        { label: "n3", items: ARTICLES, page: "article.html", sub: (i) => `${i.kind} · ${i.date}` }
    ];
    const MAX = 5; // results per section

    // Lower case, no accents or Arabic marks, and one form for the Persian/Arabic look-alike letters and digits.
    const norm = (s) => s.toLowerCase().normalize("NFKD")
        .replace(/[\u0300-\u036f\u064b-\u065f\u0640\u200c]/g, "")
        .replace(/ي/g, "ی").replace(/ك/g, "ک")
        .replace(/[٠-٩۰-۹]/g, (d) => "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(d) % 10)
        .replace(/\s+/g, " ").trim();

    // Both languages are searched, so a Persian query finds the English page and the other way round.
    const texts = (item) => ["fa", "en"].flatMap((l) => Object.values(item[l] || {}).flat()).filter((v) => typeof v === "string");
    const titles = (item) => ["fa", "en"].map((l) => item[l] && item[l].title).filter(Boolean).map(norm);

    // 3: a title starts with the query, 2: a title contains it, 1: other fields contain every word, 0: no match.
    function score(item, query) {
        const title = titles(item);
        if (title.some((t) => t.startsWith(query))) return 3;
        if (title.some((t) => t.includes(query))) return 2;
        const all = norm(texts(item).join(" "));
        return query.split(" ").every((w) => all.includes(w)) ? 1 : 0;
    }

    const dlg = document.createElement("dialog");
    dlg.className = "search-dlg";
    dlg.innerHTML = `
        <div class="sd-bar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.2-4.2" /></svg>
            <input type="search" autocomplete="off" spellcheck="false">
            <button class="ib sd-close" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        </div>
        <div class="sd-res"></div>`;
    document.body.appendChild(dlg);
    const input = dlg.querySelector("input");
    const box = dlg.querySelector(".sd-res");
    let active = -1;

    function render() {
        const t = TEXT[state.lang];
        const query = norm(input.value);
        active = -1;
        if (!query) {
            box.innerHTML = `<p class="sd-note">${t.srHint}</p>`;
            return;
        }
        const html = SECTIONS.map((sec) => {
            const hits = sec.items
                .filter((item) => item.id)
                .map((item) => [score(item, query), item])
                .filter(([s]) => s > 0)
                .sort((a, b) => b[0] - a[0])
                .slice(0, MAX);
            if (!hits.length) return "";
            const rows = hits.map(([, item]) => {
                const info = item[state.lang];
                const thumb = item.image ? `<div class="th"><img src="${item.image}" alt="" loading="lazy"></div>` : "";
                return `<a class="sd-item" href="${prefix}${sec.page}?id=${item.id}">${thumb}<div><b>${esc(info.title)}</b><span>${esc(sec.sub(info))}</span></div></a>`;
            }).join("");
            return `<div class="sd-sec">${t[sec.label]}</div>${rows}`;
        }).join("");
        box.innerHTML = html || `<p class="sd-note">${t.fEmpty}</p>`;
    }

    function move(step) {
        const items = [...box.querySelectorAll(".sd-item")];
        if (!items.length) return;
        active = active < 0 ? (step > 0 ? 0 : items.length - 1) : (active + step + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === active));
        items[active].scrollIntoView({ block: "nearest" });
    }

    function open() {
        if (dlg.open) return;
        input.value = "";
        render();
        dlg.showModal();
        input.focus();
    }

    input.addEventListener("input", render);
    input.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") { event.preventDefault(); move(1); }
        else if (event.key === "ArrowUp") { event.preventDefault(); move(-1); }
        else if (event.key === "Enter") {
            const items = box.querySelectorAll(".sd-item");
            const target = items[active] || items[0];
            if (target) location.href = target.href;
        }
    });
    document.getElementById("search").addEventListener("click", open);
    dlg.querySelector(".sd-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (event) => { if (event.target === dlg) dlg.close(); });
    document.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            open();
        }
    });

    languageHooks.push((t) => {
        input.placeholder = t.srPh;
        input.setAttribute("aria-label", t.sr);
        dlg.querySelector(".sd-close").setAttribute("aria-label", t.authClose);
        if (dlg.open) render();
    });
})();