import { navigateTo, socket } from "../app.js";

export default function renderScreen2(data) {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div id="final">
      <h2>Final Results</h2>
      <ul id="finalList"></ul>
      <button id="sortAlpha">Sort Alphabetically</button>
      <button id="resetBtn">Reset Game</button>
    </div>
  `;

  const list = document.getElementById("finalList");
  const players = data?.players || [];

  function renderList(arr) {
    list.innerHTML = "";
    arr.forEach((p, i) => {
      const li = document.createElement("li");
      li.textContent = `${i + 1}. ${p.nickname} (${p.score} pts)`;
      list.appendChild(li);
    });
  }

  renderList(players);

  document.getElementById("sortAlpha").onclick = () => {
    const sorted = [...players].sort((a, b) =>
      a.nickname.localeCompare(b.nickname)
    );
    renderList(sorted);
  };

  document.getElementById("resetBtn").onclick = async () => {
    await fetch("http://localhost:5050/game/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    navigateTo("/");
  };
}
