import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";


import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";

import UserProfiles from "./pages/UserProfiles";

// UI Elements
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";

// Charts
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";

// Other Pages
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";

// Layout
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";

// Dashboard
import Home from "./pages/Dashboard/Home";

// Leave Section
import Leave from "./Leave-Component/Leave";
import User from "./usercomponent/User";
import Companydetail from "./Companydetail";
import Holiday from "./Holidaylists/Holiday";

// Detail Page
import Userdetail from "./usercomponent/Userdetail";
import Tracker from "./Traceker/Tracker";

// Timer
import { TimerProvider } from "./Traceker/Timecontext";
import Timesheet from "./usercomponent/Timesheet";
import LeaveServer from "./usercomponent/LeaveServer";
import Useradmin from "./Admin/Useradmin";
import Bankdetail from "./Admin/Bankdetail";

// 🔐 PROTECTED ROUTE
import ProtectedRoute from "../src/Route/ProtectedRoute";
import Usertimesheet from "./usercomponent/AdminTimesheet";
import Leaveadmin from "./usercomponent/Leaveadmin";

export default function App() {
  return (
    <TimerProvider>
      <Router>
        {/* <Toaster position="top-right" /> */}
        <ScrollToTop />

        <Routes>
          {/* 🔓 AUTH ROUTES */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* 🔒 PROTECTED AREA */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route index path="/" element={<Home />} />

              <Route path="/profile" element={<UserProfiles />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/blank" element={<Blank />} />
              <Route path="/tracker" element={<Tracker />} />

              <Route path="/form-elements" element={<FormElements />} />
              <Route path="/basic-tables" element={<BasicTables />} />

              <Route path="/alerts" element={<Alerts />} />
              <Route path="/avatars" element={<Avatars />} />
              <Route path="/badge" element={<Badges />} />
              <Route path="/buttons" element={<Buttons />} />
              <Route path="/images" element={<Images />} />
              <Route path="/videos" element={<Videos />} />

              <Route path="/line-chart" element={<LineChart />} />
              <Route path="/bar-chart" element={<BarChart />} />

              <Route path="/leave" element={<Leave />} />
              <Route path="/user" element={<User />} />

              <Route path="/user/detail/:srno" element={<Userdetail />} />
              <Route path="/timesheet/:id" element={<Timesheet />} />
              <Route path="/usertimesheet/:id" element={<Usertimesheet/>} />
              <Route path="/leaveadmin/:id" element={<Leaveadmin/>} />



              <Route path="/leaveserver/:id" element={<LeaveServer />} />

              <Route path="/admin-detail" element={<Outlet />}>
                <Route path="personal" element={<Useradmin />} />
                <Route path="bank" element={<Bankdetail />} />
                <Route path="company" element={<Companydetail />} />
              </Route>

              <Route path="/companydetail" element={<Companydetail />} />
              <Route path="/holiday" element={<Holiday />} />
            </Route>
          </Route>

          {/* ❌ NOT FOUND */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </TimerProvider>
  );
}
