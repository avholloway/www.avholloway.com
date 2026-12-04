function log(what) {
    const dca = document.querySelector("#dynamic-content-area");
    const div = document.createElement("div");
    div.textContent = what;
    dca.prepend(div);
}

const app = new window.webex.Application();
await app.onReady();
await app.listen();
const crm_url = "https://www.avholloway.com/sidebar-apps/app1/crm.html";

const sidebar = await app.context.getSidebar();

app.on("sidebar:callStateChanged", (call) => {
    console.log("Call state changed. New call object:", call);
    if (call.state.toLowerCase() === "started" && call.remoteParticipants.length) {
        log(`!! NEW CALL !! ${call.remoteParticipants[0].callerID} - ${call.remoteParticipants[0].name}`);
        const crm = document.querySelector("#crm");
        crm.src = `${crm_url}?ani=${call.remoteParticipants[0].callerID}`;
        log(crm.src);
    }
});
