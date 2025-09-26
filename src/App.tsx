import Skills from "./components/Skills";
import "./index.css";
import "./App.css";

/**
 * Корневой компонент приложения App.
 * Рендерит основной контейнер с компонентом Skills для поиска навыков.
 *
 * @component
 * @returns {React.ReactElement} React элемент корневого компонента App
 */
export default function App() {
  return (
    <div className="App">
      <Skills />
    </div>
  );
}
