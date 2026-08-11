import React, { useEffect, useState } from "react";
import axios from "axios";

function BookingHistory() {

    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        getHistory();
    }, []);

    const getHistory = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Booking/booking-history",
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

            alert("Failed to load booking history");

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                Booking History
            </h2>

            {
                bookings.length === 0 && (

                    <div className="alert alert-info">
                        No Booking History Found
                    </div>

                )
            }

            <div className="row">

                {
                    bookings.map((booking) => (

                        <div
                            className="col-lg-6 mb-4"
                            key={booking.id}
                        >

                            <div className="card shadow border-0 h-100">

                                <div
                                    className={`card-header text-white ${
                                        booking.status === "Completed"
                                            ? "bg-success"
                                            : booking.status === "Rejected"
                                            ? "bg-danger"
                                            : "bg-secondary"
                                    }`}
                                >
                                    {booking.status}
                                </div>

                                <div className="card-body">

                                    <h4 className="text-primary">
                                        {booking.serviceName}
                                    </h4>

                                    <hr />

                                    <div className="row mb-2">
                                        <div className="col-5 fw-bold">
                                            Customer
                                        </div>
                                        <div className="col-7">
                                            {booking.customerName}
                                        </div>
                                    </div>

                                    <div className="row mb-2">
                                        <div className="col-5 fw-bold">
                                            Contact
                                        </div>
                                        <div className="col-7">
                                            {booking.customerPhone}
                                        </div>
                                    </div>

                                    <div className="row mb-2">
                                        <div className="col-5 fw-bold">
                                            Address
                                        </div>
                                        <div className="col-7">
                                            {booking.address}
                                        </div>
                                    </div>

                                    <div className="row mb-2">
                                        <div className="col-5 fw-bold">
                                            Appointment
                                        </div>
                                        <div className="col-7">
                                            {
                                                new Date(
                                                    booking.appointmentDate
                                                ).toLocaleString()
                                            }
                                        </div>
                                    </div>

                                    {
                                        booking.approvedAt && (

                                            <div className="row mb-2">
                                                <div className="col-5 fw-bold">
                                                    Approved On
                                                </div>
                                                <div className="col-7">
                                                    {
                                                        new Date(
                                                            booking.approvedAt
                                                        ).toLocaleString()
                                                    }
                                                </div>
                                            </div>

                                        )
                                    }

                                    {
                                        booking.status === "Completed" &&
                                        booking.completedAt && (

                                            <div className="row mb-2">
                                                <div className="col-5 fw-bold">
                                                    Completed On
                                                </div>
                                                <div className="col-7">
                                                    {
                                                        new Date(
                                                            booking.completedAt
                                                        ).toLocaleString()
                                                    }
                                                </div>
                                            </div>

                                        )
                                    }

                                    {
                                        booking.status === "Rejected" && (

                                            <>
                                                <div className="row mb-2">
                                                    <div className="col-5 fw-bold">
                                                        Rejected On
                                                    </div>
                                                    <div className="col-7">
                                                        {
                                                            new Date(
                                                                booking.rejectedAt
                                                            ).toLocaleString()
                                                        }
                                                    </div>
                                                </div>

                                                <div className="row mb-2">
                                                    <div className="col-5 fw-bold">
                                                        Reason
                                                    </div>
                                                    <div className="col-7 text-danger">
                                                        {
                                                            booking.rejectionReason ||
                                                            "-"
                                                        }
                                                    </div>
                                                </div>
                                            </>
                                        )
                                    }

                                    {
                                        booking.status === "Cancelled" && (

                                            <>
                                                <div className="row mb-2">
                                                    <div className="col-5 fw-bold">
                                                        Cancelled On
                                                    </div>
                                                    <div className="col-7">
                                                        {
                                                            new Date(
                                                                booking.cancelledAt
                                                            ).toLocaleString()
                                                        }
                                                    </div>
                                                </div>

                                                <div className="row mb-2">
                                                    <div className="col-5 fw-bold">
                                                        Reason
                                                    </div>
                                                    <div className="col-7 text-danger">
                                                        {
                                                            booking.cancellationReason ||
                                                            "-"
                                                        }
                                                    </div>
                                                </div>

                                                <div className="row mb-2">
                                                    <div className="col-5 fw-bold">
                                                        Charge
                                                    </div>
                                                    <div className="col-7">
                                                        ₹{
                                                            booking.cancellationCharge || 0
                                                        }
                                                    </div>
                                                </div>
                                            </>
                                        )
                                    }

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>

    );

}

export default BookingHistory;