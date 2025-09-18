import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CareerAptitudeTest from "./components/carreraptitude";
import CollegeSearchApp from "./components/collegeSearch";
import ExamNotifications from "./components/exaxmNotification";
import Header from "./components/Header";
import OpenLearning from "./components/openlearning";
import UserDashboard from "./components/textsection";
import BackGround from "./components/BackGround";

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<BackGround />} />

        <Route path="/Carrer" element={<CareerAptitudeTest />} />
        <Route path="/College" element={<CollegeSearchApp />} />
        <Route path="/Notification" element={<ExamNotifications />} />

        <Route path="/Learning" element={<OpenLearning />} />
        <Route path="/UserDasDashboardhboard" element={<UserDashboard />} />
      </Routes>
    </Router>
  );
}
