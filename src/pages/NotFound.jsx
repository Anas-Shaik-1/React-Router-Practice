import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="text-center py-5">
            <h1>404</h1>
            <p>Page not found</p>
            <Link
                className="inline-block my-2 py-2 px-5 bg-red-500 hover:bg-red-600 rounded"
                to="/"
            >
                Go back Home
            </Link>
        </div>
    );
};

export default NotFound;
