/* eslint-disable react-refresh/only-export-components */
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";


const Homepage = lazy(() => import("./pages/Homepage/Homepage"));
const Signup = lazy(()=>import("./pages/Signup/Signup"));
const Login = lazy(()=>import("./pages/Login/login-form"));
const Profile = lazy(()=>import("./pages/Profile/Profile"));
const ProtectedRoute = lazy(()=>import("./components/ProtectedRoute/ProtectedRoute"));

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: (
                    <ProtectedRoute>
                        <Homepage />
                    </ProtectedRoute>

                ),

            },

            {
                path: "signup",
                element: <Signup />,
            },

            {
                path: "login",
                element: <Login />,
            },

            {
                path: "profile",
                element: (
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>

                    ),
            },
            {
                path: "profile/:id",
                element: (
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                ),
            },

        ],
    },
]);