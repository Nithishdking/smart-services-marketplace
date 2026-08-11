import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProviderDashboard() {

    const [dashboard, setDashboard] = useState({});

    const navigate = useNavigate();

    useEffect(() => {

        getDashboard();

    }, []);

    const getDashboard = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Provider/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDashboard(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Failed to load dashboard");

        }

    };

    return (

        <div
            className="container py-4"
            style={{
                backgroundColor: "#f8f9fa",
                minHeight: "100vh"
            }}
        >

            {/* HEADER */}

            <div className="mb-4">

                <h2 className="fw-bold">
                    Provider Dashboard
                </h2>

                <p className="text-muted">
                    Manage your services and bookings
                </p>

            </div>

            {/* STATS */}

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Total Services</h6>
                            <h2 className="text-primary">
                                {dashboard.totalServices || 0}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Pending Bookings</h6>
                            <h2 className="text-warning">
                                {dashboard.pendingBookings || 0}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Completed Services</h6>
                            <h2 className="text-success">
                                {dashboard.completedBookings || 0}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Cancelled Bookings</h6>
                            <h2 className="text-danger">
                                {dashboard.cancelledBookings || 0}
                            </h2>
                        </div>
                    </div>
                </div>

            </div>

            <div className="row">

                    <div className="col-md-3 mb-3">
                        <div className="card shadow-sm border-0">
                            <div className="card-body text-center">
                                <h6>Total Earnings</h6>
                                <h2 className="text-success">
                                    ₹{dashboard.totalEarnings || 0}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3 mb-3">
                        <div className="card shadow-sm border-0">
                            <div className="card-body text-center">
                                <h6>Today's Earnings</h6>
                                <h2 className="text-info">
                                    ₹{dashboard.todayEarnings || 0}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3 mb-3">
                        <div className="card shadow-sm border-0">
                            <div className="card-body text-center">
                                <h6>This Month</h6>
                                <h2 className="text-primary">
                                    ₹{dashboard.monthlyEarnings || 0}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3 mb-3">
                        <div className="card shadow-sm border-0">
                            <div className="card-body text-center">
                                <h6>Average Rating</h6>
                                <h2 className="text-warning">
                                    ⭐ {dashboard.averageRating?.toFixed(1) || "0.0"}
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>


            {/* QUICK ACTIONS */}

            <div className="card shadow-sm border-0 mt-4">

                <div className="card-body">

                    <h4 className="mb-4">
                        Quick Actions
                    </h4>

                    <div className="row g-3">

                        <div className="col-md-4">
                            <button
                                className="btn btn-primary w-100"
                                onClick={() => navigate("/add-service")}
                            >
                                ➕ Add Service
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn btn-success w-100"
                                onClick={() => navigate("/my-services")}
                            >
                                🛠 My Services
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn btn-warning w-100"
                                onClick={() => navigate("/booking-requests")}
                            >
                                📋 Booking Requests
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn btn-info w-100 text-white"
                                onClick={() => navigate("/booking-history")}
                            >
                                📖 Booking History
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn w-100"
                                style={{
                                    backgroundColor: "#6f42c1",
                                    color: "white"
                                }}
                                onClick={() => navigate("/user-review")}
                            >
                                ⭐ Reviews
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn w-100"
                                style={{
                                    backgroundColor: "#fd7e14",
                                    color: "white"
                                }}
                                onClick={() => navigate("/earnings")}
                            >
                                💰 Earnings
                            </button>
                        </div>
                    </div>

                </div>

            </div>

        </div>

    );
}

export default ProviderDashboard;