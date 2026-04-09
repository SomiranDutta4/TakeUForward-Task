import { CalendarProvider } from "./context/CalendarContext";
import Home from "./components/home";
import "./App.css";

function App() {
  return (
    <CalendarProvider>
      <Home />
    </CalendarProvider>
  );
}

export default App;