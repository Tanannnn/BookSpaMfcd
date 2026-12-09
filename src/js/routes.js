
function renderPage(title, description) {
    return `
        <section class="section">
            <div class="container">
                <div class="box">
                    <h1 class="title is-4">${title}</h1>
                    <p>${description}</p>
                </div>
            </div>
        </section>
    `;
}

export const routes = {
    "/overview": () => renderPage(
        "Overview",
        "Welcome to the overview page."
    ),

    "/search": () => renderPage(
        "Search",
        "Welcome to the search page."
    ),

    "/calculation": () => renderPage(
        "Food Calculator",
        "Welcome to the food calculator page."
    ),

    "/books": () => renderPage(
        "Books",
        "Welcome to the books page."
    ),

    "/contact": () => renderPage(
        "Contact us",
        "Welcome to the contact page."
    )
};
