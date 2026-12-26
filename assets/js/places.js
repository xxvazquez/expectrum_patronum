// Filters the directory by type, region and text.
(() => {
  const type = byId("f-type");
  const region = byId("f-reg");
  const query = byId("f-q");
  const count = byId("count");
  const list = byId("list");

  const fill = (select, allLabel, values) =>
    select.append(new Option(allLabel, ""), ...values.map((value) => new Option(value, value)));

  const summary = (total) => {
    if (!total) return "No results. Clear the filters or use the national map below.";
    return `${total} ${total === 1 ? "result" : "results"}`;
  };

  const render = () => {
    const words = plain(query.value);
    const matches = country.places.filter(
      (place) =>
        (!type.value || place.type === type.value) &&
        (!region.value || place.region === region.value) &&
        plain(`${place.name} ${place.town}`).includes(words),
    );
    count.textContent = summary(matches.length);
    list.replaceChildren(
      ...matches.map((place) => {
        const entry = create(
          "li",
          "block entry",
          create("h3", "", createLink(place.url, place.name)),
          create("span", "", `${place.town}, ${place.region} · ${place.type}`),
          create("p", "", place.info),
        );
        entry.id = placeId(place);
        return entry;
      }),
    );
  };

  const setType = (value) => {
    type.value = value;
    region.value = "";
    query.value = "";
    render();
  };

  const regions = [...new Set(country.places.map((place) => place.region))];
  fill(type, "All types", country.placeTypes);
  fill(region, country.allRegions, regions.sort((a, b) => a.localeCompare(b, country.locale)));

  type.addEventListener("change", render);
  region.addEventListener("change", render);
  query.addEventListener("input", render);
  byId("reset").addEventListener("click", () => setType(""));
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-place-type]");
    if (link) setType(link.dataset.placeType);
  });
  render();
})();
