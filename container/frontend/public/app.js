
const state = {
  titleMap: {
    dashboard: "Дашборд",
    products: "Товары",
    publish: "Публикация",
    finance: "Финансы",
    nocodb: "NocoDB View"
  }
};

const buttons = document.querySelectorAll(".menu-btn");
const tabs = document.querySelectorAll(".tab");
const pageTitle = document.getElementById("page-title");
const frame = document.getElementById("nocodb-frame");
const toast = document.getElementById("toast");
const logBox = document.getElementById("log-box");

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2600);
}

function activateTab(tabName) {
  buttons.forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabName));
  tabs.forEach(tab => tab.classList.toggle("active", tab.id === `tab-${tabName}`));
  pageTitle.textContent = state.titleMap[tabName] || "AvitoLoader";
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => activateTab(btn.dataset.tab));
});

function loadFrame() {
  const url = window.APP_CONFIG?.nocodbViewUrl;
  if (!url) {
    frame.srcdoc = '<div style="font-family:Arial;padding:24px">NOCODB_VIEW_URL не задан</div>';
    return;
  }
  frame.src = url;
}
loadFrame();

document.getElementById("reload-embed").addEventListener("click", () => {
  frame.src = "about:blank";
  setTimeout(loadFrame, 100);
  showToast("NocoDB view обновлён");
});

document.getElementById("open-full").addEventListener("click", () => {
  window.open(window.APP_CONFIG.nocodbViewUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("open-nocodb").addEventListener("click", () => {
  window.open(window.APP_CONFIG.nocodbViewUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("product-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const values = Object.fromEntries(formData.entries());
  const now = new Date().toLocaleString("ru-RU");
  const line = `[${now}] Заглушка сохранения: ${JSON.stringify(values)}`;
  logBox.textContent = `${line}\n${logBox.textContent}`;
  showToast("Форма сохранена как локальная заглушка");
});

document.querySelectorAll(".mock-action").forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const now = new Date().toLocaleString("ru-RU");
    const line = `[${now}] Выполнено действие-заглушка: ${action}`;
    logBox.textContent = `${line}\n${logBox.textContent}`;
    showToast(`Выполнено: ${action}`);
  });
});
