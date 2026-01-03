const Footer = () => {
    const navLinks = [
        { title: "resources", links: ["home", "about"] },
        { title: "follow us", links: ["github", "discord"] },
        { title: "legal", links: ["privacy", "terms & conditions"] },
    ];
    return (
        <footer className="w-full mt-3">
            {/* container */}
            <div className="max-w-5xl border-t mx-auto py-10 px-4 ">
                {/* Main Layout */}
                <div className="flex justify-between">
                    {/* Left:Logo */}
                    <div className="text-xl font-bold tracking-tight">
                        WebApp
                    </div>
                    {/* Right:Nav columns */}
                    <div className="grid grid-cols-3 gap-12">
                        {navLinks.map((navLink) => (
                            <div key={navLink.title}>
                                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide">
                                    {navLink.title}
                                </h2>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    {navLink.links.map((link) => (
                                        <li
                                            className="hover:text-gray-900 cursor-pointer"
                                            key={link}
                                        >
                                            {link[0].toUpperCase() +
                                                link.slice(1)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
