import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://127.0.0.1:8000/api/users/", {
          headers: { Authorization: `Token ${token}` }
        });
        setUsers(res.data);
      } catch (error) {
        alert(error.response?.data?.error || "Failed to load users");
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Registered Users</h2>
      <ul className="space-y-2">
        {users.map((u) => (
          <li key={u.id} className="border p-2 rounded">
            {u.username} ({u.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminUsers;
