(function () {
  document.documentElement.classList.add('js');
  var button = document.querySelector('.menu-button');
  var nav = document.getElementById('navigation');
  if (button && nav) {
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { button.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); });
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.spotlight-card').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--x', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--y', (event.clientY - rect.top) + 'px');
      });
    });
  }
})();


/* Project pop-up modal */
(function () {
  var projects = {
    monitoring: {
      title: 'Production Monitoring for Docker Apps & Infrastructure — Telegraf, InfluxDB & Grafana',
      tags: 'Telegraf / InfluxDB / Grafana / Docker',
      items: [
        'Monitored multiple containerized applications and the servers hosting them from a single stack.',
        'Telegraf agents collect host metrics (CPU, memory, disk, network) and per-container Docker metrics.',
        'InfluxDB stores time-series data; Grafana dashboards give a live view of app and infrastructure health.',
        'Faster troubleshooting by correlating container behaviour with host resource usage.'
      ]
    },
    healthcheck: {
      title: 'Daily Infrastructure Healthcheck & Audit Automation',
      tags: 'PowerShell / Active Directory / EMC Networker / iDRAC',
      items: [
        'Automated daily health checks across core infrastructure, replacing manual verification.',
        'Checks Active Directory and domain-controller health, backup job status, and server hardware health via iDRAC.',
        'Generates a consolidated daily report for operations follow-up.',
        'Keeps a dated record of checks that serves as audit and compliance evidence.'
      ]
    },
    'backup-pipeline': {
      title: 'Automated Encrypted Backup Pipeline',
      tags: 'Bash / Rclone / SSH / Cron',
      items: [
        ['Architecture', 'Designed and implemented an automated backup system for critical company applications'],
        ['Encrypted Off-Site Transfers', 'Implemented encrypted backup transfers to remote VPS storage with 100% reliability and zero data loss incidents'],
        ['Alerting', 'Automated email notifications for backup failures and transfer interruptions']
      ]
    },
    'vuln-toolkit': {
      title: 'Automated Vulnerability Assessment Toolkit',
      tags: 'Python / Nmap / Nikto / Gemini API',
      items: [
        ['Development', 'Built an integrated security toolkit combining Nikto and Nmap for vulnerability scanning'],
        ['AI Integration', 'Used Google Gemini API to analyze results and extract critical vulnerabilities'],
        ['Automation', 'Deployed scheduled scans on VPS that generate weekly email reports with prioritized security findings and remediation steps']
      ]
    }
  };
  var modal = document.getElementById('project-modal');
  if (!modal) return;
  var titleEl = document.getElementById('project-modal-title');
  var tagsEl = modal.querySelector('.project-modal-tags');
  var listEl = modal.querySelector('.project-modal-list');
  var closeButton = modal.querySelector('.project-modal-close');
  var lastFocused = null;
  function openProject(key, card) {
    var data = projects[key];
    if (!data) return;
    lastFocused = card || document.activeElement;
    titleEl.textContent = data.title;
    tagsEl.textContent = data.tags;
    listEl.textContent = '';
    data.items.forEach(function (item) {
      var li = document.createElement('li');
      if (typeof item === 'string') {
        li.textContent = item;
      } else {
        var strong = document.createElement('strong');
        strong.textContent = item[0] + ': ';
        li.appendChild(strong);
        li.appendChild(document.createTextNode(item[1]));
      }
      listEl.appendChild(li);
    });
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeButton) closeButton.focus();
  }
  function closeProject() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  document.querySelectorAll('.project-card[data-project]').forEach(function (card) {
    card.addEventListener('click', function () { openProject(card.getAttribute('data-project'), card); });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(card.getAttribute('data-project'), card); }
    });
  });
  if (closeButton) closeButton.addEventListener('click', closeProject);
  modal.addEventListener('click', function (event) { if (event.target === modal) closeProject(); });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && modal.classList.contains('open')) closeProject(); });
})();
