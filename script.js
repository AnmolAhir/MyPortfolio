// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile nav toggle
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // animate skill bars inside this element
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Contact form
function sendMessage() {
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const msg = document.getElementById('contactMsg').value.trim();
  if (!name || !email || !msg) { alert('Please fill in all fields.'); return; }
  window.location.href = `mailto:ahiranmol65@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(msg + '\n\nFrom: ' + name + '\nEmail: ' + email)}`;
}

// HEATMAP
(function buildHeatmap() {
  const WEEKS = 53, DAYS = 7;
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function pseudoRand(seed) {
    let s = seed;
    return function() { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
  }
  const rand = pseudoRand(0xdeadbeef);
  const data = []; let total = 0;
  const hotWeeks = new Set([10,11,12,13,14,22,23,24,25,26,38,39,40,41,42]);
  for (let w = 0; w < WEEKS; w++) {
    const week = [];
    for (let d = 0; d < DAYS; d++) {
      if (d === 0 || d === 6) { week.push(0); continue; }
      const isHot = hotWeeks.has(w);
      const base = isHot ? 0.72 : 0.28;
      const r = rand();
      let count = 0;
      if (r < base) { count = isHot ? Math.floor(rand()*8)+1 : Math.floor(rand()*4)+1; }
      week.push(count); total += count;
    }
    data.push(week);
  }
  document.getElementById('totalContribs').textContent = total;
  document.getElementById('heatmapContribCount').textContent = total;
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - (WEEKS * 7 - 1));
  const monthsEl = document.getElementById('heatmapMonths');
  let lastMonth = -1; const monthPositions = [];
  for (let w = 0; w < WEEKS; w++) {
    const d = new Date(startDate); d.setDate(d.getDate() + w * 7);
    const mo = d.getMonth();
    if (mo !== lastMonth) { monthPositions.push({ week: w, label: MONTHS[mo] }); lastMonth = mo; }
  }
  const CELL_W = 14;
  monthPositions.forEach((mp, i) => {
    const nextWeek = monthPositions[i+1] ? monthPositions[i+1].week : WEEKS;
    const lbl = document.createElement('div');
    lbl.className = 'hm-month-label';
    lbl.textContent = mp.label;
    lbl.style.width = ((nextWeek - mp.week) * CELL_W) + 'px';
    lbl.style.flexShrink = '0';
    monthsEl.appendChild(lbl);
  });
  function levelFor(c) { if(!c)return 0; if(c<=1)return 1; if(c<=3)return 2; if(c<=5)return 3; return 4; }
  const grid = document.getElementById('heatmapGrid');
  for (let w = 0; w < WEEKS; w++) {
    const col = document.createElement('div'); col.className = 'heatmap-week';
    for (let d = 0; d < DAYS; d++) {
      const cell = document.createElement('div');
      const count = data[w][d];
      cell.className = 'heatmap-day hm-' + levelFor(count);
      cell.title = count === 0 ? 'No contributions' : count + ' contribution' + (count>1?'s':'');
      col.appendChild(cell);
    }
    grid.appendChild(col);
  }
})();

// Force download for resume to bypass browser PDF viewer
const downloadBtn = document.getElementById('download-resume-btn');
if (downloadBtn) {
  downloadBtn.addEventListener('click', function(e) {
    if (typeof resumeBase64 !== 'undefined') {
      e.preventDefault();
      const filename = this.getAttribute('download') || 'Anmol_Ahir_Resume.pdf';
      
      const byteCharacters = atob(resumeBase64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], {type: 'application/octet-stream'});
      
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(blobUrl);
      document.body.removeChild(a);
    }
  });
}
