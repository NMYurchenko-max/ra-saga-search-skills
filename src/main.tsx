import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App";
import store from "./store";

/**
 * Точка входа приложения.
 * Создает корневой React элемент с Provider для Redux store.
 * Рендерит компонент App в DOM элемент с id "root".
 */
createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
      <App />
    </Provider>
);
