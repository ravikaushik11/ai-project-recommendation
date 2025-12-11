import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Landing from "@/pages/Landing"
import DashboardLayout from "@/layouts/DashboardLayout"
import ManagerDashboard from "@/pages/manager/ManagerDashboard"
import PostJob from "@/pages/manager/PostJob"
import EmployeeDashboard from "@/pages/employee/EmployeeDashboard"
import Profile from "@/pages/employee/Profile"

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Landing />} />

                {/* Manager Routes */}
                <Route path="/manager" element={<DashboardLayout role="manager" />}>
                    <Route index element={<ManagerDashboard />} />
                    <Route path="post" element={<PostJob />} />
                    <Route path="matches" element={<div className="p-4">Matches are shown on Dashboard for now.</div>} />
                </Route>

                {/* Employee Routes */}
                <Route path="/employee" element={<DashboardLayout role="employee" />}>
                    <Route index element={<EmployeeDashboard />} />
                    <Route path="jobs" element={<Navigate to="/employee" replace />} />
                    <Route path="profile" element={<Profile />} />
                </Route>

            </Routes>
        </Router>
    )
}
