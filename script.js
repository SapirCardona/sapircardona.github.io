const stages={
discover:{label:"DISCOVERY",title:"Start with the decision, not the dashboard.",text:"Understand how people work, what problem needs solving, and which definitions and data sources can support a trustworthy answer.",list:["Clarify the business objective and stakeholders.","Map source systems, data ownership and definitions.","Identify constraints, permissions and acceptance criteria."]},
design:{label:"ARCHITECTURE",title:"Build a foundation that can evolve.",text:"Choose the right data flow, model structure and integration strategy for the requirements, balancing reliability, maintainability and performance.",list:["Define ingestion, storage and transformation layers.","Design reusable semantic models and business measures.","Plan security, refresh behavior and exception handling."]},
build:{label:"IMPLEMENTATION",title:"Make reliability measurable.",text:"Develop and test the solution across layers, with attention to data quality, edge cases and alignment with source systems.",list:["Implement pipelines, transformations and business logic.","Reconcile results against source data and validate metrics.","Measure performance and investigate unexpected results."]},
deliver:{label:"DELIVERY",title:"Make the solution useful to people.",text:"Present information clearly, support adoption, and improve the solution based on user feedback and operational needs.",list:["Design reporting or AI interactions around real workflows.","Explain what the results mean and how to use them.","Monitor behavior and prioritize improvements."]}
};
document.querySelectorAll(".stage").forEach(button=>button.addEventListener("click",()=>{const stage=stages[button.dataset.stage];document.querySelectorAll(".stage").forEach(b=>{const on=b===button;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});document.getElementById("stage-label").textContent=stage.label;document.getElementById("stage-title").textContent=stage.title;document.getElementById("stage-text").textContent=stage.text;document.getElementById("stage-list").replaceChildren(...stage.list.map(text=>{const li=document.createElement("li");li.textContent=text;return li}))}));
const menu=document.querySelector(".menu"), nav=document.querySelector(".navlinks");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});


// Privacy-friendly portfolio events. GoatCounter continues to handle pageviews and UTM campaigns.
(() => {
  const pending = [];
  const once = new Set();
  const counterScript = document.querySelector('script[data-goatcounter]');

  function flush() {
    const counter = window.goatcounter;
    if (!counter || typeof counter.count !== 'function') return;
    while (pending.length) {
      const event = pending.shift();
      try { counter.count(event); } catch (_) { /* Analytics must never interrupt the site. */ }
    }
  }

  function track(path, title, oncePerPage = false) {
    if (oncePerPage && once.has(path)) return;
    if (oncePerPage) once.add(path);
    pending.push({ path, title, event: true });
    flush();
  }

  if (counterScript) counterScript.addEventListener('load', flush, { once: true });

  // Only outbound contact actions, not navigation to the Contact section.
  document.querySelectorAll('a[href="https://www.linkedin.com/in/sapir-cardona/"]').forEach(link => {
    link.addEventListener('click', () => track('contact_click_linkedin', 'Contact click: LinkedIn'));
  });

  // Measure actual scrolling through 90% of the scrollable page, once per page load.
  window.addEventListener('scroll', () => {
    const root = document.scrollingElement || document.documentElement;
    const total = root.scrollHeight - root.clientHeight;
    if (total > 0 && root.scrollTop / total >= 0.9) {
      track('scroll_90', 'Scrolled 90% of page', true);
    }
  }, { passive: true });

  // Record cumulative visible-page milestones; hidden tabs do not accrue time.
  const thresholds = [10, 30, 60, 120];
  let visibleMs = 0;
  let visibleSince = null;
  let timer = null;

  function recordReached() {
    for (const seconds of thresholds) {
      if (visibleMs >= seconds * 1000) {
        track('engaged_' + seconds + 's', 'Visible for ' + seconds + ' seconds', true);
      }
    }
  }

  function pauseTimer() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    if (visibleSince !== null) {
      visibleMs += performance.now() - visibleSince;
      visibleSince = null;
    }
    recordReached();
  }

  function resumeTimer() {
    if (document.visibilityState !== 'visible' || visibleSince !== null) return;
    const next = thresholds.find(seconds => !once.has('engaged_' + seconds + 's'));
    if (next === undefined) return;
    visibleSince = performance.now();
    timer = setTimeout(() => {
      pauseTimer();
      resumeTimer();
    }, Math.max(0, next * 1000 - visibleMs));
  }

  document.addEventListener('visibilitychange', () => {
    pauseTimer();
    resumeTimer();
  });
  window.addEventListener('pagehide', pauseTimer);
  window.addEventListener('pageshow', resumeTimer);
  resumeTimer();
})();
