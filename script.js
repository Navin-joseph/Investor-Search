function searchInvestors() {
  const sector = document.getElementById("sector").value;
  const country = document.getElementById("country").value;
  const resultsDiv = document.getElementById("results");

  if (!sector || !country) {
    resultsDiv.innerHTML = "<p>Please enter both sector and country.</p>";
    return;
  }

  // Mock AI Response (Allowed in assignment)
  const investors = [
    {
      name: "Sequoia Capital",
      reason: `Actively invests in ${sector} startups across ${country}.`
    },
    {
      name: "Accel Partners",
      reason: `Strong portfolio in ${sector} companies in ${country}.`
    },
    {
      name: "Tiger Global",
      reason: `Known for large-scale investments in ${sector} businesses in ${country}.`
    }
  ];

  let output = `<h3>Top Investors:</h3><ul>`;
  investors.forEach(inv => {
    output += `<li><strong>${inv.name}</strong>: ${inv.reason}</li>`;
  });
  output += `</ul>`;

  resultsDiv.innerHTML = output;
}
