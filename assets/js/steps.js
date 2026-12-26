// Lists the next steps for the chosen age and diagnosis.
(() => {
  const finder = byId("steps-box");
  const list = byId("steps");
  const chosen = (name) => finder.querySelector(`[name=${name}]:checked`).value;

  const render = () => {
    const plan = country.plans[chosen("age")];
    const keys = chosen("dx") === "1" ? plan.diagnosed : plan.undiagnosed;
    list.replaceChildren(
      ...keys.map((key) => {
        const { title, text, topic } = country.steps[key];
        const heading = create("b", "", createLink(`#${topic}`, title));
        return create("li", "card tint", create("div", "item", heading, create("span", "", text)));
      }),
    );
  };

  finder.addEventListener("change", render);
  render();
})();
