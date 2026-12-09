import { t } from "./i18n/i18n.js";

function renderPage(id) {
  return `
    <section class="section">
      <div class="container">
        <div class="box" style="border-radius: 12px;">
          <h1 class="title is-4">${t(id + ".title")}</h1>
          <p>${t(id + ".welcome")}</p>
        </div>
      </div>
    </section>
  `;
}

export const routes = {
  "/overview": () => renderPage("overview"),
  "/search": () => renderPage("search"),
  "/calculation": () => renderPage("calculation"),
  "/books": () => renderPage("books"),
  "/contact": () => renderPage("contact"),
};
