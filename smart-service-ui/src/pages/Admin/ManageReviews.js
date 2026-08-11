import React, { useEffect, useState } from "react";
import axios from "axios";

function ManageReviews() {

    const [reviews, setReviews] = useState([]);

    const [search, setSearch] = useState("");

    const [ratingFilter, setRatingFilter] = useState("All");

    const [statusFilter, setStatusFilter] = useState("All");

    const [showViewModal, setShowViewModal] = useState(false);

    const [showHideModal, setShowHideModal] = useState(false);

    const [showShowModal, setShowShowModal] = useState(false);

    const [selectedReviewId, setSelectedReviewId] = useState(null);

    const [reviewDetails, setReviewDetails] = useState(null);

    const [reason, setReason] = useState("");

    useEffect(() => {

        getReviews();

    }, []);

    const getReviews = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Admin/reviews",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReviews(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load reviews.");

        }

    };

    const filteredReviews = reviews.filter(r => {

        const matchSearch =
            r.customerName.toLowerCase().includes(search.toLowerCase()) ||
            r.providerName.toLowerCase().includes(search.toLowerCase()) ||
            r.serviceName.toLowerCase().includes(search.toLowerCase());

        const matchRating =
            ratingFilter === "All" ||
            r.rating.toString() === ratingFilter;

        const matchStatus =
            statusFilter === "All" ||
            (statusFilter === "Visible" && r.isVisible) ||
            (statusFilter === "Hidden" && !r.isVisible);

        return matchSearch && matchRating && matchStatus;

    });

    const viewReview = async (id) => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `http://localhost:5247/api/Admin/review/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReviewDetails(response.data);

            setShowViewModal(true);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load review.");

        }

    };

    const hideReview = async () => {

        if (reason.trim() === "") {

            alert("Please enter a reason.");

            return;

        }

        try {

            const token = localStorage.getItem("token");

            await axios.put(

                `http://localhost:5247/api/Admin/hide-review/${selectedReviewId}`,

                {
                    reason
                },

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            alert("Review Hidden Successfully");

            setShowHideModal(false);

            setReason("");

            getReviews();

        }
        catch (error) {

            console.log(error);

        }

    };

    const showReview = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(

                `http://localhost:5247/api/Admin/show-review/${selectedReviewId}`,

                {},

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            alert("Review Visible");

            setShowShowModal(false);

            getReviews();

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">

                ⭐ Review Management

            </h2>

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        className="form-control"
                        placeholder="Search Customer / Provider / Service"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        value={ratingFilter}
                        onChange={(e) => setRatingFilter(e.target.value)}
                    >

                        <option value="All">All Ratings</option>
                        <option value="5">5 Star</option>
                        <option value="4">4 Star</option>
                        <option value="3">3 Star</option>
                        <option value="2">2 Star</option>
                        <option value="1">1 Star</option>

                    </select>

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >

                        <option value="All">All Status</option>
                        <option value="Visible">Visible</option>
                        <option value="Hidden">Hidden</option>

                    </select>

                </div>

            </div>

            <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-dark">

                        <tr>

                            <th>Customer</th>

                            <th>Provider</th>

                            <th>Service</th>

                            <th>Rating</th>

                            <th>Review</th>

                            <th>Date</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredReviews.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center"
                                    >

                                        No Reviews Found

                                    </td>

                                </tr>

                                :

                                filteredReviews.map(review => (

                                    <tr key={review.id}>

                                        <td>

                                            {review.customerName}

                                        </td>

                                        <td>

                                            {review.providerName}

                                        </td>

                                        <td>

                                            {review.serviceName}

                                        </td>

                                        <td>

                                            {"⭐".repeat(review.rating)}

                                        </td>

                                        <td>

                                            {

                                                review.reviewText.length > 40

                                                    ?

                                                    review.reviewText.substring(0, 40) + "..."

                                                    :

                                                    review.reviewText

                                            }

                                        </td>

                                        <td>

                                            {

                                                new Date(review.createdAt)
                                                    .toLocaleDateString()

                                            }

                                        </td>

                                        <td>

                                            {

                                                review.isVisible ?

                                                    <span className="badge bg-success">

                                                        Visible

                                                    </span>

                                                    :

                                                    <span className="badge bg-danger">

                                                        Hidden

                                                    </span>

                                            }

                                        </td>

                                        <td>

                                            <div className="d-flex gap-2">

                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => viewReview(review.id)}
                                                >

                                                    View

                                                </button>

                                                {

                                                    review.isVisible ?

                                                        <button
                                                            className="btn btn-warning btn-sm"
                                                            onClick={() => {
                                                                setSelectedReviewId(review.id);
                                                                setShowHideModal(true);
                                                            }}
                                                        >

                                                            Hide

                                                        </button>

                                                        :

                                                        <button
                                                            className="btn btn-success btn-sm"
                                                            onClick={() => {
                                                                setSelectedReviewId(review.id);
                                                                setShowShowModal(true);
                                                            }}
                                                        >

                                                            Show

                                                        </button>

                                                }

                                            </div>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

            </div>

            {
                showViewModal && reviewDetails && (

                    <div
                        className="modal d-block"
                        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    >

                        <div className="modal-dialog modal-lg">

                            <div className="modal-content">

                                <div className="modal-header bg-primary text-white">

                                    <h4 className="modal-title">
                                        Review Details
                                    </h4>

                                    <button
                                        type="button"
                                        className="btn-close btn-close-white"
                                        onClick={() => setShowViewModal(false)}
                                    ></button>

                                </div>

                                <div className="modal-body">

                                    <div className="row">

                                        <div className="col-md-6">

                                            <div className="card mb-3">

                                                <div className="card-header fw-bold">
                                                    Customer Information
                                                </div>

                                                <div className="card-body">

                                                    <p>
                                                        <strong>Name :</strong>{" "}
                                                        {reviewDetails.customer.name}
                                                    </p>

                                                    <p>
                                                        <strong>Email :</strong>{" "}
                                                        {reviewDetails.customer.email}
                                                    </p>

                                                    <p>
                                                        <strong>Phone :</strong>{" "}
                                                        {reviewDetails.customer.phoneNumber}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="col-md-6">

                                            <div className="card mb-3">

                                                <div className="card-header fw-bold">
                                                    Provider Information
                                                </div>

                                                <div className="card-body">

                                                    <p>
                                                        <strong>Name :</strong>{" "}
                                                        {reviewDetails.provider.name}
                                                    </p>

                                                    <p>
                                                        <strong>Email :</strong>{" "}
                                                        {reviewDetails.provider.email}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                    <div className="card mb-3">

                                        <div className="card-header fw-bold">
                                            Service Information
                                        </div>

                                        <div className="card-body">

                                            <p>
                                                <strong>Service :</strong>{" "}
                                                {reviewDetails.service.title}
                                            </p>

                                            <p>
                                                <strong>Category :</strong>{" "}
                                                {reviewDetails.service.category}
                                            </p>

                                            <p>
                                                <strong>Price :</strong> $
                                                {reviewDetails.service.price}
                                            </p>

                                        </div>

                                    </div>

                                    <div className="card mb-3">

                                        <div className="card-header fw-bold">
                                            Review
                                        </div>

                                        <div className="card-body">

                                            <h4 className="text-warning">

                                                {"⭐".repeat(reviewDetails.rating)}

                                            </h4>

                                            <p className="mt-3">

                                                {reviewDetails.reviewText || "-"}

                                            </p>

                                            <hr />

                                            <div className="row">

                                                <div className="col-md-6">

                                                    <p>

                                                        <strong>Tip :</strong>{" "}
                                                        ${reviewDetails.tipAmount}

                                                    </p>

                                                    <p>

                                                        <strong>Booking Date :</strong>{" "}

                                                        {new Date(reviewDetails.bookingsDate).toLocaleDateString()}

                                                    </p>

                                                </div>

                                                <div className="col-md-6">

                                                    <p>

                                                        <strong>Review Date :</strong>{" "}

                                                        {new Date(reviewDetails.createdAt).toLocaleDateString()}

                                                    </p>

                                                    <p>

                                                        <strong>Status :</strong>{" "}

                                                        {

                                                            reviewDetails.isVisible ?

                                                                <span className="badge bg-success">

                                                                    Visible

                                                                </span>

                                                                :

                                                                <span className="badge bg-danger">

                                                                    Hidden

                                                                </span>

                                                        }

                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                                <div className="modal-footer">

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setShowViewModal(false)}
                                    >
                                        Close
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }
            {
                showShowModal && (

                    <div
                        className="modal d-block"
                        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    >

                        <div className="modal-dialog">

                            <div className="modal-content">

                                <div className="modal-header bg-success text-white">

                                    <h4 className="modal-title">

                                        Show Review

                                    </h4>

                                    <button
                                        className="btn-close btn-close-white"
                                        onClick={() => setShowShowModal(false)}
                                    ></button>

                                </div>

                                <div className="modal-body">

                                    <p>

                                        Are you sure you want to make this review visible again?

                                    </p>

                                </div>

                                <div className="modal-footer">

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setShowShowModal(false)}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="btn btn-success"
                                        onClick={showReview}
                                    >
                                        Show Review
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }
            {
                showHideModal && (

                    <div
                        className="modal d-block"
                        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    >

                        <div className="modal-dialog">

                            <div className="modal-content">

                                <div className="modal-header bg-warning">

                                    <h4 className="modal-title">
                                        Hide Review
                                    </h4>

                                    <button
                                        className="btn-close"
                                        onClick={() => setShowHideModal(false)}
                                    ></button>

                                </div>

                                <div className="modal-body">

                                    <label className="form-label">

                                        Reason

                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        placeholder="Enter reason..."
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                    />

                                </div>

                                <div className="modal-footer">

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setShowHideModal(false)}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="btn btn-warning"
                                        onClick={hideReview}
                                    >
                                        Hide Review
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

        </div>

    );

}

export default ManageReviews;