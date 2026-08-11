import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ServiceDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [service, setService] = useState(null);

    const [address, setAddress] = useState("");
    const [notes, setNotes] = useState("");
    const [appointmentDate, setAppointmentDate] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const [showAllReviews, setShowAllReviews] =
        useState(false);

    useEffect(() => {

        const fetchService = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response =
                    await axios.get(
                        `http://localhost:5247/api/Service/${id}`,
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }
                    );

                setService(response.data);

            }
            catch (error) {

                console.log(error);

                alert(
                    "Failed to load service"
                );

            }

        };

        fetchService();

    }, [id]);

    const bookService = async () => {

        if (!address || !appointmentDate) {

            alert(
                "Please fill required fields"
            );

            return;
        }

        try {

            setLoading(true);

            const token =
                localStorage.getItem("token");

            await axios.post(
                "http://localhost:5247/api/Booking/create",
                {
                    serviceId: id,
                    address,
                    notes,
                    appointmentDate
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert(
                "Booking Confirmed!"
            );

            setShowModal(false);

            navigate("/my-bookings");

        }
        catch (error) {

            console.log(error);

            alert(
                JSON.stringify(
                    error.response?.data
                )
            );

        }
        finally {

            setLoading(false);

        }

    };

    if (!service)
        return (
            <p className="text-center mt-5">
                Loading...
            </p>
        );

    return (

        <div className="container mt-4">

            <div className="card shadow border-0 p-4">

                <div className="d-flex justify-content-between align-items-start">

                    <div>

                        <h2 className="fw-bold">

                            {service.title}

                            {
                                service.averageRating >= 4.5 && (

                                    <span className="badge bg-success ms-2">
                                        Top Rated
                                    </span>

                                )
                            }

                        </h2>

                        <p className="text-muted">
                            {service.category}
                        </p>

                    </div>

                    <h3 className="text-success">
                        ₹{service.price}
                    </h3>

                </div>

                <div
                    className="p-3 rounded mb-3"
                    style={{
                        backgroundColor: "#fff8e1",
                        border: "1px solid #ffe082"
                    }}
                >

                    <div className="d-flex align-items-center">

                        <h3
                            className="text-warning mb-0 me-3"
                        >
                            ⭐ {
                                service.averageRating?.toFixed(1)
                                || "0.0"
                            }
                        </h3>

                        <div>

                            <div className="fw-bold">
                                Customer Rating
                            </div>

                            <small className="text-muted">
                                {service.reviewCount || 0}
                                {" "}
                                Reviews
                            </small>

                        </div>

                    </div>

                </div>

                <div className="row mb-3">

                    <div className="col-md-6">

                        <strong>
                            Provider
                        </strong>

                        <br />

                        {service.providerName}

                    </div>

                    <div className="col-md-6">

                        <strong>
                            Experience
                        </strong>

                        <br />

                        {service.experience}
                        {" "}
                        Years

                    </div>

                    <div className="col-md-6">

                        <strong>
                            Phone Number
                        </strong>

                        <br />

                        {service.phoneNumber}
                        

                    </div>

                </div>

                <hr />

                <h5>
                    Description
                </h5>

                <p>
                    {service.description}
                </p>

                <div className="mt-3 mb-4 d-flex gap-3">

                    <button
                        className="btn btn-success px-4"
                        onClick={() =>
                            setShowModal(true)
                        }
                    >
                        📅 Book Service
                    </button>

                    <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                            navigate("/services")
                        }
                    >
                        Back
                    </button>

                </div>

                <hr />

                <div
                    className="d-flex justify-content-between align-items-center mb-3"
                >

                    <h4>
                        Customer Reviews
                    </h4>

                    <span
                        className="badge bg-primary"
                    >
                        {service.reviewCount || 0}
                    </span>

                </div>

                {
                    !service.reviews ||
                    service.reviews.length === 0 ? (

                        <p className="text-muted">
                            No Reviews Yet
                        </p>

                    ) : (

                        <>
                            {
                                (
                                    showAllReviews
                                        ? service.reviews
                                        : service.reviews.slice(0, 5)
                                ).map((review, index) => (

                                    <div
                                        key={index}
                                        className="card border-0 shadow-sm mb-3"
                                        style={{
                                            borderRadius: "15px"
                                        }}
                                    >

                                        <div className="card-body">

                                            <div
                                                className="d-flex justify-content-between"
                                            >

                                                <div>

                                                    <h6
                                                        className="fw-bold mb-1"
                                                    >
                                                        {review.userName}
                                                    </h6>

                                                    <div
                                                        className="text-warning"
                                                    >
                                                        {
                                                            "⭐".repeat(
                                                                review.rating
                                                            )
                                                        }
                                                    </div>

                                                </div>

                                                <small
                                                    className="text-muted"
                                                >
                                                    {
                                                        new Date(
                                                            review.createdAt
                                                        )
                                                            .toLocaleDateString()
                                                    }
                                                </small>

                                            </div>

                                            <hr />

                                            <p
                                                className="mb-0"
                                            >
                                                {
                                                    review.reviewText
                                                }
                                            </p>

                                        </div>

                                    </div>

                                ))
                            }

                            {
                                service.reviews.length > 5 &&
                                !showAllReviews && (

                                    <div
                                        className="text-center"
                                    >

                                        <button
                                            className="btn btn-primary"
                                            onClick={() =>
                                                setShowAllReviews(true)
                                            }
                                        >
                                            Show More Reviews
                                        </button>

                                    </div>

                                )
                            }

                            {
                                service.reviews.length > 5 &&
                                showAllReviews && (

                                    <div
                                        className="text-center"
                                    >

                                        <button
                                            className="btn btn-secondary"
                                            onClick={() =>
                                                setShowAllReviews(false)
                                            }
                                        >
                                            Show Less
                                        </button>

                                    </div>

                                )
                            }

                        </>

                    )
                }

            </div>

            {
                showModal && (

                    <div
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background:
                                "rgba(0,0,0,0.5)",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            zIndex: 999
                        }}
                    >

                        <div
                            className="bg-white p-4 rounded shadow"
                            style={{
                                width: "450px"
                            }}
                        >

                            <h4>
                                Booking Details
                            </h4>

                            <input
                                type="text"
                                className="form-control mb-2"
                                placeholder="Address"
                                value={address}
                                onChange={(e) =>
                                    setAddress(
                                        e.target.value
                                    )
                                }
                            />

                            <textarea
                                className="form-control mb-2"
                                placeholder="Notes"
                                value={notes}
                                onChange={(e) =>
                                    setNotes(
                                        e.target.value
                                    )
                                }
                            />

                            <input
                                type="datetime-local"
                                className="form-control mb-3"
                                value={appointmentDate}
                                min={
                                    new Date()
                                        .toISOString()
                                        .slice(0, 16)
                                }
                                onChange={(e) =>
                                    setAppointmentDate(
                                        e.target.value
                                    )
                                }
                            />

                            <div
                                className="d-flex justify-content-between"
                            >

                                <button
                                    className="btn btn-success"
                                    onClick={bookService}
                                    disabled={loading}
                                >
                                    {
                                        loading
                                            ? "Booking..."
                                            : "Confirm"
                                    }
                                </button>

                                <button
                                    className="btn btn-secondary"
                                    onClick={() =>
                                        setShowModal(false)
                                    }
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>

                    </div>

                )
            }

        </div>

    );
}

export default ServiceDetails;