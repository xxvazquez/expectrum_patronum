// Searches topics, their sections and the directory.
(() => {
  const LIMIT = 8;
  const form = byId("search");
  const input = byId("search-text");
  const panel = byId("hits");
  const count = byId("hits-count");
  let showAll = false;

  const entry = (id, title, label, text, isPlace) => ({
    id,
    title,
    label,
    isPlace,
    heading: ` ${plain(title)}`,
    words: ` ${plain(`${title} ${text}`)}`,
  });

  const entries = [...document.querySelectorAll(".view")].flatMap((view) => {
    const topic = view.querySelector("h1").textContent;
    const about = view.querySelector(".about").textContent;
    const parts = [...view.querySelectorAll(":is(.block,.note)[id]")];
    return [
      entry(view.id, topic, about, `${about} ${view.dataset.search}`),
      ...parts.map((part) =>
        entry(part.id, part.querySelector("h2").textContent, topic, part.textContent),
      ),
    ];
  });
  country.places.forEach((place) => {
    const label = `${place.town} · ${place.type}`;
    const text = `${label} ${place.region} ${place.info}`;
    entries.push(entry(placeId(place), place.name, label, text, true));
  });

  const find = (text) => {
    const words = plain(text).split(" ").filter(Boolean);
    const has = (source) => words.every((word) => source.includes(` ${word}`));
    const found = words.length ? entries.filter((item) => has(item.words)) : [];
    return [...found.filter((item) => has(item.heading)), ...found.filter((item) => !has(item.heading))];
  };

  const summary = (total) => {
    if (!total) return "No results. Try another word.";
    return `${total} ${total === 1 ? "result" : "results"}`;
  };

  const close = () => {
    panel.hidden = true;
    count.textContent = "";
  };

  const createHit = (item) =>
    create("li", "", createLink(`#${item.id}`, item.title, create("span", "", item.label)));

  const createMore = (total) => {
    const button = create("button", "link", `Show all ${total}`);
    button.type = "button";
    button.addEventListener("click", () => {
      const place = [...panel.querySelectorAll("a,button")].indexOf(button);
      showAll = true;
      render();
      panel.querySelectorAll("a")[place].focus();
    });
    return button;
  };

  const render = () => {
    const found = find(input.value);
    panel.hidden = plain(input.value).length < 2;
    count.textContent = panel.hidden ? "" : summary(found.length);
    const groups = [
      ["Topics", found.filter((item) => !item.isPlace)],
      ["Places", found.filter((item) => item.isPlace)],
    ].filter(([, items]) => items.length);
    // The group with the best match comes first.
    if (found[0]?.isPlace) groups.reverse();
    panel.replaceChildren(
      ...(groups.length ? [] : [create("p", "", summary(0))]),
      ...groups.flatMap(([title, items]) => [
        create("h2", "", title, create("span", "", String(items.length))),
        create("ul", "", ...(showAll ? items : items.slice(0, LIMIT)).map(createHit)),
        ...(showAll || items.length <= LIMIT ? [] : [createMore(items.length)]),
      ]),
    );
  };

  const moveFocus = (step) => {
    const stops = [input, ...panel.querySelectorAll("a,button")];
    const next = stops[stops.indexOf(document.activeElement) + step];
    if (next) next.focus();
  };

  input.addEventListener("input", () => {
    showAll = false;
    render();
  });
  input.addEventListener("focus", render);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    render();
    const first = panel.querySelector("a");
    if (first && !panel.hidden) first.click();
    else input.focus();
  });
  form.addEventListener("keydown", (event) => {
    if (panel.hidden) return;
    if (event.key === "Escape") {
      input.focus();
      close();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(event.key === "ArrowDown" ? 1 : -1);
    }
  });
  form.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !form.contains(event.relatedTarget)) close();
  });
  document.addEventListener("click", (event) => {
    if (!event.composedPath().includes(form) || event.target.closest("#hits a")) close();
  });
})();
