import Chart from 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';

const sidebarToggle = document.querySelector('#sidebar-toggle');
const sidebar = document.querySelector('#sidebar');
const overlay = document.querySelector('#sidebar-overlay');

function toggleSidebar() {
  sidebar?.classList.toggle('-translate-x-full');
  overlay?.classList.toggle('hidden');
}

sidebarToggle?.addEventListener('click', toggleSidebar);
overlay?.addEventListener('click', toggleSidebar);

document.querySelectorAll('[data-nav-link]').forEach((link) => {
  if (link.href === window.location.href) link.classList.add('bg-white/10');
});

const lineCtx = document.getElementById('donation-line');
if (lineCtx) {
  new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
      datasets: [{
        label: 'Donations',
        data: [18000, 22000, 19500, 26000, 28000, 32000],
        borderColor: '#d4af37',
        backgroundColor: 'rgba(212,175,55,0.18)',
        fill: true,
        tension: 0.4
      }]
    },
    options: { plugins:{ legend:{ display:false } }, scales:{ y:{ ticks:{ color:'#cbd5e1' }, grid:{ color:'rgba(148,163,184,0.2)' } }, x:{ ticks:{ color:'#cbd5e1' }, grid:{ display:false } } } }
  });
}

const pieCtx = document.getElementById('giving-pie');
if (pieCtx) {
  new Chart(pieCtx, {
    type: 'doughnut',
    data: {
      labels: ['Tithes', 'Missions', 'Building', 'Youth'],
      datasets: [{
        data: [55, 18, 17, 10],
        backgroundColor: ['#d4af37', '#22d3ee', '#a78bfa', '#38bdf8'],
        borderWidth: 0
      }]
    },
    options: { plugins:{ legend:{ position:'bottom', labels:{ color:'#cbd5e1' } } }, cutout: '62%' }
  });
}

const toasts = document.querySelector('#toast');
export function showToast(msg) {
  if (!toasts) return;
  toasts.textContent = msg;
  toasts.classList.remove('hidden');
  setTimeout(()=>toasts.classList.add('hidden'), 2500);
}

document.querySelectorAll('[data-delete]').forEach((btn)=>{
  btn.addEventListener('click', ()=> showToast('Item removed'));
});

document.querySelectorAll('[data-approve]').forEach((btn)=>{
  btn.addEventListener('click', ()=> showToast('Request approved'));
});

const modalTriggers = document.querySelectorAll('[data-modal-target]');
const modals = document.querySelectorAll('[data-modal]');
modalTriggers.forEach((btn)=>{
  btn.addEventListener('click', ()=>{
    const id = btn.dataset.modalTarget;
    document.querySelector(`[data-modal="${id}"]`)?.classList.remove('hidden');
  });
});
modals.forEach((m)=>{
  m.querySelectorAll('[data-close]').forEach((c)=> c.addEventListener('click', ()=> m.classList.add('hidden')));
  m.addEventListener('click',(e)=>{ if(e.target===m) m.classList.add('hidden');});
});
