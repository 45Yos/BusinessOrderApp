import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import OrderList from "./components/OrderList";
import NewOrder from "./components/NewOrder";
import EditOrder from "./components/EditOrder";
import { NotificationProvider } from "./NotificationContext"; // <-- הוספה

function App() {
  return (
    <NotificationProvider> {/* <-- עוטפים את כל האפליקציה */}
      <Router>
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1 p-6 bg-gray-100">
            <Routes>
              <Route path="/" element={<OrderList />} />
              <Route path="/new" element={<NewOrder />} />
              <Route path="/edit/:id" element={<EditOrder />} />
            </Routes>
          </div>
        </div>
      </Router>
    </NotificationProvider>
  );
}

export default App;
