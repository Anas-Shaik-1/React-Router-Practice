import React from "react";

const Home = () => {
    return (
        <main className="w-full max-w-5xl mx-auto px-4 lg:px-6 mt-8">
            {/* Hero Section */}
            <section className="text-center py-20 bg-gray-50 rounded-lg shadow-sm">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    Welcome to WebApp
                </h1>
                <p className="text-gray-600 text-lg md:text-xl mb-6">
                    Your simple, clean, and modern React web application
                </p>
                <button className="bg-red-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-red-600 transition">
                    Get Started
                </button>
            </section>

            {/* Features Section */}
            <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-white rounded-lg shadow hover:shadow-md transition">
                    <h2 className="text-xl font-bold mb-2">Feature One</h2>
                    <p className="text-gray-600 text-sm">
                        Describe your feature here. Keep it simple and clear.
                    </p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow hover:shadow-md transition">
                    <h2 className="text-xl font-bold mb-2">Feature Two</h2>
                    <p className="text-gray-600 text-sm">
                        Describe your feature here. Keep it simple and clear.
                    </p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow hover:shadow-md transition">
                    <h2 className="text-xl font-bold mb-2">Feature Three</h2>
                    <p className="text-gray-600 text-sm">
                        Describe your feature here. Keep it simple and clear.
                    </p>
                </div>
            </section>

            {/* About Section */}
            <section className="mt-16 py-16 text-center bg-gray-50 rounded-lg shadow-sm">
                <h2 className="text-3xl font-bold mb-4">About WebApp</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    This is a demo React app with a clean Tailwind CSS UI. You
                    can expand it with your own content, features, or pages.
                </p>
            </section>
        </main>
    );
};
