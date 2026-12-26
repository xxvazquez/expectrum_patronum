// Filters the directory by type, region, age, map and text.
(() => {
  const type = byId("f-type");
  const region = byId("f-reg");
  const age = byId("f-age");
  const query = byId("f-q");
  const count = byId("count");
  const list = byId("list");

  const fill = (select, allLabel, values) =>
    select.append(new Option(allLabel, ""), ...values.map((value) => new Option(value, value)));

  const NOT_STATED = "Not stated";

  const summary = (total, unstated) => {
    const more = unstated
      ? ` ${unstated} more ${unstated === 1 ? "doesn’t" : "don’t"} state ages: choose “${NOT_STATED}” to see ${unstated === 1 ? "it" : "them"}.`
      : "";
    if (!total) return more ? `No results.${more}` : "No results. Clear the filters or use the national map below.";
    return `${total} ${total === 1 ? "result" : "results"}${more && `.${more}`}`;
  };

  const checkedOn = (day) =>
    day
      ? new Date(day).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
      : "not recorded";

  const render = () => {
    const words = plain(query.value);
    const found = country.places.filter(
      (place) =>
        (!type.value || place.type === type.value) &&
        (!region.value || place.region === region.value) &&
        plain(`${place.name} ${place.town}`).includes(words),
    );
    const unstated = found.filter((place) => !place.ages);
    const isAge = country.ages.includes(age.value);
    const byAge = isAge ? found.filter((place) => place.ages?.includes(age.value)) : unstated;
    const matches = age.value ? byAge : found;
    count.textContent = summary(matches.length, isAge ? unstated.length : 0);
    document.querySelectorAll(".map .has").forEach((shape) => {
      shape.classList.toggle("on", shape.dataset.region === region.value);
    });
    list.replaceChildren(
      ...matches.map((place) => {
        const about = create(
          "div",
          "",
          create("h3", "", createLink(place.url, place.name)),
          create("p", "", place.info.replace(/(\d) (?=\d)/g, "$1\u00a0")),
        );
        if (place.maps) {
          const reviews = createLink(
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.maps)}`,
            "Google rating and reviews",
          );
          reviews.setAttribute("aria-label", `Google rating and reviews: ${place.name}`);
          about.append(create("p", "", reviews));
        }
        about.append(
          create("p", "src", `Source: ${country.sources[place.source]}. Last checked: ${checkedOn(place.checked)}`),
        );
        const where = create("div", "", place.town, create("span", "", place.region), create("span", "", place.type));
        const entry = create("li", "entry", about, where);
        entry.id = placeId(place);
        return entry;
      }),
    );
  };

  const setFilters = (newType, newRegion) => {
    type.value = newType;
    region.value = newRegion;
    age.value = "";
    query.value = "";
    render();
  };

  // The region menu offers the same choice to keyboard and screen reader users.
  const drawMap = (holder) => {
    const make = (tag, attributes) => {
      const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
      Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
      return element;
    };
    const svg = make("svg", { viewBox: countryMap.viewBox, "aria-hidden": "true" });
    countryMap.regions.forEach(({ name, path }) => {
      const total = country.places.filter((place) => place.region === name).length;
      const shape = make("path", { d: path, "data-region": name, class: total ? "has" : "" });
      const title = make("title", {});
      title.textContent = total ? `${name}: ${total} listed here` : `${name}: none listed yet`;
      shape.append(title);
      svg.append(shape);
    });
    svg.addEventListener("click", (event) => {
      const shape = event.target.closest(".has");
      if (!shape) return;
      const isChosen = shape.dataset.region === region.value && location.hash === "#places";
      setFilters("", isChosen ? "" : shape.dataset.region);
      if (!holder.closest("#places")) location.hash = "#places";
    });
    holder.append(svg);
  };

  const regions = [...new Set(country.places.map((place) => place.region))];
  fill(type, "All types", country.placeTypes);
  fill(region, country.allRegions, regions.sort((a, b) => a.localeCompare(b, country.locale)));
  fill(age, "All ages", [...country.ages, NOT_STATED]);

  type.addEventListener("change", render);
  region.addEventListener("change", render);
  age.addEventListener("change", render);
  query.addEventListener("input", render);
  byId("reset").addEventListener("click", () => setFilters("", ""));
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-place-type]");
    if (link) setFilters(link.dataset.placeType, "");
  });
  document.querySelectorAll("[data-map]").forEach(drawMap);
  render();
})();
