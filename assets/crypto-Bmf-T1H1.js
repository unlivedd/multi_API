import"./style-QNo7u4vY.js";document.addEventListener("DOMContentLoaded",function(){document.getElementById("cryptoResults");const s=document.getElementById("loadTopCrypto"),a=document.getElementById("searchCrypto"),e=document.getElementById("cryptoSearch");m(),s.addEventListener("click",m),a.addEventListener("click",function(){const n=e.value.trim().toLowerCase();n&&d(n)}),e.addEventListener("keypress",function(n){if(n.key==="Enter"){const t=e.value.trim().toLowerCase();t&&d(t)}})});async function m(){const s=document.getElementById("cryptoResults");s.innerHTML='<div class="loading">₿ Загрузка топ криптовалют...</div>';try{const a=await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false");if(!a.ok)throw new Error("Ошибка при загрузке данных");const e=await a.json();let n="<h3>🏆 Топ 10 криптовалют по рыночной капитализации</h3>";n+='<div class="crypto-grid">',e.forEach((t,o)=>{var l,p,g;const r=t.price_change_percentage_24h,c=r>=0?"price-up":"price-down",i=r>=0?"📈":"📉";n+=`
                <div class="crypto-card">
                    <div class="crypto-header">
                        <img src="${t.image}" alt="${t.name}" class="crypto-icon">
                        <div class="crypto-name">
                            <h4>${o+1}. ${t.name} (${t.symbol.toUpperCase()})</h4>
                            <span class="rank">Ранг: ${t.market_cap_rank||"N/A"}</span>
                        </div>
                    </div>
                    <div class="crypto-info">
                        <p><strong>💵 Цена:</strong> $${((l=t.current_price)==null?void 0:l.toLocaleString())||"N/A"}</p>
                        <p><strong>💰 Рыночная капитализация:</strong> $${((p=t.market_cap)==null?void 0:p.toLocaleString())||"N/A"}</p>
                        <p><strong>📊 Объем (24ч):</strong> $${((g=t.total_volume)==null?void 0:g.toLocaleString())||"N/A"}</p>
                        <p class="${c}"><strong>${i} Изменение (24ч):</strong> ${r?r.toFixed(2):"0"}%</p>
                        <p><strong>🔄 Обновлено:</strong> ${new Date(t.last_updated).toLocaleString("ru-RU")}</p>
                    </div>
                </div>
            `}),n+="</div>",s.innerHTML=n}catch(a){console.error("Error fetching crypto data:",a),s.innerHTML=`<div class="error">${a.message}. Загружаем демо-данные...</div>`,setTimeout(()=>{h()},1500)}}async function d(s){const a=document.getElementById("cryptoResults");a.innerHTML='<div class="loading">🔍 Поиск криптовалюты...</div>';try{const e=await fetch(`https://api.coingecko.com/api/v3/coins/${s}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`);if(!e.ok)throw new Error("Криптовалюта не найдена");const n=await e.json(),t=n.market_data,o=t.price_change_percentage_24h,r=o>=0?"price-up":"price-down",c=o>=0?"📈":"📉",i=`
            <div class="crypto-card detailed">
                <div class="crypto-header">
                    <img src="${n.image.large}" alt="${n.name}" class="crypto-icon large">
                    <div class="crypto-name">
                        <h3>${n.name} (${n.symbol.toUpperCase()})</h3>
                        <span class="rank">Ранг: ${n.market_cap_rank||"N/A"}</span>
                    </div>
                </div>
                <div class="crypto-info">
                    <p><strong>💵 Текущая цена:</strong> $${t.current_price.usd.toLocaleString()}</p>
                    <p><strong>💰 Рыночная капитализация:</strong> $${t.market_cap.usd.toLocaleString()}</p>
                    <p><strong>📊 Объем (24ч):</strong> $${t.total_volume.usd.toLocaleString()}</p>
                    <p class="${r}"><strong>${c} Изменение (24ч):</strong> ${o?o.toFixed(2):"0"}%</p>
                    <p><strong>📈 Максимум (24ч):</strong> $${t.high_24h.usd.toLocaleString()}</p>
                    <p><strong>📉 Минимум (24ч):</strong> $${t.low_24h.usd.toLocaleString()}</p>
                    <p><strong>🔄 Обновлено:</strong> ${new Date(n.last_updated).toLocaleString("ru-RU")}</p>
                </div>
            </div>
        `;a.innerHTML=i}catch(e){console.error("Error searching crypto:",e),a.innerHTML=`<div class="error">${e.message}. Попробуйте найти другую криптовалюту.</div>`,setTimeout(()=>{u(s)},2e3)}}function h(){const s=[{name:"Bitcoin",symbol:"btc",price:43250,change:2.5,rank:1},{name:"Ethereum",symbol:"eth",price:2580,change:1.2,rank:2},{name:"Binance Coin",symbol:"bnb",price:325,change:-.8,rank:3},{name:"Cardano",symbol:"ada",price:.52,change:3.1,rank:4},{name:"Solana",symbol:"sol",price:102,change:5.7,rank:5}];let a="<h3>🏆 Демо: Топ криптовалют</h3>";a+='<div class="crypto-grid">',s.forEach((e,n)=>{const t=e.change>=0?"price-up":"price-down",o=e.change>=0?"📈":"📉";a+=`
            <div class="crypto-card">
                <div class="crypto-header">
                    <div class="crypto-icon demo">${e.symbol.toUpperCase()}</div>
                    <div class="crypto-name">
                        <h4>${n+1}. ${e.name} (${e.symbol.toUpperCase()})</h4>
                        <span class="rank">Ранг: ${e.rank}</span>
                    </div>
                </div>
                <div class="crypto-info">
                    <p><strong>💵 Цена:</strong> $${e.price.toLocaleString()}</p>
                    <p class="${t}"><strong>${o} Изменение (24ч):</strong> ${e.change}%</p>
                    <p><em>⚠️ Это демо-данные</em></p>
                </div>
            </div>
        `}),a+="</div>",document.getElementById("cryptoResults").innerHTML=a}function u(s){const a={btc:"bitcoin",eth:"ethereum",bnb:"binancecoin",ada:"cardano",sol:"solana",xrp:"ripple",doge:"dogecoin",dot:"polkadot"};let e=`<div class="error">Криптовалюта "${s}" не найдена.</div>`;e+='<div class="suggestions"><h4>🔍 Попробуйте эти популярные криптовалюты:</h4><div class="suggestion-tags">',Object.entries(a).forEach(([n,t])=>{e+=`<span class="suggestion-tag" data-id="${t}">${n.toUpperCase()}</span>`}),e+="</div></div>",document.getElementById("cryptoResults").innerHTML=e,document.querySelectorAll(".suggestion-tag").forEach(n=>{n.addEventListener("click",function(){document.getElementById("cryptoSearch").value=this.getAttribute("data-id"),d(this.getAttribute("data-id"))})})}
