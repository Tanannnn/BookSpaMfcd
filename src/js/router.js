export function initRouter(routes) {
    function renderRoute() {
        const hash = window.location.hash || "#/overview";
        const page = routes[hash];

        if (page) {
            page();
        } else {
            const notFound = routes["#/404"];

            if (notFound) {
                notFound();
            }
        }
    }

    window.addEventListener("hashchange", renderRoute);

    renderRoute();
}