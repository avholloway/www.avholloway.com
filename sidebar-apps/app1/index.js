const app = new window.webex.Application();
await app.onReady();
const dca = document.querySelector("#dynamic-content-area");
dca.innerHTML = "app ready";