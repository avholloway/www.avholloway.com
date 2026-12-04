function handlePageReload() {
    location.reload();
}

function log(type, data) {
    var ul = document.getElementById("console");
    var li = document.createElement("li");
    var payload = document.createTextNode(`${type}: ${JSON.stringify(data)}`);
    li.appendChild(payload)
    ul.prepend(li);
}

const app = new window.webex.Application();
await app.onReady();

log("App ready. Instance", app);

app.listen()
    .then(() => {
        app.on("sidebar:callStateChanged", (call) => {
        log("Call state changed. New call object:", call);
        })
    });