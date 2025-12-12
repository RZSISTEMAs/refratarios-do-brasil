// Preloader Logic
window.addEventListener('load', () => {
    // Ensure the loading bar animation plays out
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    }, 2000); // 2 seconds minimum display time
});

// Scroll Reveal Animation (Intersection Observer)
// This adds the 'visible' class to elements with 'fade-up' when they trigger the observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
});

// Smooth Scroll for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Account for fixed header height (approx 100px)
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }
    });
});

// Navbar Scroll Effect (Optional shadow enhancement)
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
    } else {
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.05)";
    }
});

// Specification Data
const specData = {
    brick: `
        <table class="spec-table">
            <thead>
                <tr>
                    <th>Propriedade</th>
                    <th>Valor Típico</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Teor de Alumina (Al2O3)</td><td>42% - 99%</td></tr>
                <tr><td>Densidade Aparente</td><td>2.10 - 3.20 g/cm³</td></tr>
                <tr><td>Porosidade Aparente</td><td>12% - 22%</td></tr>
                <tr><td>Resistência à Compressão</td><td>> 40 MPa</td></tr>
                <tr><td>Temperatura Limite</td><td>1450°C - 1800°C</td></tr>
            </tbody>
        </table>
    `,
    concrete: `
        <table class="spec-table">
            <thead>
                <tr>
                    <th>Propriedade</th>
                    <th>Valor Típico</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Tipo de Cimento</td><td>Convencional / Baixo Cimento</td></tr>
                <tr><td>Água de Amassamento</td><td>4.5% - 12%</td></tr>
                <tr><td>Densidade após secagem</td><td>2.20 - 2.85 g/cm³</td></tr>
                <tr><td>Resistência Mecânica</td><td>Alta</td></tr>
                <tr><td>Temperatura de Aplicação</td><td>Até 1750°C</td></tr>
            </tbody>
        </table>
    `,
    insulation: `
        <table class="spec-table">
            <thead>
                <tr>
                    <th>Propriedade</th>
                    <th>Valor Típico</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Densidade</td><td>0.5 - 1.0 g/cm³</td></tr>
                <tr><td>Condutividade Térmica</td><td>Baixa (0.15 - 0.40 W/mK)</td></tr>
                <tr><td>Classificação</td><td>ASTM C-155</td></tr>
                <tr><td>Temperatura Limite</td><td>900°C - 1400°C</td></tr>
                <tr><td>Formatos</td><td>Tijolos, Placas, Fibras</td></tr>
            </tbody>
        </table>
    `
};

// Modal Logic
const modal = document.getElementById('spec-modal');
const closeModal = document.querySelector('.close-modal');
const modalBody = document.getElementById('modal-body');
const modalTitle = document.getElementById('modal-title');

document.querySelectorAll('.card-link[data-spec]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const type = link.getAttribute('data-spec');
        if (specData[type]) {
            modalBody.innerHTML = specData[type];
            modalTitle.innerText = `Especificações: ${link.closest('.card').querySelector('h3').innerText}`;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});
