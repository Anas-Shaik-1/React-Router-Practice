import React from "react";
import { useLoaderData } from "react-router-dom";

const User = () => {
    const data = useLoaderData();

    return (
        <div className=" py-5 ">
            {/* Card Outer Card */}
            <div className="bg-white/80 p-2 m-auto w-130 rounded-3xl border border-gray-200 shadow-md relative">
                {/* Card Inner Card */}
                <div className="bg-white/70 p-6 w-full border border-gray-100 rounded-2xl shadow-sm translate-y-4">
                    {/* Image Portion */}
                    <div className="border-2 border-red-300 shadow-md rounded-full h-25 w-25 mx-auto ">
                        {/* Image */}
                        <img
                            src={data.image}
                            // src="https://imgs.search.brave.com/Js_PmxNvQHnnDaaAjwRXPf49si01swt1sz-MCacnTCE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMtY3NlLmNhbnZh/LmNvbS9ibG9iLzIz/MzI5ODQvMTYwMHct/RVc0Y2dnWGtnYmMu/anBn"
                            alt=""
                            className="bg-center bg-cover rounded-full opacity-95"
                        />
                    </div>
                    {/* The User Details part */}
                    <div className="w-full  px-6 py-3  rounded">
                        {/* Names */}
                        <div className="text-center">
                            <h1 className="font-bold  text-3xl font-serif my-0 ">
                                {`${data.firstName} ${data.lastName}`}
                            </h1>
                            <h2 className="text-xs my-0">@{data.username}</h2>
                            <div className="py-2  text-left">
                                <p className="text-sm">
                                    <span className="font-bold">Gender: </span>
                                    {data.gender}
                                </p>
                                <p className="text-sm ">
                                    <span className="font-bold">Email: </span>
                                    {data.email}
                                </p>
                                <p className="text-sm ">
                                    <span className="font-bold">Phone: </span>
                                    {data.phone}
                                </p>
                                <p className="text-sm ">
                                    <span className="font-bold">
                                        Birth Date:{" "}
                                    </span>
                                    {data.birthDate}
                                </p>
                            </div>
                        </div>
                        {/* Fame */}
                        <div className="pt-4 flex justify-around">
                            {Object.entries(data.fame).map(([key, value]) => (
                                <div key={key}>
                                    <h3 className="text-center font-bold leading-4">
                                        {value}
                                    </h3>
                                    <p className="text-center text-sm my-0 ">
                                        {key[0].toUpperCase() + key.slice(1)}
                                    </p>
                                </div>
                            ))}
                        </div>
                        {/* Error Message */}
                        <p className="text-center text-red-700 font-bold py-2 ">
                            {data?.error}
                        </p>
                        {/* Buttons */}
                        <div className="flex justify-around px-4 py-4">
                            <button className="px-3 py-1.5 text-white bg-red-500 hover:bg-red-600 rounded w-26 text-sm transition">
                                Follow
                            </button>
                            <button className="px-3 py-1.5  border border-red-600 rounded w-26 text-sm text-red-600 font-semibold hover:text-red-900">
                                View Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default User;
