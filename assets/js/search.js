// Searches topics, their sections and the directory.
(() => {
  const LIMIT = 12;
  const form = byId("search");
  const input = byId("search-text");
  const panel = byId("hits");
  const count = byId("hits-count");
  const list = byId("hits-list");

  const entry = (id, title, topic, label, text, isPlace) => ({
    id,
    title,
    topic,
    label,
    isPlace,
    heading: ` ${plain(title)}`,
    words: ` ${plain(`${title} ${text}`)}`,
  });

  const entries = [...document.querySelectorAll(".view")].flatMap((view) => {
    const topic = view.querySelector("h2").textContent;
    const about = view.querySelector(".band p").textContent;
    const parts = [...view.querySelectorAll(":is(.block,.note)[id]:not(.entry)")];
    return [
      entry(view.id, topic, view.id, about, `${about} ${view.dataset.search}`),
      ...parts.map((part) =>
        entry(part.id, part.querySelector("h3").textContent, view.id, topic, part.textContent),
      ),
    ];
  });
  country.places.forEach((place) => {
    const label = `${place.town} · ${place.type}`;
    const text = `${label} ${place.region} ${place.info}`;
    entries.push(entry(placeId(place), place.name, "places", label, text, true));
  });

  const find = (text) => {
    const words = plain(text).split(" ").filter(Boolean);
    const has = (source) => words.every((word) => source.includes(` ${word}`));
    const found = words.length ? entries.filter((item) => has(item.words)) : [];
    return [...found.filter((item) => has(item.heading)), ...found.filter((item) => !has(item.heading))];
  };

  const summary = (total) => {
    if (!total) return "No results. Try another word, or a Polish term.";
    if (total > LIMIT) return `First ${LIMIT} of ${total} results`;
    return `${total} ${total === 1 ? "result" : "results"}`;
  };

  const close = () => {
    panel.hidden = true;
  };

  const render = () => {
    const found = find(input.value);
    panel.hidden = plain(input.value).length < 2;
    count.textContent = panel.hidden ? "" : summary(found.length);
    list.replaceChildren(
      ...found.slice(0, LIMIT).map((item) => {
        const link = createLink(`#${item.id}`, item.title, create("span", "", item.label));
        link.dataset.topic = item.topic;
        if (item.isPlace) link.dataset.placeType = "";
        return create("li", "", link);
      }),
    );
  };

  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    render();
    const first = list.querySelector("a");
    if (first && !panel.hidden) first.click();
    else input.focus();
  });
  form.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || panel.hidden) return;
    input.focus();
    close();
  });
  form.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !form.contains(event.relatedTarget)) close();
  });
  document.addEventListener("click", (event) => {
    if (!form.contains(event.target) || event.target.closest("#hits a")) close();
  });
})();
