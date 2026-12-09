
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./landing/pages/LandingPage";
import AuthPage from "./features/auth/pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";

import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Add future protected pages here */}

          </Route>

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
