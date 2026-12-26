// Shared helpers.
const byId = (id) => document.getElementById(id);

const create = (tag, className = "", ...children) => {
  const element = document.createElement(tag);
  element.className = className;
  element.append(...children);
  return element;
};

const createLink = (href, ...children) => {
  const link = create("a", "", ...children);
  link.href = href;
  return link;
};

// Icons are the symbols at the top of the page.
const createIcon = (name) => {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#icon-${name}`);
  icon.setAttribute("aria-hidden", "true");
  icon.append(use);
  return icon;
};

// Lets "swiadczenie" match "świadczenie".
const plain = (text) =>
  text
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const placeId = (place) => `place-${plain(`${place.name} ${place.town}`).replace(/ /g, "-")}`;
