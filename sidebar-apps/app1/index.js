const dca = document.querySelector("#dynamic-content-area");

const app = new window.webex.Application();
await app.onReady();
await app.listen();

const sidebar = await app.context.getSidebar();

app.on("sidebar:callStateChanged", (call) => {
    console.log("Call state changed. New call object:", call);
});