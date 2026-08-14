// ===== MENU HAMBÚRGUER =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('ativo');
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('ativo');
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
        nav.classList.remove('ativo');
    }
});

// ===== QUIZ INTERATIVO =====
function verificarQuiz() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    if (!q1 || !q2 || !q3) {
        alert('Por favor, responda todas as perguntas!');
        return;
    }

    let pontos = 0;
    if (q1.value === 'correta') pontos++;
    if (q2.value === 'correta') pontos++;
    if (q3.value === 'correta') pontos++;

    const resultado = `Você acertou ${pontos} de 3 perguntas!`;
    const mensagemResultado = `
        ${resultado}
        ${pontos === 3 ? '🎉 Parabéns! Você é um verdadeiro fã de Dragon Ball!' : 
          pontos === 2 ? '👏 Muito bom! Você conhece bem a série!' : 
          pontos === 1 ? '📚 Continue assistindo e aprenda mais!' : 
          '💪 Estude mais sobre Dragon Ball e tente novamente!'}
    `;

    document.getElementById('resultText').textContent = mensagemResultado;
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
}

function resetarQuiz() {
    document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.checked = false;
    });
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('quizResult').style.display = 'none';
}

// ===== FORMULÁRIO DE CONTATO =====
function enviarFormulario(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação simples
    if (nome.length < 3) {
        alert('Por favor, digite um nome com pelo menos 3 caracteres!');
        return;
    }

    if (!validarEmail(email)) {
        alert('Por favor, digite um email válido!');
        return;
    }

    if (mensagem.length < 10) {
        alert('Por favor, digite uma mensagem com pelo menos 10 caracteres!');
        return;
    }

    // Limpar formulário
    document.querySelector('.form').reset();

    // Mostrar mensagem de sucesso
    document.getElementById('mensagemSucesso').style.display = 'block';

    // Esconder mensagem após 5 segundos
    setTimeout(() => {
        document.getElementById('mensagemSucesso').style.display = 'none';
    }, 5000);

    console.log('Formulário enviado:', { nome, email, mensagem });
}

function validarEmail(email) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
}

// ===== EFEITOS ADICIONAIS =====
// Adicionar efeito de scroll ao header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 15px rgba(255, 140, 0, 0.4)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(255, 140, 0, 0.3)';
    }
});

// Animação de entrada dos cards ao scroll
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observador.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    observador.observe(card);
});

// Adicionar animação CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Contador de visitas (armazenado no localStorage)
function inicializarContador() {
    let visitas = localStorage.getItem('visitasDragonBall') || 0;
    visitas = parseInt(visitas) + 1;
    localStorage.setItem('visitasDragonBall', visitas);
    console.log(`Número de visitas: ${visitas}`);
}

inicializarContador();

// Log no console
console.log('%c🐉 Bem-vindo ao Dragon Ball Universe! 🐉', 'color: #ff8c00; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.8);');
