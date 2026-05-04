import React, { useEffect, useState } from "react";
import axios from "axios";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(
                    "https://jsonplaceholder.typicode.com/users"
                );
                setUsers(response.data);
            } catch (err) {
                setError("Failed to fetch data");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    // Loading UI
    if (loading) return <h2>Loading...</h2>;

    // Error UI
    if (error) return <h2>{error}</h2>;

    return (
        <div style={{ padding: "20px" }}>
            <h1>User List</h1>

            {users.map((user) => (
                <div
                    key={user.id}
                    style={{
                        border: "1px solid #ddd",
                        marginBottom: "10px",
                        padding: "15px",
                        borderRadius: "8px",
                    }}
                >
                    <h3>{user.name}</h3>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>City:</strong> {user.address.city}</p>
                </div>
            ))}
        </div>
    );
};

export default Users;