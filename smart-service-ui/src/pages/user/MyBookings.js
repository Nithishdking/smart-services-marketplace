import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function MyBookings() {

    const [bookings, setBookings] = useState([]);

    const [showCancelModal, setShowCancelModal] = useState(false);

    const [selectedBookingId, setSelectedBookingId] = useState(null);

    const [showReviewModal, setShowReviewModal] = useState(false);

    const [selectedBooking, setSelectedBooking] = useState(null);

    const [showPaymentModal, setShowPaymentModal] = useState(false);

    const [rating, setRating] = useState(5);

    const [reviewText, setReviewText] = useState("");

    const [tipAmount, setTipAmount] = useState(0);

    const [reason, setReason] = useState("");

    const navigate = useNavigate();

    useEffect(() => {

        getBookings();

    }, []);

    const openReviewModal = (booking) => {

        setSelectedBooking(booking);

        setShowReviewModal(true);

    };

    const getBookings = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Booking/my-bookings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBookings(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Failed to load bookings");

        }

    };

    const cancelBooking = async () => {

        if (!reason) {

            alert("Please select cancellation reason");

            return;

        }

        try {

            const token = localStorage.getItem("token");

            const response = await axios.put(
                `http://localhost:5247/api/Booking/cancel/${selectedBookingId}`,
                {
                    cancellationReason: reason
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(
                `Booking Cancelled Successfully\n\nCancellation Charge: ₹${response.data.cancellationCharge}`
            );

            setShowCancelModal(false);

            setReason("");

            setSelectedBookingId(null);

            getBookings();

        }
        catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Cancellation Failed"
            );

        }

    };

    const payBooking = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:5247/api/Payment/pay",
                {
                    bookingId: selectedBooking.id
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Payment Successful");

            setShowPaymentModal(false);

            getBookings();

        }
        catch (error) {

            console.log(error);

            alert(error.response?.data);

        }

    };

    const confirmCompletion = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Booking/confirm-complete/${selectedBooking.id}`,
                {
                    rating,
                    reviewText,
                    tipAmount
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert(
                "Service Completed Successfully"
            );

            setShowReviewModal(false);

            setSelectedBooking(null);

            setRating(5);

            setReviewText("");

            setTipAmount(0);

            getBookings();

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                My Bookings
            </h2>

            {
                bookings.length === 0

                    ?

                    (
                        <div className="alert alert-info">
                            No bookings found
                        </div>
                    )

                    :

                    (
                        <div className="row">

                            {
                                bookings.map((booking) => (

                                    <div
                                        className="col-md-4"
                                        key={booking.id}
                                    >

                                        <div className="card shadow mb-3">

                                            <div className="card-body">

                                                <h5 className="card-title">
                                                    {booking.serviceName}
                                                </h5>

                                                <p>
                                                    <strong>
                                                        Provider Phone:
                                                    </strong>
                                                    <br />
                                                    {booking.providerPhone}
                                                </p>

                                                <p>
                                                    <strong>
                                                        Status:
                                                    </strong>
                                                    <br />
                                                    {booking.status}
                                                </p>

                                               <div className="d-flex gap-2 flex-wrap">

                                                {
                                                    booking.status !== "Completed" &&
                                                    booking.status !== "Cancelled" &&
                                                    booking.status !== "Waiting for Confirmation" && (

                                                        <button
                                                            className="btn btn-danger"
                                                            onClick={() => {
                                                                setSelectedBookingId(booking.id);
                                                                setShowCancelModal(true);
                                                            }}
                                                        >
                                                            Cancel Booking
                                                        </button>
                                                    )
                                                }
                                                {
                                                    booking.status === "Waiting for Payment" && (

                                                        <button
                                                            className="btn btn-success"
                                                            onClick={() => {

                                                                setSelectedBooking(booking);

                                                                setShowPaymentModal(true);

                                                            }}
                                                        >
                                                            💳 Pay Now
                                                        </button>

                                                    )
                                                }

                                                {
                                                    booking.status === "Waiting for Confirmation" && (

                                                        <button
                                                            className="btn btn-success"
                                                            onClick={() =>
                                                                openReviewModal(booking)
                                                            }
                                                        >
                                                            Confirm Completion
                                                        </button>
                                                    )
                                                }

                                                {
                                                    (
                                                        booking.status === "Approved" ||
                                                        booking.status === "Waiting for Confirmation"
                                                    ) && (

                                                        <button
                                                            className="btn btn-primary"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/chat/${booking.id}`
                                                                )
                                                            }
                                                        >
                                                            💬 Chat
                                                        </button>
                                                    )
                                                }

                                            </div>
                                            </div>

                                        </div>

                                    </div>

                                ))
                            }

                        </div>
                    )
            }

            {/* CANCEL MODAL */}

            {
                showCancelModal && (

                    <div
                        className="position-fixed top-0 start-0 w-100 h-100"
                        style={{
                            backgroundColor:
                                "rgba(0,0,0,0.5)",
                            zIndex: 9999
                        }}
                    >

                        <div
                            className="d-flex justify-content-center align-items-center h-100"
                        >

                            <div
                                className="bg-white p-4 rounded shadow"
                                style={{
                                    width: "450px"
                                }}
                            >

                                <h4>
                                    Cancel Booking
                                </h4>

                                <hr />

                                <label className="mb-2">

                                    Cancellation Reason

                                </label>

                                <select
                                    className="form-control mb-3"
                                    value={reason}
                                    onChange={(e) =>
                                        setReason(
                                            e.target.value
                                        )
                                    }
                                >

                                    <option value="">
                                        Select Reason
                                    </option>

                                    <option value="Service no longer needed">
                                        Service no longer needed
                                    </option>

                                    <option value="Found another provider">
                                        Found another provider
                                    </option>

                                    <option value="Schedule conflict">
                                        Schedule conflict
                                    </option>

                                    <option value="Price too high">
                                        Price too high
                                    </option>

                                    <option value="Other">
                                        Other
                                    </option>

                                </select>

                                <div className="alert alert-warning">

                                    <strong>
                                        Note:
                                    </strong>

                                    Cancellation charges may apply.

                                </div>

                                <div className="text-end">

                                    <button
                                        className="btn btn-secondary me-2"
                                        onClick={() => {

                                            setShowCancelModal(
                                                false
                                            );

                                            setReason("");

                                            setSelectedBookingId(
                                                null
                                            );

                                        }}
                                    >
                                        Close
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        onClick={cancelBooking}
                                    >
                                        Confirm Cancellation
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

        {
        showReviewModal && (

        <div
            className="position-fixed top-0 start-0 w-100 h-100"
            style={{
                backgroundColor: "rgba(0,0,0,0.5)",
                zIndex: 9999
            }}
        >

            <div className="d-flex justify-content-center align-items-center h-100">

                <div
                    className="bg-white p-4 rounded shadow"
                    style={{
                        width: "500px"
                    }}
                >

                    <h4>Rate Your Service</h4>

                    <hr />

                    <label className="mb-2">
                        Rating
                    </label>

                    <select
                        className="form-control mb-3"
                        value={rating}
                        onChange={(e) =>
                            setRating(
                                parseInt(e.target.value)
                            )
                        }
                    >
                        <option value="5">
                            ⭐⭐⭐⭐⭐ Excellent
                        </option>

                        <option value="4">
                            ⭐⭐⭐⭐ Good
                        </option>

                        <option value="3">
                            ⭐⭐⭐ Average
                        </option>

                        <option value="2">
                            ⭐⭐ Poor
                        </option>

                        <option value="1">
                            ⭐ Very Poor
                        </option>

                    </select>

                    <label className="mb-2">
                        Review
                    </label>

                    <textarea
                        className="form-control mb-3"
                        rows="4"
                        placeholder="Write your experience"
                        value={reviewText}
                        onChange={(e) =>
                            setReviewText(
                                e.target.value
                            )
                        }
                    />

                    <label className="mb-2">
                        Tip Amount (Optional)
                    </label>

                    <input
                        type="number"
                        className="form-control mb-3"
                        placeholder="₹0"
                        value={tipAmount}
                        onChange={(e) =>
                            setTipAmount(
                                e.target.value
                            )
                        }
                    />

                    <div className="text-end">

                        <button
                            className="btn btn-secondary me-2"
                            onClick={() => {

                                setShowReviewModal(false);

                                setSelectedBooking(null);

                                setRating(5);

                                setReviewText("");

                                setTipAmount(0);

                            }}
                        >
                            Close
                        </button>

                        <button
                            className="btn btn-success"
                            onClick={
                                confirmCompletion
                            }
                        >
                            Submit Review
                        </button>

                    </div>

                </div>

            </div>

        </div>

        )
        }
        {
            showPaymentModal && selectedBooking && (

                <div
                    className="position-fixed top-0 start-0 w-100 h-100"
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)",
                        zIndex: 9999
                    }}
                >

                    <div className="d-flex justify-content-center align-items-center h-100">

                        <div
                            className="bg-white p-4 rounded shadow"
                            style={{ width: "450px" }}
                        >

                            <h4>
                                💳 Confirm Payment
                            </h4>

                            <hr />

                            <p>

                                <strong>Service:</strong>

                                {selectedBooking.serviceName}

                            </p>

                            <p>

                                <strong>Amount:</strong>

                                ₹{selectedBooking.price}

                            </p>

                            <div className="alert alert-info">

                                Complete the payment to confirm your booking.

                            </div>

                            <div className="text-end">

                                <button
                                    className="btn btn-secondary me-2"
                                    onClick={() =>
                                        setShowPaymentModal(false)
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    className="btn btn-success"
                                    onClick={payBooking}
                                >
                                    Pay ₹{selectedBooking.price}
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

export default MyBookings;