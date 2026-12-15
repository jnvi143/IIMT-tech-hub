const $ = s => document.querySelector(s);
const LABELS = {workshop:"Workshop",hackathon:"Hackathon",ai:"AI",community:"Developer Community",fest:"Innovation Fest"};
const FILTERS = [["all","All"],["upcoming","Upcoming Events"],["past","Past Events"],["workshop","Workshops"],["hackathon","Hackathons"],["ai","AI Events"],["community","Developer Community"],["fest","Innovation & Project Fests"]];
let filter = "all", query = "", openId = null;

const isPast = e => Date.now() > Date.parse(e.end);
function status(e){
  if (isPast(e)) return ["past","Ended"];
  if (e.dateUnverified) return ["verify","⚠ Date needs verification"];
  if (Date.now() >= Date.parse(e.start)) return ["live","Happening now / today"];
  return ["up","Upcoming"];
}
function left(e){
  let s = Math.max(0, Math.floor((Date.parse(e.start) - Date.now())/1000));
  return [Math.floor(s/86400), Math.floor(s/3600)%24, Math.floor(s/60)%60, s%60];
}
function countText(e){
  if (isPast(e) || e.dateUnverified || Date.now() >= Date.parse(e.start)) return "";
  const [d,h,m,s] = left(e);
  return `⏱ Starts in ${d}d ${h}h ${m}m ${s}s`;
}
const ext = (url,text,cls) => `<a class="btn ${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
function regButton(e){
  if (isPast(e)) return `<span class="btn off" aria-disabled="true">Registration closed</span>`;
  if (!e.registration) return "";
  return e.dateUnverified ? ext(e.registration,"Check date on Luma","ghost") : ext(e.registration,"Register Now","primary");
}
function art(e){
  return e.poster ? `<img src="${e.poster}" alt="${e.title} poster" loading="lazy">`
    : `<div class="noposter ${e.id}"><span>${LABELS[e.categories[0]]}</span><strong>${e.title.split(" – ")[0]}</strong><small>No poster supplied</small></div>`;
}
function card(e){
  const [cls,text] = status(e);
  return `<article class="card ${e.featured?"featured":""} ${isPast(e)?"ended":""}">
    <button class="art" data-open="${e.id}" aria-label="View details: ${e.title}">${art(e)}</button>
    <div class="body">
      <div class="tags"><span class="status ${cls}">${text}</span>${e.categories.map(c=>`<span>${LABELS[c]}</span>`).join("")}</div>
      <h3>${e.title}</h3><p>${e.short}</p>
      <dl><div><dt>📅</dt><dd>${e.date}<br>${e.time}</dd></div><div><dt>📍</dt><dd>${e.venue}</dd></div><div><dt>👥</dt><dd>${e.organizer}</dd></div></dl>
      <p class="mini" data-count="${e.id}">${countText(e)}</p>
      <div class="actions"><button class="btn dark" data-open="${e.id}">View Details</button>${regButton(e)}</div>
    </div></article>`;
}
const byStart = (a,b) => Date.parse(a.start) - Date.parse(b.start);
const empty = msg => `<p class="empty">${msg}</p>`;

function renderLists(){
  const up = EVENTS.filter(e=>!isPast(e)).sort((a,b)=>!!b.featured - !!a.featured || byStart(a,b));
  const past = EVENTS.filter(isPast).sort((a,b)=>byStart(b,a));
  $("#upcomingGrid").innerHTML = up.map(card).join("") || empty("No upcoming events right now. Check back soon.");
  $("#pastGrid").innerHTML = past.map(card).join("") || empty("No past events yet.");
}
function renderResults(){
  const list = EVENTS.filter(e =>
    e.title.toLowerCase().replace(/\s+/g," ").includes(query) &&
    (filter==="all" || (filter==="upcoming" ? !isPast(e) : filter==="past" ? isPast(e) : e.categories.includes(filter))))
    .sort((a,b)=> isPast(a)-isPast(b) || (isPast(a) ? byStart(b,a) : byStart(a,b)));
  $("#resultCount").textContent = `${list.length} event${list.length===1?"":"s"} found`;
  $("#resultGrid").innerHTML = list.map(card).join("") ||
    empty(filter==="hackathon" && !query ? "No hackathons are listed yet." : "No events match your search.");
}
function renderHero(){
  const e = EVENTS.find(x=>x.featured);
  $("#heroActions").innerHTML = `${regButton(e)}<button class="btn light" data-open="${e.id}">View Details</button>`;
  $("#buStatus").textContent = isPast(e) ? "Concluded" : Date.now()>=Date.parse(e.start) ? "Happening today" : "Registration open";
  tickHero();
}
function tickHero(){
  const e = EVENTS.find(x=>x.featured), box = $("#heroCount");
  if (Date.now() >= Date.parse(e.start)) { box.innerHTML = `<p>${isPast(e)?"Bharat Uday 3.0 has concluded.":"Bharat Uday 3.0 is happening today!"}</p>`; return; }
  box.innerHTML = left(e).map((n,i)=>`<div><b>${String(n).padStart(2,"0")}</b><small>${["Days","Hours","Minutes","Seconds"][i]}</small></div>`).join("");
}
const list = a => `<ul class="ticks">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
function openModal(id){
  const e = EVENTS.find(x=>x.id===id); if (!e) return;
  openId = id; const [cls,text] = status(e);
  $("#modalBody").innerHTML = `<div class="m-art">${art(e)}${e.poster?`<a href="${e.poster}" target="_blank">Open full poster ↗</a>`:""}</div>
    <div class="m-text"><span class="status ${cls}">${text}</span><h2 id="mTitle">${e.title}</h2><p>${e.description}</p>
    <dl class="m-facts">${[["Date",e.date],["Time",e.time],["Venue / mode",e.venue],["Organiser",e.organizer],["Eligibility",e.eligibility]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <h4>Benefits &amp; prizes</h4>${list(e.benefits)}
    ${Object.entries(e.extra||{}).map(([k,v])=>`<h4>${k}</h4>${list(v)}`).join("")}
    <h4>Registration</h4>${!isPast(e)&&e.registration?`<p class="link"><a href="${e.registration}" target="_blank" rel="noopener noreferrer">${e.registration}</a></p>`:`<p>${isPast(e)?"Closed. This event has ended.":"No link available."}</p>`}
    <div class="actions">${regButton(e)}${e.secondary&&!isPast(e)?ext(e.secondary.url,e.secondary.label,"ghost"):""}</div></div>`;
  const m = $("#modal"); if (!m.open) m.showModal(); m.scrollTop = 0;
  document.body.classList.add("locked");
}

$("#themes").innerHTML = FEST.themes.map(([i,t])=>`<div class="theme"><span>${i}</span><h3>${t}</h3></div>`).join("");
$("#rules").innerHTML = FEST.rules.map(x=>`<li>${x}</li>`).join("");
$("#submission").innerHTML = FEST.submission.map(x=>`<li>${x}</li>`).join("");
$("#judging").innerHTML = FEST.judging.map(x=>`<li>${x}</li>`).join("");
$("#fees").innerHTML = FEST.fees.map(([k,v])=>`<div class="fee"><span>${k}</span><b>${v}</b></div>`).join("");
$("#filters").innerHTML = FILTERS.map(([k,t])=>`<button data-filter="${k}" aria-pressed="${k===filter}">${t}</button>`).join("");

document.addEventListener("click", ev => {
  const o = ev.target.closest("[data-open]"); if (o) openModal(o.dataset.open);
  const f = ev.target.closest("[data-filter]");
  if (f) { filter = f.dataset.filter; document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed", b===f)); renderResults(); }
  const burger = ev.target.closest("#burger");
  if (burger) burger.setAttribute("aria-expanded", $("#menu").classList.toggle("open"));
  else if (ev.target.closest("#menu a")) { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded","false"); }
});
$("#search").addEventListener("input", e => { query = e.target.value.trim().toLowerCase().replace(/\s+/g," "); renderResults(); });
$("#close").addEventListener("click", ()=>$("#modal").close());
$("#modal").addEventListener("click", e => { if (e.target === $("#modal")) $("#modal").close(); });
$("#modal").addEventListener("close", ()=>{ openId=null; document.body.classList.remove("locked"); });

const signature = () => EVENTS.map(e=>status(e)[0]).join();
let last = signature();
renderHero(); renderLists(); renderResults();
setInterval(()=>{
  const now = signature();
  if (now !== last) { last = now; renderHero(); renderLists(); renderResults(); if (openId) openModal(openId); }
  tickHero();
  document.querySelectorAll("[data-count]").forEach(n => n.textContent = countText(EVENTS.find(e=>e.id===n.dataset.count)));
}, 1000);
