const target = document.querySelector("h1");

const params = new URLSearchParams(window.location.search);

if (params.has("ani")) {
    target.innerHTML = params.get("ani");
}
