import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./components/pages/Home";
import Plots from "./components/pages/Plots";
import AddPlots from "./components/pages/AddPlots";
import ApplicationForm from "./components/pages/ApplicationForm";

function App() {
  return (
    <div className="flex">
      {/* Sidebar fix on the left */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 p-6">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/plots" element={<Plots />} />
          <Route path="/add-plots" element={<AddPlots />} />
          <Route path="/application-form" element={<ApplicationForm />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
