document
  .getElementById("currencyForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById("amount").value);
    const fromCurrency = document.getElementById("fromCurrency").value;
    const toCurrency = document.getElementById("toCurrency").value;
    const resultsDiv = document.getElementById("currencyResults");

    if (isNaN(amount) || amount <= 0) {
      resultsDiv.innerHTML =
        '<div class="error">Пожалуйста, введите корректную сумму</div>';
      return;
    }

    resultsDiv.innerHTML =
      '<div class="loading">💱 Получение курса валют...</div>';

    try {
      // Бесплатный API курсов валют - ExchangeRate-API
      const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
      );

      if (!response.ok) {
        throw new Error("Ошибка при получении курсов валют");
      }

      const data = await response.json();

      if (!data.rates[toCurrency]) {
        throw new Error("Выбранная валюта не найдена");
      }

      const rate = data.rates[toCurrency];
      const convertedAmount = (amount * rate).toFixed(2);
      const reverseRate = (1 / rate).toFixed(4);

      const resultHTML = `
            <div class="currency-card">
                <h3>💱 Результат конвертации</h3>
                <div class="currency-info">
                    <p class="conversion-result">${amount} ${fromCurrency} = <strong>${convertedAmount} ${toCurrency}</strong></p>
                    <p><strong>📈 Курс:</strong> 1 ${fromCurrency} = ${rate.toFixed(
        4
      )} ${toCurrency}</p>
                    <p><strong>📉 Обратный курс:</strong> 1 ${toCurrency} = ${reverseRate} ${fromCurrency}</p>
                    <p><em>🕐 Данные на: ${new Date().toLocaleDateString(
                      "ru-RU"
                    )}</em></p>
                </div>
            </div>
        `;

      resultsDiv.innerHTML = resultHTML;
    } catch (error) {
      console.error("Error fetching currency rates:", error);
      resultsDiv.innerHTML = `<div class="error">${error.message}. Используем демо-данные...</div>`;

      // Демо-данные с реалистичными курсами
      setTimeout(() => {
        const demoResult = getDemoConversion(amount, fromCurrency, toCurrency);
        resultsDiv.innerHTML = demoResult;
      }, 1500);
    }
  });

// Функция для демо-конвертации валют
function getDemoConversion(amount, fromCurrency, toCurrency) {
  const demoRates = {
    USD: { EUR: 0.85, RUB: 92.5, GBP: 0.73, JPY: 110.25 },
    EUR: { USD: 1.18, RUB: 108.0, GBP: 0.86, JPY: 130.0 },
    RUB: { USD: 0.0108, EUR: 0.0093, GBP: 0.0079, JPY: 1.19 },
    GBP: { USD: 1.37, EUR: 1.16, RUB: 126.0, JPY: 151.0 },
    JPY: { USD: 0.0091, EUR: 0.0077, RUB: 0.84, GBP: 0.0066 },
  };

  const rate = demoRates[fromCurrency]?.[toCurrency] || 1;
  const convertedAmount = (amount * rate).toFixed(2);
  const reverseRate = (1 / rate).toFixed(4);

  return `
        <div class="currency-card">
            <h3>💱 Результат конвертации (демо)</h3>
            <div class="currency-info">
                <p class="conversion-result">${amount} ${fromCurrency} = <strong>${convertedAmount} ${toCurrency}</strong></p>
                <p><strong>📈 Курс:</strong> 1 ${fromCurrency} = ${rate.toFixed(
    4
  )} ${toCurrency}</p>
                <p><strong>📉 Обратный курс:</strong> 1 ${toCurrency} = ${reverseRate} ${fromCurrency}</p>
                <p><em>⚠️ Это демо-данные. Реальные курсы могут отличаться.</em></p>
            </div>
        </div>
    `;
}

// Обработчики для быстрых конвертаций
document.querySelectorAll(".quick-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document.getElementById("fromCurrency").value =
      this.getAttribute("data-from");
    document.getElementById("toCurrency").value = this.getAttribute("data-to");
    document.getElementById("currencyForm").dispatchEvent(new Event("submit"));
  });
});
