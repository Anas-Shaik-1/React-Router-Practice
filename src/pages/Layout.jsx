import React from "react";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

const Layout = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200">
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Layout;
