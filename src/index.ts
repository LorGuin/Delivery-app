import { initRouter } from "./router";
import "./scss/app.scss";

// Auto-initialize the router when the DOM is fully loaded
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initRouter(); // Inicializa el router una vez que el DOM esté listo
  });
})();
