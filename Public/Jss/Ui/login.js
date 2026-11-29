import { createCharacter } from "../character/character.js";
import { login } from "../services/auth.service.js";
import { ADMIN_WHATSAPP_NUMBER, ADMIN_MESSAGE, CHARACTER_MODE, CHARACTER_IMAGE, DIALOGUE } from "../config/app.config.js";

export function mountLogin(root) {
  root.innerHTML = `<section class="login"><div class="form">
    <div class="field" id="fid"><input id="id" type="text" maxlength="64" autocomplete="off" autocapitalize="off" aria-label="ID" spellcheck="false"></div>
    <div class="field" id="fpw"><input id="pw" type="password" maxlength="128" autocomplete="off" aria-label="Password"></div>
    <button class="confirm" id="go" type="button">Confirm</button></div>
    <button class="admin-btn" id="admin" type="button">Admin</button></section>`;
  const $ = s => root.querySelector(s), page = $(".login");
  const ch = createCharacter(page, { mode: CHARACTER_MODE, image: CHARACTER_IMAGE });
  ch.say(DIALOGUE.initial);
  const id = $("#id"), pw = $("#pw"), fid = $("#fid"), fpw = $("#fpw");
  let busy = false, peekT;
  const on = f => f.matches(":hover") || f.matches(":focus-within") || f.classList.contains("touch");

  const refresh = () => {
    page.classList.toggle("interacting", on(fid) || on(fpw));
    if (busy) return;
    ch.lean(on(fid) || on(fpw) ? 40 : 0);
    if (on(fpw)) ch.setState("secret");
    else if (on(fid)) { ch.setState("curious"); clearTimeout(peekT); peekT = setTimeout(() => on(fid) && !busy && ch.setState("peeking"), 700); }
    else ch.setState(id.value || pw.value ? "typing" : "idle");
    if (id.value && !pw.value) ch.say(DIALOGUE.askPassword);
    else if (pw.value && !id.value) ch.say(DIALOGUE.askId);
    else if (!id.value && !pw.value) ch.say(DIALOGUE.initial);
    else ch.say("");
  };
  [fid, fpw].forEach(f => {
    ["mouseenter", "mouseleave"].forEach(e => f.addEventListener(e, () => setTimeout(refresh)));
    f.addEventListener("touchstart", () => { f.classList.add("touch"); refresh(); }, { passive: true });
    f.addEventListener("focusin", refresh);
    f.addEventListener("focusout", () => { f.classList.remove("touch"); setTimeout(refresh); });
  });
  [id, pw].forEach(i => {
    i.addEventListener("input", refresh);
    i.addEventListener("keydown", e => e.key === "Enter" && $("#go").click());
  });
  // keep Confirm visible above the mobile keyboard
  const reveal = () => setTimeout(() => $("#go").scrollIntoView({ block: "nearest", behavior: "smooth" }), 250);
  [id, pw].forEach(i => i.addEventListener("focus", reveal));
  window.visualViewport?.addEventListener("resize", () => document.activeElement?.matches("input") && reveal());
  $("#admin").onclick = () => {
    if (ADMIN_WHATSAPP_NUMBER.startsWith("YOUR_")) return;
    window.open(`https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(ADMIN_MESSAGE)}`, "_blank", "noopener");
  };
  $("#go").onclick = async () => {
    if (busy || !/^[A-Za-z0-9._-]{1,64}$/.test(id.value.trim()) || !pw.value) { if (id.value && pw.value) { ch.setState("failure"); ch.say(DIALOGUE.failure); } return; }
    busy = true; $("#go").disabled = true;
    const r = await login(id.value, pw.value);
    pw.value = ""; $("#go").disabled = false;
    if (r.ok) { ch.setState("success"); ch.say(DIALOGUE.success); return; }
    ch.setState("failure"); ch.say(DIALOGUE.failure);
    setTimeout(() => { busy = false; refresh(); }, 2200);
  };
}
