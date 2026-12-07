// Copy buttons
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  const note = document.getElementById("copyNote");
  try { await navigator.clipboard.writeText(b.dataset.copy); if (note) note.textContent = "Copied: " + b.dataset.copy; }
  catch (e) { if (note) note.textContent = "Copy manually: " + b.dataset.copy; }
}));

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.15});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Live status
const HOST = "play.raizensmp.fun", BEDROCK_PORT = 19141;
async function status() {
  try {
    const d = await (await fetch("https://api.mcsrvstat.us/3/" + HOST)).json();
    document.getElementById("dot").className = "dot " + (d.online ? "on" : "off");
    document.getElementById("state").textContent = d.online ? "Online" : "Offline";
    if (d.online) {
      document.getElementById("players").textContent = d.players.online + " / " + d.players.max;
      document.getElementById("version").textContent = d.version || "-";
    }
  } catch (e) { document.getElementById("state").textContent = "Unavailable"; }
  try {
    const b = await (await fetch("https://api.mcsrvstat.us/bedrock/3/" + HOST + ":" + BEDROCK_PORT)).json();
    document.getElementById("bdot").className = "dot " + (b.online ? "on" : "off");
    document.getElementById("bstate").textContent = b.online ? "Online" : "Offline";
  } catch (e) { document.getElementById("bstate").textContent = "Unavailable"; }
}
if (document.getElementById("state")) { status(); setInterval(status, 60000); }
