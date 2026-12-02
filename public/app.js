// Valeurs fictives pour la maquette uniquement.
const demoResults = [1.24, 2.45, 1.08, 3.72, 1.66, 5.10, 1.31, 2.87];
const history = document.getElementById("history");
history.innerHTML = demoResults.map(value => {
  const level = value < 1.5 ? "low" : value < 3 ? "mid" : "high";
  return `<div class="result ${level}">${value.toFixed(2)}x</div>`;
}).join("");
document.getElementById("latest").textContent = demoResults[1].toFixed(2) + "x";
document.getElementById("count").textContent = demoResults.length;
const average = demoResults.reduce((sum, value) => sum + value, 0) / demoResults.length;
document.getElementById("average").textContent = average.toFixed(2) + "x";
