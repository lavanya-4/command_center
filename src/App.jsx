import Navbar from "./components/navbar/Navbar";
import Sidebar from "./components/sidebar/Sidebar";

import {
  Routes,
  Route,
} from "react-router-dom";

import {
  useSidebar,
} from "./context/SidebarContext";

import Overview from "./pages/Overview";
import Portfolios from "./pages/Portfolios";
import Documents from "./pages/Documents";
import Integrations from "./pages/Integrations";
/* Dashboard */

import PortfolioOverview from "./pages/dashboard/PortfolioOverview";
import CameraModule from "./pages/dashboard/CameraModule";

/* Modules */

import OccupierRE from "./pages/modules/OccupierRE";
import IngeniousBuild from "./pages/modules/IngeniousBuild";
import MedEquipment from "./pages/modules/MedEquipment";
import Tripwire from "./pages/modules/Tripwire";
import PurchaseOrders from "./pages/modules/PurchaseOrders";
import RedDept from "./pages/modules/RedDept";
import CameraDocs from "./pages/modules/CameraDocs";
import HspPartnerPortal from "./pages/modules/HspPartnerPortal";

/* Analytics */

import BudgetTracking from "./pages/analytics/BudgetTracking";
import ScheduleOverview from "./pages/analytics/ScheduleOverview";
import ExecutiveReports from "./pages/analytics/ExecutiveReports";
import HspReports from "./pages/analytics/HspReports";
import TeamReports from "./pages/analytics/TeamReports";
import StrategyReports from "./pages/analytics/StrategyReports";

function App() {

  const {
    sidebarOpen,
    setSidebarOpen,
  } = useSidebar();

  return (
    <>

      <Navbar />

      <div className="app-layout">

        <Sidebar />

        <main className="content-area">

          <Routes>

            <Route
              path="/"
              element={<Overview />}
            />

            <Route
              path="/portfolios"
              element={<Portfolios />}
            />

            <Route
              path="/documents"
              element={<Documents />}
            />

            <Route
              path="/integrations"
              element={<Integrations />}
            />
            (/* Dashboard */)
            <Route
              path="/portfolio-overview"
              element={<PortfolioOverview />}
            />

            <Route
              path="/camera-module"
              element={<CameraModule />}
            />

            (/* Modules */)
            <Route
              path="/occupier-re"
              element={<OccupierRE />}
            />

            <Route
              path="/ingenious-build"
              element={<IngeniousBuild />}
            />

            <Route
              path="/med-equipment"
              element={<MedEquipment />}
            />

            <Route
              path="/tripwire"
              element={<Tripwire />}
            />

            <Route
              path="/purchase-orders"
              element={<PurchaseOrders />}
            />

            <Route
              path="/red-dept"
              element={<RedDept />}
            />

            <Route
              path="/camera-docs"
              element={<CameraDocs />}
            />

            <Route
              path="/hsp-partner-portal"
              element={<HspPartnerPortal />}
            />

            (/* Analytics */)
            <Route
              path="/budget-tracking"
              element={<BudgetTracking />}
            />

            <Route
              path="/schedule-overview"
              element={<ScheduleOverview />}
            />

            <Route
              path="/executive-reports"
              element={<ExecutiveReports />}
            />

            <Route
              path="/hsp-reports"
              element={<HspReports />}
            />

            <Route
              path="/team-reports"
              element={<TeamReports />}
            />

            <Route
              path="/strategy-reports"
              element={<StrategyReports />}
            />

          </Routes>

        </main>

      </div>

      {sidebarOpen && (

        <div
          className="sidebar-overlay"
          onClick={() =>
            setSidebarOpen(false)
          }
        />

      )}

    </>
  );
}

export default App;