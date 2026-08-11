import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
const [userName, setUserName] = useState("");
const [bookings, setBookings] = useState([]);

const navigate = useNavigate();

useEffect(() => {
const token = localStorage.getItem("token");


if (!token) {
  navigate("/");
  return;
}

// 🔥 Decode JWT
const payload = JSON.parse(atob(token.split(".")[1]));

const name =
    payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];

  const role =
    payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

  setUserName(name);

  console.log("ROLE:", role);

  if (role === "User") {
    getBookings();
  } else if (role === "Provider") {
    getProviderBookings();
  }
setUserName(name);

getBookings();


}, [navigate]);

const getProviderBookings = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5247/api/Booking/provider-bookings",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setBookings(res.data || []);
  } catch (error) {
    console.log(error);
  }
};

const getBookings = async () => {
try {
const token = localStorage.getItem("token");

  const res = await axios.get(
    "http://localhost:5247/api/Booking/my-bookings",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  setBookings(res.data || []);
} catch (error) {
  console.log(error);
}


};

// 🔥 Stats
const total = bookings.length;
const pending = bookings.filter((b) => b.status === "Pending").length;
const approved = bookings.filter((b) => b.status === "Approved").length;
const rejected = bookings.filter((b) => b.status === "Rejected").length;

return ( 
<div className="container mt-4">

  {/* 🔥 Welcome */}
  <h2>Welcome, {userName}</h2>

  {/* 🔥 Stats Cards */}
  <div className="row mt-4">

    <div className="col-md-3">
      <div className="card text-center shadow p-3">
        <h6>Total</h6>
        <h3>{total}</h3>
      </div>
    </div>

    <div className="col-md-3">
      <div className="card text-center shadow p-3">
        <h6>Pending</h6>
        <h3 className="text-warning">{pending}</h3>
      </div>
    </div>

    <div className="col-md-3">
      <div className="card text-center shadow p-3">
        <h6>Approved</h6>
        <h3 className="text-success">{approved}</h3>
      </div>
    </div>

    <div className="col-md-3">
      <div className="card text-center shadow p-3">
        <h6>Rejected</h6>
        <h3 className="text-danger">{rejected}</h3>
      </div>
    </div>

  </div>

  {/* 🔥 Quick Actions */}
  <div className="mt-4">
    <h4>Quick Actions</h4>

    <button
      className="btn btn-primary me-2"
      onClick={() => navigate("/services")}
    >
      Book Service
    </button>

    <button
      className="btn btn-secondary"
      onClick={() => navigate("/bookings")}
    >
      My Bookings
    </button>
  </div>

  {/* 🔥 Recent Bookings */}
  <div className="mt-5">
    <h4>Recent Bookings</h4>

    {bookings.length === 0 ? (
      <p>No bookings yet</p>
    ) : (
      bookings.slice(0, 3).map((b) => (
        <div key={b.id} className="card p-3 mb-2 shadow">
          <b>{b.serviceName}</b>
          <p>Status: {b.status}</p>
        </div>
      ))
    )}
  </div>

</div>


);
}

export default Home;
