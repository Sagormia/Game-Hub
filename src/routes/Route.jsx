import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../pages/home/Home";
import Login from "../pages/login/Login";
import Register from "../pages/register/Register";
import Profile from "../pages/profile/Profile";
import Games from "../pages/games/Games";
import GameDetails from "../pages/gameDetails/GameDetails";
import PrivateRoute from "./PrivateRoute";
import NotFound from "../pages/notFound/NotFound";
import NewLayout from "../layout/NewLayout";
import ForgetPassword from "../pages/forgetPass/ForgetPass";
import UpdateProfile from "../pages/profile/UpdateProfile";
import About from "../pages/about/About";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/games',
                Component: Games
            },
            {
                path: '/game/:id',
                element: <PrivateRoute><GameDetails></GameDetails></PrivateRoute>,
            },
            {
                path: '/profile',
                element: <PrivateRoute><Profile></Profile></PrivateRoute>,
            },
            {
                path: '/update-profile',
                element: <PrivateRoute><UpdateProfile></UpdateProfile></PrivateRoute>,
            },
            {
                path: '/login',
                Component: Login
            },
            {
                path: '/register',
                Component: Register
            },
            {
                path: '/forget-password',
                Component: ForgetPassword
            },
            {
                path: '/about',
                Component: About
            }
        ]
    },
    {
        path: '*',
        Component: NotFound
    }
])