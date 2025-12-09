import {
	BrowserRouter as Router,
	Routes,
	Route,
	useNavigate,
	Outlet,
} from "react-router-dom";
import { lazy, Suspense } from "react";
import SemesterCourses from "./pages/SemesterCourses";
import AdminAddDepartment from "./pages/Admin/AdminAddDepartment";
import AdminManageCourse from "./pages/Admin/AdminMangeCourses";
import AddPrerequisiteForm from "./pages/Admin/AddPrerequisiteForm";
import AdminManagePrerequisites from "./pages/Admin/AdminManagePrerequisite";
import AdminLearningStrategy from "./pages/Admin/AdminLearningStrategy";
import Login from "./pages/Login";
import ChooseYear from "./components/ChooseYear";
import ChooseSemester from "./components/ChooseSemester";
import CourseRecommender from "./pages/CourseRecommender";
import DepartmentRecommendationInput from "./components/DepartmentRecommendationInput";
import ProtectedRoute from "./components/ProtectedRoute";
import Unautherized from "./components/Unautherized";
import UserProfile from "./components/UserProfile";
import AdminManageDepartments from "./pages/Admin/AdminManageDepartments";
// import ChooseSemester from "./components/ChooseSemester";
// import { Header } from "@radix-ui/react-accordion";
// import SuggestStrategyForm from "./pages/SuggestStrategyForm";
// import PerformanceDashboard from "";
// import AdminAddCourse from "./pages/Admin/AdminAddCourse";

// Lazy load Header
const Header = lazy(() => import("./components/Header"));

//to be checkd
import AdminLayout from "./pages/Admin/AdminLayout"; // Import the new layout
const AdminOverviewPage = lazy(() => import("./pages/Admin/AdminOverview")); // For the stats page

// ... (Header and other lazy loaded components)
const AdminDashboardSidebar = lazy(() => import("./pages/Admin/AdminDashboardSidebar"));
// Lazy-loaded pages
const Home = lazy(() => import("./pages/Home"));
const Signup = lazy(() => import("./pages/Signup"));
const UserDashboard = lazy(() => import("./pages/UserDashbard"));
const CourseRecommendationInput = lazy(() => import("./components/DepartmentRecommendationInput"));
const GradeInputForm = lazy(() => import("./pages/GradeInputForm"));
const PrerequisiteWarningPage = lazy(() => import("./pages/PrerequisiteWarningPage"));
const DepartmentRecommendation = lazy(() => import("./pages/DepartmentRecommendation"));
const CareerAndAcademicInfoPage = lazy(() => import("./pages/CareerAndAcademicInfoPage"));
const StudyResourcePage = lazy(() => import("./pages/StudyResourcePage"));
const AdminDashboard = lazy(() => import("./pages/Admin/AdminDashboard"));
const AdminUserManagement = lazy(() => import("./pages/Admin/AdminUserManagement"));
const AdminDatasetUpload = lazy(() => import("./pages/Admin/AdminDatasetUpload"));
const AdminAddCourse = lazy(() => import("./pages/Admin/AdminAddCourse"));
const PerformanceDashboard=lazy(()=>import("./components/PerformanceDashboard"))
const SuggestStrategyForm = lazy(() => import("./pages/SuggestStrategyForm"));
function App() {
  return (
    <Router>
      <>
        <Suspense fallback={<div className="text-center text-sm p-2">Loading header...</div>}>
          <Header />
        </Suspense>

        <Suspense fallback={<div className="flex justify-center items-center h-screen text-lg">Loading page...</div>}>
          <Routes>
            {/* ... (your existing non-admin routes) ... */}
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<ProtectedRoute role={["user","Admin"]}><UserDashboard /></ProtectedRoute>} />
            <Route path="/departmentrecommendation" element={<ProtectedRoute role={["user","Admin"]}><DepartmentRecommendationInput /></ProtectedRoute>} />
            {/* <Route path="/departmentrecommendation" element={<ProtectedRoute role={["user","Admin"]}><DepartmentRecommendation /></ProtectedRoute>} /> */} {/* Duplicate Path? */}
            <Route path="/inputgrade" element={<ChooseYear />} />
            <Route path="/inputgrade/year/:id" element={<ProtectedRoute role={["user","Admin"]}><ChooseSemester /></ProtectedRoute>} />
            <Route path="/inputgrade/year/:year/:semester" element={<ProtectedRoute role={["user","Admin"]}><GradeInputForm /></ProtectedRoute>} />
            <Route path="/prerequisitewarning" element={<ProtectedRoute role={["user","Admin"]}><PrerequisiteWarningPage /></ProtectedRoute>} />
            <Route path="/academicinfo" element={<CareerAndAcademicInfoPage/>}/>
            <Route path="/suggestedtresource" element={<ProtectedRoute role={["user","Admin"]}><StudyResourcePage /></ProtectedRoute>} />
            <Route path="/suggestresource" element={<ProtectedRoute role={["user","Admin"]}><StudyResourcePage /></ProtectedRoute>} /> {/* Duplicate Path? */}
            <Route path="/checkperformance" element={<ProtectedRoute role={["user","Admin"]}><PerformanceDashboard /></ProtectedRoute>} />
            <Route path="/semestercourses" element={<ProtectedRoute role={["user","Admin"]}><SemesterCourses /></ProtectedRoute>} />
            <Route path="/suggeststrategy" element={<ProtectedRoute role={["user","Admin"]}><SuggestStrategyForm /></ProtectedRoute>} />
            <Route path="/courserecommendation" element={<ProtectedRoute role={["user","Admin"]}><CourseRecommender /></ProtectedRoute>} />
            <Route path="/unautherized" element={<Unautherized/>} />
            <Route path="/profile" element={<ProtectedRoute role={["user", "Admin"]}><UserProfile/></ProtectedRoute>} /> {/* Added ProtectedRoute here for consistency */}


            {/* Admin Routes with Layout */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute role={["Admin"]}>
                  <AdminLayout />
                 </ProtectedRoute>
              }
            >
              {/* Default admin page (index route for /admin) */}
              <Route index element={<AdminOverviewPage />} /> 
              
              <Route path="user" element={<AdminUserManagement />} />
              <Route path="datasetupload" element={<AdminDatasetUpload />} /> {/* Consider if this needs protection */}
              <Route path="addcourse" element={<AdminAddCourse />} />
              <Route path="adddepartment" element={<AdminAddDepartment />} />
              <Route path="managedepartment" element={<AdminManageDepartments />} />
              <Route path="addprerequisite" element={<AddPrerequisiteForm />} />
              <Route path="manageprerequisite" element={<AdminManagePrerequisites />} />
              <Route path="managestrategy" element={<AdminLearningStrategy />} />
              <Route path="managecourse" element={<AdminManageCourse />} />
              {/* Add other admin sub-routes here */}
            </Route>
            
            {/* Fallback for unknown routes (optional) */}
            {/* <Route path="*" element={<NotFoundPage />} /> */}

          </Routes>
        </Suspense>
      </>
    </Router>
  );
}

export default App;
