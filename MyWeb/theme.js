const btn = document.getElementById('themeBtn');
const stored = localStorage.getItem('creative-theme');

if(stored){
  document.documentElement.setAttribute('data-theme', stored);
}

function updateBtn(){
  const theme = document.documentElement.getAttribute('data-theme') || 'light';
  btn.textContent = theme === 'dark' ? 'Switch to Light' : 'Switch to Dark';
  btn.setAttribute('aria-pressed', theme === 'dark');
}
updateBtn();

btn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('creative-theme', next);
  updateBtn();
});

document.querySelectorAll('.pill').forEach(p => {
  p.addEventListener('dblclick', () => {
    const val = prompt('Edit text:', p.textContent.trim());
    if(val !== null) p.textContent = val;
  });
});
