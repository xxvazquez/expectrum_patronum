// Shared helpers.
const byId = (id) => document.getElementById(id);

const create = (tag, className = "", ...children) => {
  const element = document.createElement(tag);
  element.className = className;
  element.append(...children);
  return element;
};

const createLink = (href, text) => {
  const link = create("a", "", text);
  link.href = href;
  return link;
};
