import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
    BarElement,  ArcElement, Tooltip, Legend } from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
        CategoryScale,
        LinearScale,
        PointElement,
        LineElement,
        BarElement,
        ArcElement,
        Tooltip,
        Legend
    );

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {

        getDashboard();

    }, []);

    const getDashboard = async () => {

        try {

            setLoading(true);

            setError("");

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Admin/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("Dashboard API:", response.data);

            setDashboard(response.data);

        }
        catch (error) {

            console.error("Dashboard Error:", error);

            setError(
                error.response?.data ||
                "Unable to load dashboard."
            );

        }
        finally {

            setLoading(false);

        }
    };
    const revenueChartData = {

        labels: dashboard?.monthlyRevenue?.map(
            item => item.month
        ) || [],

        datasets: [
            {
                label: "Platform Revenue",

                data: dashboard?.monthlyRevenue?.map(
                    item => item.revenue
                ) || [],

                borderColor: "#0d6efd",

                backgroundColor: "rgba(13, 110, 253, 0.15)",

                pointBackgroundColor: "#0d6efd",

                pointBorderColor: "#ffffff",

                pointBorderWidth: 2,

                pointRadius: 5,

                pointHoverRadius: 7,

                borderWidth: 3,

                tension: 0.4,

                fill: true
            }
        ]

    };
    const revenueChartOptions = {

        responsive: true,

        maintainAspectRatio: false,

        interaction: {
            intersect: false,
            mode: "index"
        },

        plugins: {

            legend: {
                display: true,
                position: "top"
            },

            tooltip: {

                callbacks: {

                    label: function(context) {

                        return ` Revenue: ₹${context.raw.toLocaleString()}`;

                    }

                }

            }

        },

        scales: {

            y: {

                beginAtZero: true,

                grid: {
                    color: "#e9ecef"
                },

                ticks: {

                    callback: function(value) {

                        return "₹" + value;

                    }

                }

            },

            x: {

                grid: {
                    display: false
                }

            }

        }

    };
    const bookingStatusData = {

        labels: dashboard?.bookingStatus?.map(
            item => item.status
        ) || [],

        datasets: [
            {
                label: "Bookings",

                data: dashboard?.bookingStatus?.map(
                    item => item.count
                ) || [],

                backgroundColor: [
                    "#198754", // Completed
                    "#ffc107", // Approved
                    "#0dcaf0", // Waiting
                    "#dc3545", // Rejected
                    "#6f42c1", // Cancelled
                    "#fd7e14"  // Other
                ],

                borderColor: "#ffffff",

                borderWidth: 3,

                hoverOffset: 8
            }
        ]

    };
    const bookingStatusOptions = {

        responsive: true,

        maintainAspectRatio: false,

        cutout: "60%",

        plugins: {

            legend: {

                position: "bottom",

                labels: {

                    padding: 15,

                    usePointStyle: true,

                    pointStyle: "circle"

                }

            },

            tooltip: {

                callbacks: {

                    label: function(context) {

                        const total =
                            context.dataset.data.reduce(
                                (sum, value) => sum + value,
                                0
                            );

                        const value = context.raw;

                        const percentage =
                            total === 0
                                ? 0
                                : ((value / total) * 100).toFixed(1);

                        return ` ${context.label}: ${value} (${percentage}%)`;

                    }

                }

            }

        }

    };
    const monthlyBookingsData = {

        labels: dashboard?.monthlyBookings?.map(
            item => item.month
        ) || [],

        datasets: [
            {
                label: "Bookings",

                data: dashboard?.monthlyBookings?.map(
                    item => item.bookings
                ) || [],

                backgroundColor: "#0dcaf0",

                borderColor: "#0aa2c0",

                borderWidth: 1,

                borderRadius: 6,

                hoverBackgroundColor: "#0aa2c0"
            }
        ]

    };
    const monthlyBookingsOptions = {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                display: true,
                position: "top"
            },

            tooltip: {

                callbacks: {

                    label: function(context) {

                        return ` Bookings: ${context.raw}`;

                    }

                }

            }

        },

        scales: {

            y: {

                beginAtZero: true,

                ticks: {
                    precision: 0
                }

            },

            x: {

                grid: {
                    display: false
                }

            }

        }

    };
    const topServices = dashboard?.topServices || [];

    const userGrowthData = {

        labels: dashboard?.userGrowth?.map(
            item => item.month
        ) || [],

        datasets: [
            {
                label: "New Users",

                data: dashboard?.userGrowth?.map(
                    item => item.users
                ) || [],

                borderColor: "#6f42c1",

                backgroundColor: "rgba(111, 66, 193, 0.15)",

                pointBackgroundColor: "#6f42c1",

                pointBorderColor: "#ffffff",

                pointBorderWidth: 2,

                pointRadius: 5,

                borderWidth: 3,

                tension: 0.4,

                fill: true
            }
        ]

    };
    const userGrowthOptions = {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                display: true,
                position: "top"
            },

            tooltip: {

                callbacks: {

                    label: function(context) {

                        return ` New Users: ${context.raw}`;

                    }

                }

            }

        },

        scales: {

            y: {

                beginAtZero: true,

                ticks: {
                    precision: 0
                }

            },

            x: {

                grid: {
                    display: false
                }

            }

        }

    };

    const topProviders = dashboard?.topProviders || [];

    if (loading) {

        return (

            <div className="container mt-5">

                <div className="text-center">

                    <div
                        className="spinner-border text-primary"
                        role="status"
                    />

                    <h5 className="mt-3">

                        Loading Dashboard...

                    </h5>

                </div>

            </div>

        );

    }
    if (error) {

        return (

            <div className="container mt-5">

                <div className="alert alert-danger">

                    <h5>
                        Dashboard Error
                    </h5>

                    <p className="mb-0">
                        {error}
                    </p>

                    <button
                        className="btn btn-primary mt-3"
                        onClick={getDashboard}
                    >
                        Retry
                    </button>

                </div>

            </div>

        );

    }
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
                    👑 Admin Dashboard
                </h2>

                <p className="text-muted">
                    Manage the Smart Services Platform
                </p>

            </div>

            {/* ROW 1 */}

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Total Users</h6>
                            <h2 className="text-primary">
                                {dashboard.totalUsers || 0}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Total Providers</h6>
                            <h2 className="text-success">
                                {dashboard.totalProviders || 0}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Total Services</h6>
                            <h2 className="text-warning">
                                {dashboard.totalServices || 0}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Total Bookings</h6>
                            <h2 className="text-info">
                                {dashboard.totalBookings || 0}
                            </h2>
                        </div>
                    </div>
                </div>

            </div>

            {/* ROW 2 */}

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Completed Bookings</h6>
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

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Total Reviews</h6>
                            <h2 className="text-secondary">
                                {dashboard.totalReviews || 0}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center">
                            <h6>Platform Revenue</h6>
                            <h2 className="text-dark">
                                ₹{dashboard.platformRevenue || 0}
                            </h2>
                        </div>
                    </div>
                </div>

            </div>

          {/* REVENUE + BOOKING STATUS */}

            <div className="row g-4 mb-4">

                {/* Revenue Chart */}

                <div className="col-lg-8">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <h5 className="fw-bold">
                                Revenue Overview
                            </h5>

                            <p className="text-muted">
                                Platform revenue from completed bookings
                            </p>

                            <div style={{ height: "350px" }}>

                                <Line
                                    data={revenueChartData}
                                    options={revenueChartOptions}
                                />

                            </div>

                        </div>

                    </div>

                </div>


                {/* Booking Status */}

                <div className="col-lg-4">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <h5 className="fw-bold">
                                Booking Overview
                            </h5>

                            <p className="text-muted">
                                Booking status distribution
                            </p>

                            <div style={{ height: "350px" }}>

                                <Doughnut
                                    data={bookingStatusData}
                                    options={bookingStatusOptions}
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* MONTHLY BOOKINGS + TOP SERVICES */}

            <div className="row g-4 mb-4">

                {/* MONTHLY BOOKINGS */}

                <div className="col-lg-7">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <h5 className="fw-bold mb-1">
                                Monthly Bookings
                            </h5>

                            <p className="text-muted mb-3">
                                Booking volume by month
                            </p>

                            <div style={{ height: "350px" }}>

                                <Bar
                                    data={monthlyBookingsData}
                                    options={monthlyBookingsOptions}
                                />

                            </div>

                        </div>

                    </div>

                </div>


                {/* TOP SERVICES */}

                <div className="col-lg-5">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <h5 className="fw-bold mb-1">
                                🏆 Top Services
                            </h5>

                            <p className="text-muted mb-4">
                                Highest revenue generating services
                            </p>

                            {topServices.length === 0 ? (

                                <div className="text-center text-muted py-5">

                                    No service data available.

                                </div>

                            ) : (

                                topServices.map((service, index) => (

                                    <div
                                        key={service.serviceId}
                                        className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom"
                                    >

                                        <div className="d-flex align-items-center">

                                            <div
                                                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                                                style={{
                                                    width: "38px",
                                                    height: "38px"
                                                }}
                                            >

                                                {index + 1}

                                            </div>

                                            <div>

                                                <div className="fw-bold">

                                                    {service.serviceName}

                                                </div>

                                                <small className="text-muted">

                                                    {service.bookings} bookings

                                                </small>

                                            </div>

                                        </div>

                                        <div className="text-end">

                                            <div className="fw-bold text-success">

                                                ₹{service.revenue?.toLocaleString()}

                                            </div>

                                            <small className="text-muted">

                                                Revenue

                                            </small>

                                        </div>

                                    </div>

                                ))

                            )}

                        </div>

                    </div>

                </div>

            </div>

            {/* TOP PROVIDERS + USER GROWTH */}

            <div className="row g-4 mb-4">

                {/* TOP PROVIDERS */}

                <div className="col-lg-5">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <h5 className="fw-bold mb-1">
                                🏆 Top Providers
                            </h5>

                            <p className="text-muted mb-4">
                                Highest earning providers
                            </p>

                            {topProviders.length === 0 ? (

                                <div className="text-center text-muted py-5">

                                    No provider data available.

                                </div>

                            ) : (

                                topProviders.map((provider, index) => (

                                    <div
                                        key={provider.providerId}
                                        className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom"
                                    >

                                        <div className="d-flex align-items-center">

                                            <div
                                                className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center me-3"
                                                style={{
                                                    width: "38px",
                                                    height: "38px"
                                                }}
                                            >

                                                {index + 1}

                                            </div>

                                            <div>

                                                <div className="fw-bold">

                                                    {provider.providerName}

                                                </div>

                                                <small className="text-muted">

                                                    {provider.bookings} bookings

                                                </small>

                                            </div>

                                        </div>

                                        <div className="text-end">

                                            <div className="fw-bold text-success">

                                                ₹{provider.earnings?.toLocaleString()}

                                            </div>

                                            <small className="text-muted">

                                                Earnings

                                            </small>

                                        </div>

                                    </div>

                                ))

                            )}

                        </div>

                    </div>

                </div>


                {/* USER GROWTH */}

                <div className="col-lg-7">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <h5 className="fw-bold mb-1">

                                User Growth

                            </h5>

                            <p className="text-muted mb-3">

                                New user registrations by month

                            </p>

                            <div style={{ height: "350px" }}>

                                <Line
                                    data={userGrowthData}
                                    options={userGrowthOptions}
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* RECENT ACTIVITY */}

            <div className="row g-4 mb-4">

                {/* RECENT BOOKINGS */}

                <div className="col-lg-8">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center mb-3">

                                <div>

                                    <h5 className="fw-bold mb-1">
                                        📅 Recent Bookings
                                    </h5>

                                    <p className="text-muted mb-0">
                                        Latest booking activity
                                    </p>

                                </div>

                                <button
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={() => navigate("/manage-bookings")}
                                >
                                    View All
                                </button>

                            </div>

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-light">

                                        <tr>

                                            <th>Customer</th>

                                            <th>Service</th>

                                            <th>Provider</th>

                                            <th>Date</th>

                                            <th>Amount</th>

                                            <th>Status</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {dashboard?.recentBookings?.length === 0 ? (

                                            <tr>

                                                <td
                                                    colSpan="6"
                                                    className="text-center text-muted py-4"
                                                >
                                                    No recent bookings
                                                </td>

                                            </tr>

                                        ) : (

                                            dashboard?.recentBookings?.map(
                                                (booking) => (

                                                    <tr key={booking.bookingId}>

                                                        <td className="fw-semibold">

                                                            {booking.customerName}

                                                        </td>

                                                        <td>

                                                            {booking.serviceName}

                                                        </td>

                                                        <td>

                                                            {booking.providerName}

                                                        </td>

                                                        <td>

                                                            {booking.bookingDate
                                                                ? new Date(
                                                                    booking.bookingDate
                                                                ).toLocaleDateString()
                                                                : "-"
                                                            }

                                                        </td>

                                                        <td className="fw-semibold">

                                                            ₹{booking.amount?.toLocaleString()}

                                                        </td>

                                                        <td>

                                                            <span
                                                                className={`badge ${
                                                                    booking.status === "Completed"
                                                                        ? "bg-success"
                                                                        : booking.status === "Cancelled"
                                                                        ? "bg-danger"
                                                                        : booking.status === "Approved"
                                                                        ? "bg-primary"
                                                                        : "bg-warning text-dark"
                                                                }`}
                                                            >

                                                                {booking.status}

                                                            </span>

                                                        </td>

                                                    </tr>

                                                )
                                            )

                                        )}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                </div>

                {/* RECENT REVIEWS */}

                <div className="col-lg-4">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center mb-3">

                                <div>

                                    <h5 className="fw-bold mb-1">
                                        ⭐ Recent Reviews
                                    </h5>

                                    <p className="text-muted mb-0">
                                        Latest customer feedback
                                    </p>

                                </div>

                                <button
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={() => navigate("/manage-reviews")}
                                >
                                    View All
                                </button>

                            </div>

                            {dashboard?.recentReviews?.length === 0 ? (

                                <div className="text-center text-muted py-5">

                                    No recent reviews

                                </div>

                            ) : (

                                dashboard?.recentReviews?.map(
                                    (review) => (

                                        <div
                                            key={review.reviewId}
                                            className="border-bottom pb-3 mb-3"
                                        >

                                            <div className="d-flex justify-content-between">

                                                <strong>
                                                    {review.customerName}
                                                </strong>

                                                <small className="text-muted">

                                                    {review.reviewDate
                                                        ? new Date(
                                                            review.reviewDate
                                                        ).toLocaleDateString()
                                                        : "-"
                                                    }

                                                </small>

                                            </div>

                                            <div className="text-warning my-1">

                                                {"★".repeat(review.rating)}

                                                <span className="text-muted">

                                                    {"★".repeat(
                                                        5 - review.rating
                                                    )}

                                                </span>

                                            </div>

                                            <div className="small fw-semibold">

                                                {review.serviceName}

                                            </div>

                                            <p className="text-muted small mb-0">

                                                {review.comment}

                                            </p>

                                        </div>

                                    )
                                )

                            )}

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
                                onClick={() => navigate("/admin/users")}
                            >
                                👤 Manage Users
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn btn-success w-100"
                                onClick={() => navigate("/admin/providers")}
                            >
                                🛠 Manage Providers
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn btn-warning w-100"
                                onClick={() => navigate("/admin/services")}
                            >
                                🛍 Manage Services
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn btn-info w-100 text-white"
                                onClick={() => navigate("/admin/bookings")}
                            >
                                📅 Manage Bookings
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn w-100"
                                style={{
                                    backgroundColor: "#6f42c1",
                                    color: "white"
                                }}
                                onClick={() => navigate("/admin/reviews")}
                            >
                                ⭐ Manage Reviews
                            </button>
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn w-100"
                                style={{
                                    backgroundColor: "#fd7e14",
                                    color: "white"
                                }}
                                onClick={() => navigate("/admin/payments")}
                            >
                                💰 Payment Reports
                            </button>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;