import"./style-QNo7u4vY.js";document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll(".query-tag").forEach(o=>{o.addEventListener("click",function(){const a=this.getAttribute("data-query");document.getElementById("searchQuery").value=a,document.getElementById("booksForm").dispatchEvent(new Event("submit"))})})});document.getElementById("booksForm").addEventListener("submit",async function(o){o.preventDefault();const a=document.getElementById("searchQuery").value.trim(),e=document.getElementById("booksResults");if(!a){e.innerHTML='<div class="error">Пожалуйста, введите поисковый запрос</div>';return}e.innerHTML='<div class="loading">🔍 Поиск книг...</div>';try{const r=await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(a)}&limit=6`);if(!r.ok)throw new Error("Ошибка при поиске книг");const t=await r.json();if(t.docs.length===0){e.innerHTML='<div class="error">📚 Книги по вашему запросу не найдены</div>';return}let s=`<h3>📚 Найдено книг: ${t.numFound.toLocaleString()}</h3>`;s+=`<p>Показано первых ${Math.min(t.docs.length,6)} результатов:</p>`,t.docs.slice(0,6).forEach((n,d)=>{const i=n.title||"Неизвестное название",h=n.author_name?n.author_name[0]:"Неизвестный автор",u=n.first_publish_year||"Год издания неизвестен",c=n.isbn?n.isbn[0]:"",l=n.cover_i;s+=`
                <div class="book-card">
                    <div class="book-info">
                        <h4>${d+1}. ${i}</h4>
                        <p><strong>✍️ Автор:</strong> ${h}</p>
                        <p><strong>📅 Год издания:</strong> ${u}</p>
                        ${c?`<p><strong>🔖 ISBN:</strong> ${c}</p>`:""}
                        ${l?`
                            <div class="book-cover">
                                <img src="https://covers.openlibrary.org/b/id/${l}-M.jpg" 
                                     alt="Обложка книги '${i}'" 
                                     onerror="this.style.display='none'">
                            </div>
                        `:""}
                    </div>
                </div>
            `}),e.innerHTML=s}catch(r){console.error("Error fetching books:",r),e.innerHTML=`<div class="error">${r.message}</div>`,setTimeout(()=>{const t=g(a);e.innerHTML=t},1500)}});function g(o){const e={javascript:[{title:"JavaScript: The Good Parts",author:"Douglas Crockford",year:2008},{title:"Eloquent JavaScript",author:"Marijn Haverbeke",year:2018},{title:"You Don't Know JS",author:"Kyle Simpson",year:2015}],"harry potter":[{title:"Harry Potter and the Philosopher's Stone",author:"J.K. Rowling",year:1997},{title:"Harry Potter and the Chamber of Secrets",author:"J.K. Rowling",year:1998},{title:"Harry Potter and the Prisoner of Azkaban",author:"J.K. Rowling",year:1999}],"stephen king":[{title:"The Shining",author:"Stephen King",year:1977},{title:"It",author:"Stephen King",year:1986},{title:"The Stand",author:"Stephen King",year:1978}]}[o.toLowerCase()]||[{title:`Результаты для "${o}"`,author:"Разные авторы",year:2023},{title:"Искусство программирования",author:"Дональд Кнут",year:1968},{title:"Чистый код",author:"Роберт Мартин",year:2008}];let r=`<h3>📚 Демо-результаты для "${o}"</h3>`;return e.forEach((t,s)=>{r+=`
            <div class="book-card">
                <div class="book-info">
                    <h4>${s+1}. ${t.title}</h4>
                    <p><strong>✍️ Автор:</strong> ${t.author}</p>
                    <p><strong>📅 Год издания:</strong> ${t.year}</p>
                    <p><em>⚠️ Это демо-данные</em></p>
                </div>
            </div>
        `}),r}
