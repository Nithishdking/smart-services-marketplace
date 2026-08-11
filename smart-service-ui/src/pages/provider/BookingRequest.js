import React, {useEffect,useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BookingRequests() {
    const [bookings, setBookings] = useState([]);

    const [showRejectModal, setShowRejectModal] = useState(false);

    const [selectedBookingId, setSelectedBookingId] = useState(null);

    const [rejectionReason, setRejectionReason] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        getBookings();
    }, []);

    const getBookings = async () => {
        try{
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Booking/provider-bookings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setBookings(response.data)
        }
        catch(error){
            console.log(error);
        }
    };

    const approveBooking = async (id) =>{
        try{
            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Booking/approve/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            alert("Booking Approved");

            getBookings();
        }
        catch(error){
            console.log(error);
        }
    };

    const rejectBooking = async () => {

        if (!rejectionReason.trim()) {

            alert("Please enter rejection reason.");

            return;
        }

        try {

            const token = localStorage.getItem("token");

                await axios.put(
                    `http://localhost:5247/api/Booking/reject/${selectedBookingId}`,
                    {
                        rejectionReason: rejectionReason
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            alert("Booking Rejected Successfully");

            setShowRejectModal(false);

            setRejectionReason("");

            getBookings();

        }
        catch (error) {

            console.log(error);

            console.log(error.response?.data);

        }

    };


    const completeBooking = async (id) =>{
        try{
            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Booking/complete/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            alert("Booking Completed");

            getBookings();
        }
        catch(error){
            console.log(error);
        }
    };
return (

    <div className="container mt-4">

        <h2 className="mb-4">
            Booking Requests
        </h2>

        <div className="row">

            {
                bookings.map((booking) => (

                    <div
                        className="col-md-6"
                        key={booking.id}
                    >

                        <div className="card shadow border-0 mb-4">

                            <div className="card-body">

                                <h4 className="card-title text-primary">
                                    {booking.serviceName}
                                </h4>

                                <hr />

                                <p>
                                    <strong>
                                        Customer Name:
                                    </strong>
                                    <br />
                                    {booking.customerName}
                                </p>

                                <p>
                                    <strong>
                                        Contact Number:
                                    </strong>
                                    <br />
                                    {booking.customerPhone}
                                </p>

                                <p>
                                    <strong>
                                        Address:
                                    </strong>
                                    <br />
                                    {booking.address}
                                </p>

                                <p>
                                    <strong>
                                        Booking Date:
                                    </strong>
                                    <br />
                                    {
                                        new Date(
                                            booking.bookingDate
                                        ).toLocaleString()
                                    }
                                </p>

                                <p>
                                    <strong>
                                        Appointment Date:
                                    </strong>
                                    <br />
                                    {
                                        new Date(
                                            booking.appointmentDate
                                        ).toLocaleString()
                                    }
                                </p>

                                <p>
                                    <strong>
                                        Notes:
                                    </strong>
                                    <br />
                                    {
                                        booking.notes
                                            ? booking.notes
                                            : "No Notes Provided"
                                    }
                                </p>

                                <p>
                                    <strong>
                                        Status:
                                    </strong>
                                    {" "}

                                    <span
                                        className={
                                            booking.status === "Pending"
                                                ? "badge bg-warning text-dark"
                                                : booking.status === "Approved"
                                                ? "badge bg-success"
                                                : booking.status === "Rejected"
                                                ? "badge bg-danger"
                                                :booking.status === "WaitingConfirmation"
                                                ? "badge bg-info text-dark"
                                                : booking.status === "Completed"
                                                ? "badge bg-primary"
                                                : "badge bg-secondary"

                                        }
                                    >
                                        {booking.status}
                                    </span>

                                </p>

                                <div className="d-flex gap-2">

                                    {
                                        booking.status === "Pending" && (

                                            <>

                                                <button
                                                    className="btn btn-success"
                                                    onClick={() =>
                                                        approveBooking(
                                                            booking.id
                                                        )
                                                    }
                                                >
                                                    Accept
                                                </button>

                                                <button
                                                    className="btn btn-danger"
                                                    onClick={() => {
                                                        setSelectedBookingId(booking.id);
                                                        setRejectionReason("");
                                                        setShowRejectModal(true);
                                                    }}
                                                >
                                                    Reject
                                                </button>

                                            </>

                                        )
                                    }

                                    {
                                        booking.status === "Approved" && (

                                            <>
                                                <button
                                                    className="btn btn-primary"
                                                    disabled={
                                                        new Date() <
                                                        new Date(booking.appointmentDate)
                                                    }
                                                    onClick={() =>
                                                        completeBooking(booking.id)
                                                    }
                                                >
                                                    Service Finished
                                                </button>

                                                <button
                                                    className="btn btn-success"
                                                    onClick={() =>
                                                        navigate(`/chat/${booking.id}`)
                                                    }
                                                >
                                                    💬 Chat
                                                </button>

                                                {
                                                    new Date() <
                                                    new Date(booking.appointmentDate) && (
                                                        <small className="text-danger d-block mt-2">
                                                            Can be completed only after the appointment date.
                                                        </small>
                                                    )
                                                }
                                            </>

                                        )
                                    }

                                    {
                                            booking.status === "WaitingConfirmation" && (

                                                <div className="alert alert-warning mt-3 mb-0">

                                                    ⏳ Waiting for customer confirmation and review

                                                </div>

                                            )
                                        }

                                </div>

                            </div>

                        </div>

                    </div>

                ))
            }

        </div>
        {
            showRejectModal && (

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
                                width: "450px"
                            }}
                        >

                            <h4 className="mb-3 text-danger">
                                Reject Booking
                            </h4>

                            <hr />

                            <label className="mb-2 fw-bold">
                                Rejection Reason
                            </label>

                            <textarea
                                className="form-control"
                                rows="4"
                                placeholder="Enter rejection reason..."
                                value={rejectionReason}
                                onChange={(e) =>
                                    setRejectionReason(e.target.value)
                                }
                            />

                            <div className="text-end mt-4">

                                <button
                                    className="btn btn-secondary me-2"
                                    onClick={() => {
                                        setShowRejectModal(false);
                                        setRejectionReason("");
                                    }}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={rejectBooking}
                                >
                                    Reject Booking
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

export default BookingRequests;