import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import ToyDetails from "../Pages/ToyDetails";
import PrivateRoute from "../Context/PrivateRoute";
import Profile from "../Pages/Profile";
import ErrorPage from "../Pages/ErrorPage";
import Blog from "../Pages/Blog";
import ResetPass from "../Pages/ResetPass";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
            },
        ]
    },
    {
        path: '/auth',
        element: <AuthLayout />,
        children: [
            {
                path: '/auth/login',
                element: <Login />
            },
            {
                path: '/auth/register',
                element: <Register />
            },
            {
                path: '/auth/reset-password',
                element:<ResetPass />
            }
        ]
    },
    {
        path: '/details/:id',
        element: <PrivateRoute>
            <ToyDetails />
        </PrivateRoute>,
        loader: () => fetch('/toys.json')
    },
    {
        path: '/profile',
        element: <PrivateRoute>
            <Profile />
        </PrivateRoute>
    },
    {
        path: '/blog',
        element: <PrivateRoute>
            <Blog />
        </PrivateRoute>
    }
])
