// Filters the directory by region, map, type, age and text.
(() => {
  const filters = byId("filters");
  const directory = filters.parentElement;
  const type = byId("f-type");
  const region = byId("f-reg");
  const age = byId("f-age");
  const query = byId("f-q");
  const count = byId("count");
  const list = byId("list");
  const more = byId("more");
  const reset = byId("reset");
  const mapBox = byId("map-box");
  const nearType = byId("n-type");
  const nearRegion = byId("n-reg");
  const wide = matchMedia("(min-width: 62.5em)");
  const FIRST = 20;
  let showAll = false;

  const fill = (select, allLabel, values) =>
    select.append(new Option(allLabel, ""), ...values.map((value) => new Option(value, value)));

  // Turns the phone number in a description into a link that calls it.
  const withPhone = (text) => {
    const [, before, number, after] = text.match(/^(.*?Phone )(\d[\d ]{7,}\d)(.*)$/s) ?? [];
    if (!number) return [text];
    return [before, createLink(`tel:+48${number.replace(/ /g, "")}`, number.replace(/ /g, "\u00a0")), after];
  };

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

  const regionLabel = (name) => {
    if (!name) return "\u00a0";
    const total = country.places.filter((place) => place.region === name).length;
    return total ? `${name}: ${total} listed here` : `${name}: none listed yet`;
  };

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
    reset.hidden = !(type.value || region.value || age.value || query.value);
    more.hidden = showAll || matches.length <= FIRST;
    more.textContent = `Show all ${matches.length}`;
    document.querySelectorAll("#map .has").forEach((shape) => {
      shape.classList.toggle("on", shape.dataset.region === region.value);
    });
    byId("map").lastChild.textContent = regionLabel(region.value);
    list.replaceChildren(
      ...(showAll ? matches : matches.slice(0, FIRST)).map((place) => {
        const about = create(
          "div",
          "",
          create("h3", "", createLink(place.url, place.name)),
          create("p", "", ...withPhone(place.info)),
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
        const where = create(
          "div",
          "where",
          create("b", "", place.town),
          create("span", "", place.region),
          create("span", "", place.type),
          create("span", "", `Ages: ${place.ages ? place.ages.join(" and ").toLowerCase() : "not stated"}`),
        );
        const entry = create("li", "entry", about, where);
        entry.id = placeId(place);
        return entry;
      }),
    );
  };

  // The filters stay in view beside a long list. Return to its start, so they keep their place when it gets shorter.
  const filter = () => {
    const isPast = wide.matches && directory.getBoundingClientRect().top < filters.getBoundingClientRect().top;
    showAll = false;
    render();
    if (isPast) directory.scrollIntoView();
  };

  const setFilters = (newType, newRegion) => {
    type.value = newType;
    region.value = newRegion;
    age.value = "";
    query.value = "";
    filter();
  };

  // A link to one place needs its entry in the list, whatever the filters hide.
  const showLinkedPlace = () => {
    const id = location.hash.slice(1);
    if (byId(id) || !country.places.some((place) => placeId(place) === id)) return;
    setFilters("", "");
    showAll = true;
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
      const isListed = country.places.some((place) => place.region === name);
      svg.append(make("path", { d: path, "data-region": name, class: isListed ? "has" : "" }));
    });
    const label = create("p");
    label.setAttribute("aria-hidden", "true");
    svg.addEventListener("pointerover", (event) => {
      label.textContent = regionLabel(event.target.dataset.region || region.value);
    });
    svg.addEventListener("pointerleave", () => {
      label.textContent = regionLabel(region.value);
    });
    svg.addEventListener("click", (event) => {
      const shape = event.target.closest(".has");
      if (!shape) return;
      const { region: name } = shape.dataset;
      region.value = name === region.value ? "" : name;
      filter();
    });
    holder.append(svg, label);
  };

  const regions = [...new Set(country.places.map((place) => place.region))];
  regions.sort((a, b) => a.localeCompare(b, country.locale));
  [type, nearType].forEach((select) => fill(select, "All types", country.placeTypes));
  [region, nearRegion].forEach((select) => fill(select, country.allRegions, regions));
  fill(age, "All ages", [...country.ages, NOT_STATED]);

  filters.addEventListener("input", filter);
  filters.addEventListener("submit", (event) => event.preventDefault());
  more.addEventListener("click", () => {
    showAll = true;
    render();
    list.children[FIRST].querySelector("a").focus();
  });
  addEventListener("hashchange", showLinkedPlace);
  reset.addEventListener("click", () => {
    setFilters("", "");
    region.focus();
  });
  byId("near-go").addEventListener("click", () => setFilters(nearType.value, nearRegion.value));
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-place-type]");
    if (link) setFilters(link.dataset.placeType, "");
  });
  drawMap(byId("map"));
  const setMap = () => (mapBox.open = wide.matches);
  wide.addEventListener("change", setMap);
  setMap();
  render();
  showLinkedPlace();
})();
