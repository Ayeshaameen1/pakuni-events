import { Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import AllEvents from './pages/AllEvents.jsx';
import EventDetails from './pages/EventDetails.jsx';
import EventCalendar from './pages/EventCalendar.jsx';
import SavedEvents from './pages/SavedEvents.jsx';
import EventHistory from './pages/EventHistory.jsx';
import BuyTickets from './pages/BuyTickets.jsx';
import PaymentProceed from './pages/PaymentProceed.jsx';
import AboutUs from './pages/AboutUs.jsx';
import ContactUs from './pages/ContactUs.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import MyProfile from './pages/MyProfile.jsx';
import SignIn from './pages/SignIn.jsx';
import SignUp from './pages/SignUp.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import Universities from './pages/Universities.jsx';
import AdminUsers from './pages/AdminUsers.jsx';
import ManageEvents from './pages/ManageEvents.jsx';
import { EditEvent, NewEvent } from './pages/EventForm.jsx';
import Attendees from './pages/Attendees.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Messages from './pages/Messages.jsx';
import NotFound from './pages/NotFound.jsx';
import RequireAuth from './auth/RequireAuth.jsx';

export const routes = [
  { path: '/', title: "Home — PakUni Events", element: <Home /> },
  { path: '/events', title: "All Events — PakUni Events", element: <AllEvents /> },
  { path: '/events/details', title: "All Events — PakUni Events", element: <Navigate to="/events" replace /> },
  { path: '/events/:id', title: "Event Details — PakUni Events", element: <EventDetails /> },
  { path: '/universities', title: "Universities — PakUni Events", element: <Universities /> },
  { path: '/calendar', title: "Event Calendar — PakUni Events", element: <EventCalendar /> },
  { path: '/saved', title: "Saved Events — PakUni Events", element: <RequireAuth><SavedEvents /></RequireAuth> },
  { path: '/history', title: "My Registrations — PakUni Events", element: <RequireAuth><EventHistory /></RequireAuth> },
  { path: '/buy-tickets', title: "Buy Tickets — PakUni Events", element: <BuyTickets /> },
  { path: '/payment', title: "Payment Proceed — PakUni Events", element: <PaymentProceed /> },
  { path: '/about', title: "About Us — PakUni Events", element: <AboutUs /> },
  { path: '/contact', title: "Contact Us — PakUni Events", element: <ContactUs /> },
  { path: '/privacy', title: "Privacy Policy — PakUni Events", element: <PrivacyPolicy /> },
  { path: '/login', title: "Login — PakUni Events", element: <Login /> },
  { path: '/register', title: "Register — PakUni Events", element: <Register /> },
  { path: '/profile', title: "My Profile — PakUni Events", element: <RequireAuth><MyProfile /></RequireAuth> },
  { path: '/manage-events', title: "Manage Events — PakUni Events", element: <RequireAuth roles={['organizer', 'admin']}><ManageEvents /></RequireAuth> },
  { path: '/manage-events/new', title: "Add Event — PakUni Events", element: <RequireAuth roles={['organizer', 'admin']}><NewEvent /></RequireAuth> },
  { path: '/manage-events/:id', title: "Edit Event — PakUni Events", element: <RequireAuth roles={['organizer', 'admin']}><EditEvent /></RequireAuth> },
  { path: '/manage-events/:id/attendees', title: "Attendees — PakUni Events", element: <RequireAuth roles={['organizer', 'admin']}><Attendees /></RequireAuth> },
  { path: '/dashboard', title: "Dashboard — PakUni Events", element: <RequireAuth><Dashboard /></RequireAuth> },
  { path: '/messages', title: "My Messages — PakUni Events", element: <RequireAuth><Messages key="mine" /></RequireAuth> },
  { path: '/admin/messages', title: "All Messages — PakUni Events", element: <RequireAuth roles={['admin']}><Messages key="all" all /></RequireAuth> },
  { path: '/admin/users', title: "Users — PakUni Events", element: <RequireAuth roles={['admin']}><AdminUsers /></RequireAuth> },
  { path: '/sign-in', title: "Sign In — PakUni Events", element: <SignIn /> },
  { path: '/sign-up', title: "Sign Up — PakUni Events", element: <SignUp /> },
  { path: '/verify-email', title: "Verify Email — PakUni Events", element: <VerifyEmail /> },
  { path: '/forgot-password', title: "Forgot & Reset Password — PakUni Events", element: <ForgotPassword /> },
  { path: '/error', title: "Error — PakUni Events", element: <ErrorPage /> },
  { path: '*', title: "404 Not Found — PakUni Events", element: <NotFound /> },
];
