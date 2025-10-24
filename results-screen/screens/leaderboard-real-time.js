import { navigateTo, socket } from "../app.js";

export default function renderScreen1() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div id="leaderboard">
      <h2>Players Connected</h2>
      <ul id="playerList"></ul>
    </div>
  `;

  const list = document.getElementById("playerList");

  socket.on("updatePlayers", (players) => {
    list.innerHTML = "";
    players.forEach((p) => {
      const li = document.createElement("li");
      li.textContent = `${p.nickname} - ${p.score} pts`;
      list.appendChild(li);
    });
  });

  socket.on("showWinner", (data) => {
    navigateTo("/screen2", { players: data });
  });
}
