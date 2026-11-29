// >>> FUTURE HOME SCREEN GOES HERE <<<
// Replace this file (or repoint main.js) with a module exporting mountHome(root, { user, onLogout }).
export function mountHome(root, { onLogout }) {
  root.innerHTML = `<section class="home-slot"><div><h1>Authenticated</h1><p>Home screen placeholder</p><button id="lo">Sign out</button></div></section>`;
  root.querySelector("#lo").onclick = onLogout;
}
