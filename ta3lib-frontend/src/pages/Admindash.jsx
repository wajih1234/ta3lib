import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styless/admindash.css";

const Admindash = () => {
  const [users, setUsers] = useState([]);
  const [appoint, setAppoint] = useState([]);
  const [view, setView] = useState("users"); 


  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");

  navigate("/login"); 
};

  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchData = async () => {
      try {
       const [usersRes, appRes] = await Promise.all([
  fetch("https://ta3lib.onrender.com/api/allpoin/getusers", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  fetch("https://ta3lib.onrender.com/api/allpoin/getallapoi", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),
]);

        const usersData = await usersRes.json();
        const appData = await appRes.json();

        setUsers(usersData);
        setAppoint(appData);
      } catch (error) {
        console.error("Error fetching admin data:", error);
      }
    };

    fetchData();
  }, []);

 const handleDelete = async (userId) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `https://ta3lib.onrender.com/api/allpoin/deleteuser/${userId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!res.ok) throw new Error("Delete failed");

    setUsers((prev) => prev.filter((user) => user._id !== userId));

  } catch (error) {
    console.error("Delete error:", error);
  }
};
  return (
    <div>
      {/* LEFT MENU */}
      <div className="leftnavbar">
        <button onClick={() => setView("users")} className="usersbut">
          Users
        </button>

        <button onClick={() => setView("appoint")} className="appointbut">
          Appointments
        </button>

        <button className="logout1"  onClick={handleLogout}>Logout</button>
      </div>

      {/* CONTENT */}
      <div className="content">

        {/* USERS TABLE */}
        {view === "users" && (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button onClick={()=>handleDelete(user._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* APPOINTMENTS TABLE */}
        {view === "appoint" && (
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {appoint.map((app) => (
                <tr key={app._id}>
                  <td>{app.user}</td>
                  <td>{app.date}</td>
                  <td>{app.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
};

export default Admindash;