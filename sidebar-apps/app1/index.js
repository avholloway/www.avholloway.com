const sidebar_app = new window.webex.Application();
await sidebar_app.onReady();
const dca = document.querySelector("#dynamic-content-area");
dca.innerHTML = "app ready";