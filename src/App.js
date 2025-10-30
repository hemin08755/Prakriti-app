import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import UserProfile from "./components/UserProfile";
import PrakritiQuiz from "./components/PrakritiQuiz";
import DietChart from "./components/DietChart";
import DailySchedule from "./components/DailySchedule";
import FollowUps from "./components/FollowUps";
import AdminPanel from "./components/AdminPanel";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Dashboard parent route */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<UserProfile />} />
          <Route path="quiz" element={<PrakritiQuiz />} />
          <Route path="diet" element={<DietChart />} />
          <Route path="schedule" element={<DailySchedule />} />
          <Route path="followups" element={<FollowUps />} />
          <Route path="admin" element={<AdminPanel />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
