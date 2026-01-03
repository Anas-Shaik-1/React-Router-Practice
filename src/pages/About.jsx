// import React from "react";

// const About = () => {
//     return (
//         <main className="w-full max-w-5xl mx-auto px-4 lg:px-6 mt-8">
//             <section className="py-20 bg-gray-100 rounded-lg shadow-sm">
//                 <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">
//                     About Us
//                 </h1>
//                 <p className="text-gray-700 text-lg max-w-3xl mx-auto text-center mb-4">
//                     WebApp is a simple React application built with Tailwind
//                     CSS. It’s designed to be clean, responsive, and easy to
//                     customize.
//                 </p>
//                 <p className="text-gray-600 text-center max-w-2xl mx-auto">
//                     You can add more details about your project, your mission,
//                     or team here.
//                 </p>
//             </section>
//         </main>
//     );
// };

// export default About;

import React from "react";

const About = () => {
    return (
        <main className="w-full max-w-5xl mx-auto px-4 lg:px-6 mt-12">
            <section className="py-16 bg-white/60 backdrop-blur-md rounded-xl shadow-md text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-6">
                    About WebApp
                </h1>
                <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-4">
                    WebApp is a simple React application built with Tailwind
                    CSS. It’s designed to be clean, responsive, and easy to
                    extend.
                </p>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    You can use it as a starter template for any React project
                    and add your own components, pages, or features.
                </p>
            </section>
        </main>
    );
};

export default About;
