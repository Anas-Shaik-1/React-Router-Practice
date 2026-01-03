import { useEffect, useState } from "react";

const useFetch = (userId) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userId) return;
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then((res) => {
                return res.json();
            })
            .then((data) => {
                setData(data);
            })
            .catch((err) => {
                setError(err);
            });
    }, [userId]);
    return { data, error };
};

export { useFetch };

// try{
//     const res = await fetch(
//         `https://jsonplaceholder.typicode.com/users/${userId}`
//     );
//     return res.json;

// }catch(err){
//     setError(err)
// }
