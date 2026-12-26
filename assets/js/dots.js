// Draws a dot chart with one dot highlighted.
document.querySelectorAll(".dots").forEach((chart) => {
  const { total, marked } = chart.dataset;
  for (let dot = 1; dot <= Number(total); dot += 1) {
    chart.append(create("i", dot === Number(marked) ? "on" : ""));
  }
});
