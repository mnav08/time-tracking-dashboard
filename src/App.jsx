import { useState } from "react";
import Sidebar from "./components/Sidebar";
import RadioList from "./components/RadioList";
import CardsGrid from "./components/CardsGrid";
import data from "../data.json";
import "./App.css";

function App() {
  const [timeframe, setTimeframe] = useState("daily");

  return (
    <main className="dashboard-layout p-4 min-h-screen flex flex-col gap-6">
      <div className="dashboard-profile">
        <Sidebar />
        <RadioList timeframe={timeframe} onChange={setTimeframe} />
      </div>
      <CardsGrid items={data} timeframeState={timeframe} />
    </main>
  );
}

export default App;
