const asociados = [
  { login: "bricafon", turno: "DB", procesos: ["Pick", "Pit", "Pack", "Rebin", "Dock"], color: "dodgerblue" },
  { login: "islrica", turno: "D5", procesos: ["Pick", "Dock"], color: "gold" },
  { login: "anorvpma", turno: "DX", procesos: ["Pick", "Dock"], color: "tomato" },
  { login: "seguralm", turno: "DB", procesos: ["Pick", "Dock", "Trans"], color: "violet" },
  { login: "ivzpauli", turno: "DX", procesos: ["Pick", "Dock"], color: "limegreen" },
  { login: "isavargy", turno: "D5", procesos: ["Pick", "Dock"], color: "orange" },
  { login: "pinedrol", turno: "DX", procesos: ["Dock", "Pick"], color: "orchid" },
  { login: "gagibran", turno: "DB", procesos: ["Pick", "Pack", "Rebin", "Dock", "Capitan"], color: "teal" },
  { login: "aedsonsa", turno: "DB", procesos: ["Pick", "Dock", "Capitan", "TDR"], color: "darkred" },
  { login: "quirozzg", turno: "DX", procesos: ["Pick", "Pack", "Dock"], color: "slateblue" }
];

const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");
const popup = document.getElementById("popup");
const popupBody = document.getElementById("popupBody");

let currentDate = new Date();
let asignaciones = JSON.parse(localStorage.getItem("asignaciones")) || {};

function renderCalendar() {
  calendar.innerHTML = "";
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  monthYear.textContent = `${currentDate.toLocaleString("es-MX", { month: "long" })} ${year}`;

  for (let i = 0; i < firstDay; i++) {
    const emptyCell = document.createElement("div");
    calendar.appendChild(emptyCell);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    const dateKey = `${year}-${month + 1}-${d}`;
    cell.innerHTML = `<strong>${d}</strong>`;

    if (asignaciones[dateKey]) {
      asignaciones[dateKey].forEach(a => {
        const tag = document.createElement("div");
        tag.textContent = a.login;
        tag.style.background = a.color;
        tag.style.color = "white";
        tag.style.fontSize = "12px";
        tag.style.marginTop = "2px";
        tag.style.borderRadius = "5px";
        cell.appendChild(tag);
      });
    }

    cell.onclick = () => mostrarPopup(dateKey);
    calendar.appendChild(cell);
  }
}

function mostrarPopup(dateKey) {
  popup.classList.remove("hidden");
  popupBody.innerHTML = `<h3>Asignar a ${dateKey}</h3>`;

  asociados.forEach(a => {
    const div = document.createElement("div");
    div.innerHTML = `
      <strong style="color:${a.color}">${a.login}</strong> (${a.turno})<br>
      <small>${a.procesos.join(", ")}</small><br>
      <button onclick="asignarDia('${dateKey}', '${a.login}')">Vacaciones</button>
      <button onclick="asignarDia('${dateKey}', '${a.login}', true)">DP</button>
    `;
    div.style.marginBottom = "10px";
    popupBody.appendChild(div);
  });
}

function cerrarPopup() {
  popup.classList.add("hidden");
}

function asignarDia(dateKey, login, dp = false) {
  const asociado = asociados.find(a => a.login === login);
  if (!asignaciones[dateKey]) asignaciones[dateKey] = [];
  asignaciones[dateKey].push({
    login: login,
    color: dp ? "gray" : asociado.color,
    tipo: dp ? "dp" : "vacaciones"
  });
  localStorage.setItem("asignaciones", JSON.stringify(asignaciones));
  renderCalendar();
  cerrarPopup();
}

document.getElementById("prevMonth").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

document.getElementById("nextMonth").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

window.onload = () => {
  renderCalendar();
};