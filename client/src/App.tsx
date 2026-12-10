import { lazy, Suspense, useState } from "react";
import Hero from "./components/Hero";
import ContextProvider from "./context/GlobalContext";
import ScrollProgress from "./components/ScrollProgress";
import MsgSentToast from "./components/MsgSentToast";
import Loader from "./components/Loader";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useAdminContext } from "./admin/context/AdminContext";
import { ToastContainer } from "react-toastify";
import Seo from "./components/Seo";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME } from "./utils/seo";

const Login = lazy(() => import("./admin/components/Login"));
const DashBoard = lazy(() => import("./admin/components/DashBoard"));

const AdminFallback = () => (
  <div
    role="status"
    aria-live="polite"
    className="flex min-h-screen items-center justify-center bg-[#001012] text-sm text-gray-400"
  >
    Loading…
  </div>
);

const App = () => {
  const { userData, isloggedin } = useAdminContext();
  const [isLoading, setisLoading] = useState(true);
  const location = useLocation();
  if (isLoading && !location.pathname.startsWith("/auth/secret")) {
    return <Loader isLoading={isLoading} setisLoading={setisLoading} />;
  }
  return (
    <div className="w-full min-h-screen overflow-hidden bg-[#001012] text-white">
      <ToastContainer theme="colored" closeOnClick={true} draggable />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Seo
                title={DEFAULT_TITLE}
                description={DEFAULT_DESCRIPTION}
                path="/"
              />
              <ContextProvider>
                <Hero />
                <MsgSentToast />
                <ScrollProgress />
              </ContextProvider>
            </>
          }
        />

        <Route
          path="/auth/secret/admin-login"
          element={
            <>
              <Seo
                title={`Admin Login — ${SITE_NAME}`}
                path="/auth/secret/admin-login"
                noindex
              />
              <ContextProvider>
                <Suspense fallback={<AdminFallback />}>
                  <Login />
                </Suspense>
              </ContextProvider>
            </>
          }
        />

        <Route
          path="/auth/secret/admin/dashboard"
          element={
            userData && isloggedin ? (
              <>
                <Seo
                  title={`Admin Dashboard — ${SITE_NAME}`}
                  path="/auth/secret/admin/dashboard"
                  noindex
                />
                <Suspense fallback={<AdminFallback />}>
                  <DashBoard />
                </Suspense>
              </>
            ) : (
              <Navigate to="/auth/secret/admin-login" />
            )
          }
        />
      </Routes>
    </div>
  );
};

export default App;
