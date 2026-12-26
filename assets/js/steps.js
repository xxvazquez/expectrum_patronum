// Lists the next steps for the chosen age and diagnosis.
(() => {
  const age = byId("age");
  const diagnosis = byId("diagnosis");
  const list = byId("steps");

  const render = () => {
    const keys = country.plans[age.value][diagnosis.value];
    list.replaceChildren(
      ...keys.map((key) => {
        const { title, text, topic } = country.steps[key];
        const step = create("li", "", createLink(`#${topic}`, title), create("span", "", text));
        step.dataset.topic = topic;
        return step;
      }),
    );
  };

  age.addEventListener("change", render);
  diagnosis.addEventListener("change", render);
  render();
})();
