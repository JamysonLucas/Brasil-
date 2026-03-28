// Script para alternar entre dark e light mode
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se há uma preferência salva no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
}

// Função para alternar o tema
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLightMode = body.classList.contains('light-mode');
    themeToggle.textContent = isLightMode ? '☀️' : '🌙';
    // Salva a preferência no localStorage
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});