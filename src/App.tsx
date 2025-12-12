import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

// Lazy load pages
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const HRDModule = lazy(() => import("@/pages/modules/HRDModule"));
const AccountingModule = lazy(() => import("@/pages/modules/AccountingModule"));
const InventoryModule = lazy(() => import("@/pages/modules/InventoryModule"));
const CustomerServiceModule = lazy(() => import("@/pages/modules/CustomerServiceModule"));
const ProjectModule = lazy(() => import("@/pages/modules/ProjectModule"));

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#0D7377]/30 border-t-[#0D7377] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 font-body">Memuat...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LoginPage />} />
          
          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          
          {/* HRD Module */}
          <Route
            path="/hrd/*"
            element={
              <ProtectedRoute requiredModule="hrd">
                <HRDModule />
              </ProtectedRoute>
            }
          />
          
          {/* Accounting Module */}
          <Route
            path="/accounting/*"
            element={
              <ProtectedRoute requiredModule="accounting">
                <AccountingModule />
              </ProtectedRoute>
            }
          />
          
          {/* Inventory Module */}
          <Route
            path="/inventory/*"
            element={
              <ProtectedRoute requiredModule="inventory">
                <InventoryModule />
              </ProtectedRoute>
            }
          />
          
          {/* Customer Service Module */}
          <Route
            path="/customer/*"
            element={
              <ProtectedRoute requiredModule="customer">
                <CustomerServiceModule />
              </ProtectedRoute>
            }
          />
          
          {/* Project Module */}
          <Route
            path="/projects/*"
            element={
              <ProtectedRoute requiredModule="project">
                <ProjectModule />
              </ProtectedRoute>
            }
          />
          
          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;
