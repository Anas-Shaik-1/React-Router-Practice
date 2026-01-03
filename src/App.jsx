import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Layout from "./pages/Layout";
import NotFound from "./pages/NotFound";
import User from "./pages/User";
import { userLoader } from "./loaders/userLoader";

const App = () => {
    const router = createBrowserRouter([
        {
            path: "",
            element: <Layout />,
            children: [
                { index: true, element: <Home /> },
                { path: "about", element: <About /> },
                { path: "contact", element: <Contact /> },
                {
                    path: "user/:userId",
                    loader: userLoader,
                    element: <User />,
                    // errorElement: <ErrorPage />,
                },

                // 404 not found
                { path: "*", element: <NotFound /> },
            ],
        },
    ]);
    return <RouterProvider router={router} />;
};

export default App;
