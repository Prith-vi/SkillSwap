
import { Routes, Route } from "react-router-dom";
import { Construction } from "lucide-react";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/common/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";

function ComingSoon({ title }) {
  return (
    <div className="flex min-h-[65vh] flex-col
                    items-center justify-center text-center">

      <div className="rounded-2xl bg-indigo-50 p-5 text-primary">
        <Construction size={36} />
      </div>

      <h1 className="mt-5 text-3xl font-bold">
        {title}
      </h1>

      <p className="mt-3 text-muted">
        This feature will be available in an upcoming phase.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>

      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route
            path="/explore"
            element={<ComingSoon title="Explore Skills" />}
          />

          <Route
            path="/profile"
            element={<ComingSoon title="My Profile" />}
          />

          <Route
            path="/requests"
            element={<ComingSoon title="Exchange Requests" />}
          />

          <Route
            path="/sessions"
            element={<ComingSoon title="Learning Sessions" />}
          />

        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}
