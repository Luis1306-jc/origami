/* OrigamiGuide — script.js
   - menu responsive
   - buscador básico
   - categorías (redirigen a figuras con query)
   - botones "Ver" muestran modal básico (demo)
*/

document.addEventListener('DOMContentLoaded', () => {

    // Menu toggle
    const menuBtn = document.querySelectorAll('.menu-btn');
    const nav = document.querySelectorAll('.nav');
    menuBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            nav.forEach(n => n.classList.toggle('nav-open'));
        });
    });

    // Search in hero (basic demo alert)
    const searchInput = document.querySelector('.search');
    const searchBtn = document.querySelector('.btn-accent');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const q = searchInput.value.trim();
            if (!q) { alert('Escribe algo para buscar 😊'); return; }
            // Redirect to figuras with query
            window.location.href = `figuras.html?search=${encodeURIComponent(q)}`;
        });
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchBtn.click();
        });
    }

    // Categories -> figuras page with ?categoria=
    document.querySelectorAll('.categories li').forEach(li => {
        li.addEventListener('click', () => {
            const cat = li.dataset.cat || li.textContent.trim();
            window.location.href = `figuras.html?categoria=${encodeURIComponent(cat)}`;
        });
    });

    // Card "Ver" buttons (delegation)
    document.querySelectorAll('.btn-outline').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = btn.closest('.card');
            const title = card ? card.querySelector('h3').innerText : 'Figura';
            alert(`Abrir tutorial: ${title}\n(Implementa la página individual más adelante).`);
        });
    });

    // On figuras.html: read query params to filter (simple)
    if (window.location.pathname.endsWith('figuras.html')) {
        const params = new URLSearchParams(window.location.search);
        const cat = params.get('categoria');
        const search = params.get('search');
        const heading = document.querySelector('.page-header h1');
        if (cat) {
            heading.textContent = `Figuras: ${decodeURIComponent(cat)}`;
        } else if (search) {
            heading.textContent = `Resultados para "${decodeURIComponent(search)}"`;
        }
    }

});
