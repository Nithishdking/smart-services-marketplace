import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function Navbar() {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifications, setShowNotifications] = useState(false);

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const [mobileOpen, setMobileOpen] = useState(false);

    const role = localStorage.getItem("role");

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/");

    };

    const getUnreadCount = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(
                    "http://localhost:5247/api/Notification/unread-count",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setUnreadCount(
                response.data
            );

        }
        catch(error) {

            console.log(error);

        }
    };

    const markAllAsRead = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(
                "http://localhost:5247/api/Notification/mark-all-read",
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            getNotifications();
            getUnreadCount();

        }
        catch(error) {

            console.log(error);

        }

    };

    const markAsRead = async (id) => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Notification/${id}/read`,
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            getNotifications();
            getUnreadCount();

        }
        catch(error) {

            console.log(error);

        }
    };

    useEffect(() => {
    getNotifications();
    getUnreadCount();
}, []);

    const getNotifications = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(
                    "http://localhost:5247/api/Notification",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setNotifications(
                response.data
            );

        }
        catch(error) {

            console.log(error);

        }
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

            {/* NAVBAR HEADER */}

            <div className="container-fluid">

                <Link
                    className="navbar-brand"
                    to={
                        role === "Admin"
                            ? "/admin-dashboard"
                            : role === "Provider"
                            ? "/provider-dashboard"
                            : "/home"
                    }
                >
                    Smart Services
                </Link>

                {/* MOBILE MENU BUTTON */}

                <button
                    className="navbar-toggler d-lg-none"
                    type="button"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* NAVIGATION + RIGHT SIDE */}

                <div
                    className={`collapse navbar-collapse ${
                        mobileOpen ? "show" : ""
                    }`}
                >
                <div className="navbar-nav me-auto">

                    {/* USER NAVIGATION */}

                    {role === "User" && (
                        <>
                            <Link className="nav-link" to="/home">
                                Home
                            </Link>

                            <Link className="nav-link" to="/services">
                                Book Services
                            </Link>

                            <Link className="nav-link" to="/my-bookings">
                                My Bookings
                            </Link>

                            <Link className="nav-link" to="/payments">
                                Payments
                            </Link>
                        </>
                    )}

                    {/* PROVIDER NAVIGATION */}

                    {role === "Provider" && (
                        <>
                            <Link
                                className="nav-link"
                                to="/provider-dashboard"
                            >
                                Dashboard
                            </Link>

                            <Link
                                className="nav-link"
                                to="/add-service"
                            >
                                Add Service
                            </Link>

                            <Link
                                className="nav-link"
                                to="/my-services"
                            >
                                My Services
                            </Link>

                            <Link
                                className="nav-link"
                                to="/booking-requests"
                            >
                                Booking Requests
                            </Link>

                            <Link
                                className="nav-link"
                                to="/booking-history"
                            >
                                Booking History
                            </Link>

                            <Link
                                className="nav-link"
                                to="/user-review"
                            >
                                Reviews
                            </Link>

                            <Link
                                className="nav-link"
                                to="/earnings"
                            >
                                Earnings
                            </Link>
                        </>
                    )}

                    {/* Admin Dashboard */}
                    {role === "Admin" && (
                        <>
                            <Link
                                className="nav-link"
                                to="/admin-dashboard"
                            >
                                Dashboard
                            </Link>

                            <Link
                                className="nav-link"
                                to="/manage-users"
                            >
                                Users
                            </Link>

                            <Link
                                className="nav-link"
                                to="/manage-providers"
                            >
                                Providers
                            </Link>

                            <Link
                                className="nav-link"
                                to="/manage-services"
                            >
                                Services
                            </Link>

                            <Link
                                className="nav-link"
                                to="/manage-bookings"
                            >
                                Bookings
                            </Link>

                            <Link
                                className="nav-link"
                                to="/manage-reviews"
                            >
                                Reviews
                            </Link>

                            <div className="nav-item dropdown">

                                <a
                                    className="nav-link dropdown-toggle"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Reports
                                </a>

                                <ul className="dropdown-menu">

                                    <li>
                                        <Link
                                            className="dropdown-item"
                                            to="/booking-report"
                                        >
                                            Booking Report
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            className="dropdown-item"
                                            to="/revenue-report"
                                        >
                                            Revenue Report
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            className="dropdown-item"
                                            to="/provider-report"
                                        >
                                            Provider Earnings
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            className="dropdown-item"
                                            to="/user-report"
                                        >
                                            User Report
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            className="dropdown-item"
                                            to="/service-report"
                                        >
                                            Service Report
                                        </Link>
                                    </li>

                                </ul>

                            </div>
                        </>
                    )}

                </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="ms-auto d-flex align-items-center gap-3">

                {/* NOTIFICATION */}

                <div className="position-relative">

                    <button
                        className="btn btn-light position-relative"
                        onClick={() =>
                            setShowNotifications(
                                !showNotifications
                            )
                        }
                    >
                        🔔

                        {
                            unreadCount > 0 && (

                                <span
                                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                >
                                    {unreadCount}
                                </span>

                            )
                        }

                    </button>

                    {
                        showNotifications && (

                            <div
                                className="card shadow position-absolute"
                                style={{
                                    width: "350px",
                                    right: 0,
                                    top: "50px",
                                    zIndex: 9999
                                }}
                            >

                                <div className="card-header d-flex justify-content-between">

                                    <strong>
                                        Notifications
                                    </strong>

                                    <button
                                        className="btn btn-sm btn-outline-primary"
                                        onClick={markAllAsRead}
                                    >
                                        Mark All Read
                                    </button>

                                </div>

                                <div
                                    style={{
                                        maxHeight: "400px",
                                        overflowY: "auto"
                                    }}
                                >

                                    {
                                        notifications.length === 0 ? (

                                            <div className="p-3 text-center">

                                                No Notifications

                                            </div>

                                        ) : (

                                            notifications.map(
                                                notification => (

                                                    <div
                                                        key={notification.id}
                                                        className={
                                                            notification.isRead
                                                                ? "p-3 border-bottom"
                                                                : "p-3 border-bottom bg-light"
                                                        }
                                                        style={{
                                                            cursor: "pointer"
                                                        }}
                                                        onClick={() =>
                                                            markAsRead(
                                                                notification.id
                                                            )
                                                        }
                                                    >

                                                        <div className="fw-bold">
                                                            {
                                                                notification.title
                                                            }
                                                        </div>

                                                        <small>
                                                            {
                                                                notification.message
                                                            }
                                                        </small>

                                                        <br />

                                                        {
                                                            notification.serviceName && (

                                                                <small className="text-primary">

                                                                    Service:
                                                                    {" "}
                                                                    {
                                                                        notification.serviceName
                                                                    }

                                                                </small>

                                                            )
                                                        }

                                                        <br />

                                                        <small className="text-muted">

                                                            {
                                                                new Date(
                                                                    notification.createdAt
                                                                )
                                                                    .toLocaleString()
                                                            }

                                                        </small>

                                                    </div>

                                                )
                                            )

                                        )
                                    }

                                </div>

                            </div>

                        )
                    }

                </div>

                {/* PROFILE */}

                <div className="position-relative">

                    <button
                        className="btn btn-light"
                        onClick={() => setOpen(!open)}
                    >
                        👤 Profile
                    </button>

                    {open && (

                        <div
                            style={{
                                position: "absolute",
                                right: 0,
                                top: "50px",
                                width: "230px",
                                background: "#fff",
                                borderRadius: "12px",
                                boxShadow:
                                    "0 10px 25px rgba(0,0,0,0.15)",
                                overflow: "hidden",
                                zIndex: 1000
                            }}
                        >

                            <div
                                className="dropdown-item-custom"
                                onClick={() =>
                                    navigate("/profile")
                                }
                            >
                                👤 Profile
                            </div>

                            <div
                                className="dropdown-item-custom"
                                onClick={() =>
                                    navigate("/change-password")
                                }
                            >
                                🔒 Change Password
                            </div>

                            <div
                                className="dropdown-item-custom"
                                onClick={() =>
                                    navigate("/settings")
                                }
                            >
                                ⚙ Settings
                            </div>

                            <div
                                style={{
                                    borderTop:
                                        "1px solid #eee"
                                }}
                            />

                            <div
                                className="dropdown-item-custom text-danger"
                                onClick={logout}
                            >
                                🚪 Logout
                            </div>

                        </div>

                    )}

                </div>

            </div>
            </div>

        </nav>

    );
}

export default Navbar;