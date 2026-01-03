export const userLoader = async ({ params }) => {
    const { userId } = params;

    try {
        const res = await fetch(`https://dummyjson.com/users/${userId}`);
        if (!res.ok) {
            throw new Error("User Not Found");
        }
        const data = await res.json();
        return {
            ...data,
            fame: {
                posts: Math.floor(Math.random() * 200),
                followers: Math.floor(Math.random() * 1000),
                following: Math.floor(Math.random() * 500),
            },
        };
    } catch (error) {
        return {
            username: "unknown",
            firstName: "Unknown",
            lastName: "User",
            gender: "N/A",
            email: "N/A",
            phone: "N/A",
            birthDate: "N/A",
            image: "https://via.placeholder.com/150", // placeholder image
            fame: {
                posts: 0,
                followers: 0,
                following: 0,
            },
            error: error.message, // optional to show error message
        };
    }
};
