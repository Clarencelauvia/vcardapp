import { BrowserRouter,Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/authContext';
import { ProtectedRoute } from '../components/ProtectedRoutes';


import Register from "./pages/Register";
import Login from "./pages/login";
import ResetPassword from "./pages/resetpass";
import ForgotPassword from "./pages/forgotpass";
import UserDashboard from "./pages/userdashboard";

function App  () {
  return(
    <BrowserRouter>
<Routes>
  <Route path="/" element={<Login/>}/>
  <Route path="/register" element={<Register/>}/>
  <Route path="/resetpass"  element={<ResetPassword/>}/>
    <Route path="/forgotpassword"  element={<ForgotPassword/>}/>
    <Route path="/Userdashboard"  element={<UserDashboard/>}/>
</Routes>
</BrowserRouter>
  );
}


export default App;