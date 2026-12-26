// Lists the next steps for the chosen age and diagnosis.
(() => {
  const finder = byId("finder");
  const list = byId("steps");
  const summary = byId("steps-for");
  const chosen = (name) => finder.querySelector(`[name=${name}]:checked`);

  const render = () => {
    const keys = country.plans[chosen("age").value][chosen("diagnosis").value];
    summary.textContent = `${chosen("age").dataset.label}, ${chosen("diagnosis").dataset.label}`;
    list.replaceChildren(
      ...keys.map((key) => {
        const { title, text, topic } = country.steps[key];
        return create("li", "", createLink(`#${topic}`, title), create("span", "", text));
      }),
    );
  };

  finder.addEventListener("change", render);
  render();
})();
