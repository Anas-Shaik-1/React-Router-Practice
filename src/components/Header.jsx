import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header className="w-full  bg-transparent pt-3">
            <div className="max-w-5xl mx-auto px-4 lg:px-6 shadow-sm">
                <div className="flex items-center justify-between h-16">
                    <div className="text-2xl font-bold tracking-tight">
                        WebApp
                    </div>

                    <nav className="hidden md:flex space-x-8">
                        {["home", "about", "contact"].map((item) => (
                            <NavLink
                                key={item}
                                to={item == "home" ? "" : item}
                                className={({ isActive }) =>
                                    `text-sm  transition-colors  ${
                                        isActive
                                            ? "text-red-600 font-bold"
                                            : "text-gray-600 hover:text-gray-900 font-medium "
                                    }`
                                }
                            >
                                {item.charAt(0).toUpperCase() + item.slice(1)}
                            </NavLink>
                        ))}
                    </nav>

                    {/* RIGHT: Actions */}
                    <div className="flex items-center space-x-4">
                        <button className="text-sm font-medium text-gray-600 hover:text-gray-900">
                            Login
                        </button>
                        <button className="rounded-md bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 transition">
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
