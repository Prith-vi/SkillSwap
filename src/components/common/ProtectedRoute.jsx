
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth.js";
import Loader from "./Loader.jsx";
import Button from "./Button.jsx";

export default function ProtectedRoute() {
  const { isAuthenticated, loading, sessionError, checkAuth } = useAuth();

  const location = useLocation();

  if (loading) {
    return <Loader />;
  }

  if (sessionError) {
    return (
      <div className="min-h-screen flex flex-col
                      items-center justify-center gap-4 p-6">
        <h2 className="text-xl font-bold">
          Unable to verify your session
        </h2>

        <p role="alert" className="text-muted">
          {sessionError}
        </p>

        <Button onClick={checkAuth}>
          Try again
        </Button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}
