
export function initRouter(routes) {
    const app = document.getElementById("app");

    function render() {
        const path = window.location.hash.slice(1) || "/overview";
        const page = routes[path];

        app.innerHTML = page
            ? page()
            : "<h1>404 - Page not found</h1>";
    }

    window.addEventListener("hashchange", render);

    render();
}
