function calculate() {
  // Yanacaq qiymətləri
  const prices = {
    1: { name: "Dizel", price: 0.9 },
    2: { name: "Adi Benzin", price: 1.0 },
    3: { name: "Premium Benzin", price: 1.5 }
  };

  // HTML-dən dəyərləri götürmək
  let fuelType = document.getElementById("fuel").value;
  let liters = parseFloat(document.getElementById("liters").value);
  let budget = parseFloat(document.getElementById("budget").value);
  let resultBox = document.getElementById("result");

  // Daxil edilən dəyərlərin yoxlanması
  if (isNaN(liters) || liters <= 0) {
    resultBox.style.background = "#ffcccc";
    resultBox.innerHTML = "⚠️ Lütfən düzgün litr miqdarı daxil edin.";
    return;
  }

  if (isNaN(budget) || budget < 0) {
    resultBox.style.background = "#ffcccc";
    resultBox.innerHTML = "⚠️ Lütfən düzgün balans daxil edin.";
    return;
  }

  fuelType = parseInt(fuelType);
  let totalCost = liters * prices[fuelType].price;

  if (budget >= totalCost) {
    let remaining = budget - totalCost;
    resultBox.style.background = "#ccffcc";
    resultBox.innerHTML =
      `✅ Siz <b>${liters}</b> litr <b>${prices[fuelType].name}</b> aldınız.<br>` +
      `Ümumi dəyər: <b>${totalCost.toFixed(2)} AZN</b><br>` +
      `Qalan balans: <b>${remaining.toFixed(2)} AZN</b>`;
  } else {
    let shortage = totalCost - budget;
    resultBox.style.background = "#ffcccc";
    resultBox.innerHTML =
      `⚠️ Balansınız kifayət etmir!<br>` +
      `Ümumi dəyər: <b>${totalCost.toFixed(2)} AZN</b><br>` +
      `Balansınız: <b>${budget.toFixed(2)} AZN</b><br>` +
      `Çatışmayan məbləğ: <b>${shortage.toFixed(2)} AZN</b>`;
  }
}
