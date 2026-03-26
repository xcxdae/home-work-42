import DataFetcher from "./components/DataFetcher";
import "./index.css";

function App() {
  return (
    <div className="app">
      <h1>Домашнє завдання 1</h1>
      <DataFetcher url="https://jsonplaceholder.typicode.com/users/1" />
    </div>
  );
}

export default App;
