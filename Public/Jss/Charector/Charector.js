// Independent character component. API: createCharacter(mount, {mode,image}) -> {setState, say, lean}
const SVG = `<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
<path d="M38 120C30 230 40 285 60 300H140C160 285 170 230 162 120Z" fill="#15131c"/>
<path d="M55 300C58 240 80 215 100 215S142 240 145 300Z" fill="#6b4a63"/>
<rect x="88" y="180" width="24" height="40" fill="#f6dccd"/>
<ellipse cx="100" cy="112" rx="58" ry="62" fill="#f8e3d6"/>
<path d="M40 112C38 50 70 30 100 30S162 50 160 112C150 80 140 70 128 66C110 80 88 80 72 66C58 72 46 90 40 112Z" fill="#1d1a26"/>
<g class="eyes"><g class="eye"><ellipse cx="78" cy="118" rx="13" ry="15" fill="#fff"/><g class="iris"><circle cx="78" cy="120" r="9" fill="#4d7fd6"/><circle cx="78" cy="120" r="4.5" fill="#12203f"/><circle cx="74" cy="115" r="3" fill="#fff"/></g></g>
<g class="eye"><ellipse cx="122" cy="118" rx="13" ry="15" fill="#fff"/><g class="iris"><circle cx="122" cy="120" r="9" fill="#4d7fd6"/><circle cx="122" cy="120" r="4.5" fill="#12203f"/><circle cx="118" cy="115" r="3" fill="#fff"/></g></g></g>
<ellipse cx="66" cy="141" rx="9" ry="5" fill="#f4a3a3" opacity=".6"/><ellipse cx="134" cy="141" rx="9" ry="5" fill="#f4a3a3" opacity=".6"/>
<path class="mouth" d="M92 150Q100 157 108 150" stroke="#b5655f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<g class="hand" fill="#f8e3d6" stroke="#d9b9a8" stroke-width="1.5"><rect x="58" y="102" width="46" height="34" rx="14"/><rect class="gapf" x="108" y="102" width="34" height="34" rx="14"/></g>
</svg>`;

export function createCharacter(mount, { mode = "code", image = "" } = {}) {
  const el = document.createElement("div"); el.className = "char"; el.dataset.state = "idle";
  el.innerHTML = (mode === "image" ? `<img src="${image}" alt="">` : SVG) + `<div class="bubble hide"></div>`;
  mount.appendChild(el);
  const bubble = el.querySelector(".bubble"), img = el.querySelector("img");
  const imgFx = { curious: "scale(1.06)", peeking: "scale(1.06)", covering: "scale(.97)", secret: "scale(.97)", success: "scale(1.04)", failure: "rotate(-2deg)" };
  return {
    setState(s) { el.dataset.state = s; if (img) img.style.transform = imgFx[s] || ""; },
    say(t) { bubble.textContent = t || ""; bubble.classList.toggle("hide", !t); },
    lean(px) { el.style.setProperty("--lean", px + "px"); }
  };
}
