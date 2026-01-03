import React from "react";

const Contact = () => {
    return (
        <main className="w-full max-w-5xl mx-auto px-4 lg:px-6 mt-8">
            <section className="py-20 bg-white rounded-lg shadow-sm">
                <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">
                    Contact Us
                </h1>
                <form className="max-w-2xl mx-auto space-y-4">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                    <textarea
                        placeholder="Your Message"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-red-500"
                    ></textarea>
                    <button
                        type="submit"
                        className="bg-red-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-red-600 transition"
                    >
                        Send Message
                    </button>
                </form>
            </section>
        </main>
    );
};

export default Contact;
