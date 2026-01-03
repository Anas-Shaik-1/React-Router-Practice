import React from "react";

const Home = () => {
    return (
        <main className="w-full max-w-5xl mx-auto px-4 lg:px-6 mt-8">
            <section className="text-center py-24 bg-linear-to-r from-red-100 to-red-200 rounded-lg shadow-sm">
                <h1 className="text-5xl font-bold text-red-600 mb-4">
                    Welcome to WebApp
                </h1>
                <p className="text-gray-700 text-lg md:text-xl mb-6">
                    Your modern React app with clean Tailwind UI.
                </p>
                <button className="bg-red-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-red-600 transition">
                    Get Started
                </button>
            </section>
        </main>
    );
};

export default Home;
