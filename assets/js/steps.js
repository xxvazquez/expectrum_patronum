// Lists the next steps for the chosen age and diagnosis.
(() => {
  const finder = byId("steps-box");
  const list = byId("steps");
  const chosen = (name) => finder.querySelector(`[name=${name}]:checked`).value;

  const render = () => {
    const keys = country.plans[chosen("age")][chosen("diagnosis")];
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
