import"./style-QNo7u4vY.js";document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll(".quick-btn").forEach(s=>{s.addEventListener("click",function(){document.getElementById("fromCurrency").value=this.getAttribute("data-from"),document.getElementById("toCurrency").value=this.getAttribute("data-to"),document.getElementById("currencyForm").dispatchEvent(new Event("submit"))})})});document.getElementById("currencyForm").addEventListener("submit",async function(s){s.preventDefault();const e=parseFloat(document.getElementById("amount").value),t=document.getElementById("fromCurrency").value,r=document.getElementById("toCurrency").value,n=document.getElementById("currencyResults");if(isNaN(e)||e<=0){n.innerHTML='<div class="error">Пожалуйста, введите корректную сумму</div>';return}n.innerHTML='<div class="loading">💱 Получение курса валют...</div>';try{const o=await fetch(`https://api.exchangerate-api.com/v4/latest/${t}`);if(!o.ok)throw new Error("Ошибка при получении курсов валют");const c=await o.json();if(!c.rates[r])throw new Error("Выбранная валюта не найдена");const i=c.rates[r],a=(e*i).toFixed(2),d=(1/i).toFixed(4),u=`
            <div class="currency-card">
                <h3>💱 Результат конвертации</h3>
                <div class="currency-info">
                    <p class="conversion-result">${e} ${t} = <strong>${a} ${r}</strong></p>
                    <p><strong>📈 Курс:</strong> 1 ${t} = ${i.toFixed(4)} ${r}</p>
                    <p><strong>📉 Обратный курс:</strong> 1 ${r} = ${d} ${t}</p>
                    <p><em>🕐 Данные на: ${new Date().toLocaleDateString("ru-RU")}</em></p>
                </div>
            </div>
        `;n.innerHTML=u}catch(o){console.error("Error fetching currency rates:",o),n.innerHTML=`<div class="error">${o.message}. Используем демо-данные...</div>`,setTimeout(()=>{const c=l(e,t,r);n.innerHTML=c},1500)}});function l(s,e,t){var i;const n=((i={USD:{EUR:.92,RUB:92.5,GBP:.79,JPY:150.25},EUR:{USD:1.09,RUB:100.5,GBP:.86,JPY:163},RUB:{USD:.0108,EUR:.0099,GBP:.0085,JPY:1.62},GBP:{USD:1.27,EUR:1.16,RUB:117,JPY:190},JPY:{USD:.0067,EUR:.0061,RUB:.62,GBP:.0053}}[e])==null?void 0:i[t])||1,o=(s*n).toFixed(2),c=(1/n).toFixed(4);return`
        <div class="currency-card">
            <h3>💱 Результат конвертации (демо)</h3>
            <div class="currency-info">
                <p class="conversion-result">${s} ${e} = <strong>${o} ${t}</strong></p>
                <p><strong>📈 Курс:</strong> 1 ${e} = ${n.toFixed(4)} ${t}</p>
                <p><strong>📉 Обратный курс:</strong> 1 ${t} = ${c} ${e}</p>
                <p><em>⚠️ Это демо-данные. Реальные курсы могут отличаться.</em></p>
            </div>
        </div>
    `}
