// Lists the sections of each topic and marks the one being read.
(() => {
  const wide = matchMedia("(min-width: 62.5em)");
  const READING_LINE = 0.35;

  const lists = [...document.querySelectorAll(".view")].flatMap((view) => {
    const sections = [...view.querySelectorAll(":is(.block,.note)[id]")];
    if (sections.length < 2) return [];
    const links = sections.map((section) =>
      createLink(`#${section.id}`, section.querySelector("h2").textContent),
    );
    const box = create(
      "details",
      "toc",
      create("summary", "", "On this page", createIcon("open")),
      create("ol", "", ...links.map((link) => create("li", "", link))),
    );
    view.querySelector(".cols").prepend(box);
    return [{ view, box, sections, links }];
  });

  const setOpen = () => lists.forEach(({ box }) => (box.open = wide.matches));

  const mark = () => {
    const shown = lists.find(({ view }) => view.classList.contains("on"));
    if (!shown) return;
    const line = innerHeight * READING_LINE;
    const current = shown.sections.findLastIndex((section) => section.getBoundingClientRect().top < line);
    shown.links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  wide.addEventListener("change", setOpen);
  addEventListener("scroll", mark, { passive: true });
  setOpen();
})();
