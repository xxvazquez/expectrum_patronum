// Shows one topic at a time from the address hash and runs the small-screen menu.
(() => {
  const menu = byId("menu");
  const links = byId("links");
  const main = byId("main");
  const views = [...document.querySelectorAll(".view")];
  const topicLinks = views.map((view) => links.querySelector(`a[href="#${view.id}"]`));
  const homeTitle = document.title;
  const positions = new Map();
  let followedLink = true;

  const setMenu = (open) => {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Topics";
  };

  const showView = (current) => {
    views.forEach((view) => view.classList.toggle("on", view === current));
    document.documentElement.classList.toggle("topic", Boolean(current));
    document.title = current ? `${current.querySelector("h1").textContent} | expectrumnum` : homeTitle;
    topicLinks.forEach((link) => {
      if (current && link.hash === `#${current.id}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  // A followed link opens at its target; going back returns to the earlier position.
  const openHash = () => {
    const target = byId(location.hash.slice(1));
    if (target && (target === main || !main.contains(target))) return;
    const view = target?.closest(".view");
    const isScreen = !target || target === view || target.id === "start";
    showView(view);
    if (!followedLink && positions.has(location.hash)) scrollTo(0, positions.get(location.hash));
    else if (isScreen) scrollTo(0, 0);
    else target.scrollIntoView();
    followedLink = false;
    const focus = isScreen ? (view ?? byId("start")).querySelector("h1") : target;
    focus.tabIndex = -1;
    focus.focus({ preventScroll: true });
  };

  menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    positions.set(location.hash, scrollY);
    followedLink = link.hash !== location.hash;
    setMenu(false);
  });
  addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !links.classList.contains("open")) return;
    setMenu(false);
    menu.focus();
  });
  addEventListener("hashchange", openHash);

  // Without a hash the start screen is already showing, and focus stays at the top of the page.
  if (location.hash) openHash();
})();
