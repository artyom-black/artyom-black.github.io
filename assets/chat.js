/* Website support chat: a round button in the bottom-right corner that opens a small chat.
   Messages are sent by FormSubmit to support.artyomblack@gmail.com and answered by email.
   Styles are in style.css (section "support chat"). */
(() => {
  const SUPPORT = "support.artyomblack@gmail.com";
  const ROOT = new URL(".", document.baseURI);
  const U = p => new URL(p, ROOT).href;
  const BUBBLE = '<svg class="cb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="2.8"/></svg>';
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  document.body.insertAdjacentHTML("beforeend", `
<button class="sc-fab" id="scFab" type="button" aria-controls="scPanel" aria-expanded="false" aria-label="Message us">${BUBBLE}<span class="sc-x">${X}</span></button>
<section class="sc-panel" id="scPanel" role="dialog" aria-modal="false" aria-labelledby="scTitle" aria-hidden="true">
  <div class="sc-head">
    <img src="${U("assets/apple-touch-icon.png")}" alt="" width="38" height="38">
    <div><b id="scTitle">Artyom Black support</b><span>We reply by email</span></div>
    <button class="sc-close" id="scClose" type="button" aria-label="Close chat">${X}</button>
  </div>
  <div class="sc-log" id="scLog" aria-live="polite">
    <div class="sc-msg them">Hi! 👋 How can we help you? Write us anything, and we'll answer by email.</div>
  </div>
  <form class="sc-form" id="scForm" novalidate>
    <label class="sc-sr" for="scEmail">Your email</label>
    <input id="scEmail" type="email" inputmode="email" autocomplete="email" placeholder="Your email, so we can reply" required>
    <div class="sc-row">
      <label class="sc-sr" for="scText">Message</label>
      <textarea id="scText" rows="1" placeholder="Write a message…" required></textarea>
      <button class="sc-send" id="scSend" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
    </div>
    <input class="sc-hp" id="scHp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="sc-fine">Sent by FormSubmit to ${SUPPORT}.</p>
  </form>
</section>`);
  const $ = id => document.getElementById(id);
  const fab = $("scFab"), panel = $("scPanel"), log = $("scLog"), form = $("scForm");
  const email = $("scEmail"), text = $("scText"), send = $("scSend"), honey = $("scHp");
  function openChat() {
    panel.classList.add("open"); panel.setAttribute("aria-hidden", "false");
    fab.setAttribute("aria-expanded", "true"); document.body.classList.add("sc-on");
    setTimeout(() => (email.value ? text : email).focus(), 60);
  }
  function closeChat() {
    panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true");
    fab.setAttribute("aria-expanded", "false"); document.body.classList.remove("sc-on"); fab.focus();
  }
  fab.addEventListener("click", () => panel.classList.contains("open") ? closeChat() : openChat());
  $("scClose").addEventListener("click", closeChat);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && panel.classList.contains("open")) closeChat(); });
  function bubble(kind, content) {
    const el = document.createElement("div");
    el.className = "sc-msg " + kind;
    if (content instanceof Node) el.appendChild(content); else el.textContent = content;
    log.appendChild(el); log.scrollTop = log.scrollHeight; return el;
  }
  function grow() { text.style.height = "auto"; text.style.height = Math.min(text.scrollHeight, 140) + "px"; }
  text.addEventListener("input", grow);
  text.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing && window.matchMedia("(pointer: fine)").matches) { e.preventDefault(); form.requestSubmit(); }
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const address = email.value.trim(), message = text.value.trim();
    if (!message) { text.focus(); return; }
    if (!address || !email.checkValidity()) { bubble("err", "Add your email address above so we can write back to you."); email.focus(); return; }
    bubble("me", message); text.value = ""; grow();
    if (honey.value.trim() !== "") { bubble("them", "Thanks! Your message is on its way."); return; }
    const dots = document.createElement("span");
    dots.className = "sc-typing"; dots.setAttribute("aria-label", "Sending"); dots.innerHTML = "<i></i><i></i><i></i>";
    const wait = bubble("them", dots); send.disabled = true;
    const page = document.querySelector("#page:not([hidden])") ? (document.title || "App page") : "Homepage";
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + SUPPORT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ email: address, _replyto: address, _subject: "Artyom Black Website Support", page: page + " - " + location.href, message: message, _template: "table", _captcha: "false" })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) throw new Error(data.message || "Send failed");
      wait.remove(); bubble("them", "Got it, thanks! We'll reply to " + address + " as soon as we can.");
    } catch (err) {
      console.error(err); wait.remove();
      bubble("err", "That message didn't send. Check your connection and try again, or email " + SUPPORT + ".");
    } finally { send.disabled = false; }
  });
})();
