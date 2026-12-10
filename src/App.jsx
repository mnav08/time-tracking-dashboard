import { useState } from "react";
import Sidebar from "./components/Sidebar";
import RadioList from "./components/RadioList";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 bg-app-navy-950 min-h-screen">
      <Sidebar />
      <RadioList />
    </div>
  );
}

export default App;
