// Shows one topic at a time from the address hash and runs the small-screen menu.
(() => {
  const menu = byId("menu");
  const links = byId("links");
  const topicLinks = [...links.querySelectorAll("a")];
  const views = [...document.querySelectorAll(".view")];

  const setMenu = (open) => {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Menu";
  };

  const showTopic = () => {
    const current = views.find((view) => `#${view.id}` === location.hash);
    views.forEach((view) => view.classList.toggle("on", view === current));
    document.documentElement.classList.toggle("topic", Boolean(current));
    topicLinks.forEach((link) => {
      if (current && link.hash === `#${current.id}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    setMenu(false);
    return current;
  };

  const openTopic = () => {
    const current = showTopic();
    scrollTo(0, 0);
    current?.querySelector("h2").focus({ preventScroll: true });
  };

  menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !links.classList.contains("open")) return;
    setMenu(false);
    menu.focus();
  });
  addEventListener("hashchange", openTopic);

  if (showTopic()) openTopic();
})();
