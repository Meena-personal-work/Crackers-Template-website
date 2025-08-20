import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import Sidebar from "./components/sidebar/sidebar.jsx";
import CrackersPage from "./pages/CrackersPage/CrackersPage.jsx";
import CustomersPage from "./pages/CustomerPage/CustomersPage.jsx";
export default function App() {
  const [activePage, setActivePage] = useState("crackers");

  return (
    <div className="layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
  
      <div className="main-content">
        {activePage === "crackers" && <CrackersPage />}
        {activePage === "customers" && <CustomersPage />}
      </div>

      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
    </div>
  );
}
