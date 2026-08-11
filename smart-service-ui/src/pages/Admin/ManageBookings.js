import React, { useEffect, useState } from "react";
import axios from "axios";

function ManageBookings() {

    const [bookings, setBookings] = useState([]);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("All");

    const [paymentStatus, setPaymentStatus] = useState("All");

    const [showViewModal, setShowViewModal] = useState(false);

    const [bookingDetails, setBookingDetails] = useState(null);

    useEffect(() => {

        getBookings();

    }, []);

    const getBookings = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Admin/bookings",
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

            alert("Failed to load bookings.");

        }

    };

    const filteredBookings = bookings.filter(b => {

        const matchSearch =
            b.customerName.toLowerCase().includes(search.toLowerCase()) ||
            b.providerName.toLowerCase().includes(search.toLowerCase()) ||
            b.serviceName.toLowerCase().includes(search.toLowerCase()) ||
            b.id.toString().includes(search);

        const matchStatus =
            status === "All" ||
            b.status === status;

        const matchPayment =
            paymentStatus === "All" ||
            b.paymentStatus === paymentStatus;

        return matchSearch && matchStatus && matchPayment;

    });

    const viewBooking = async (id) => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                `http://localhost:5247/api/Admin/booking/${id}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setBookingDetails(response.data);

            setShowViewModal(true);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load booking details.");

        }

    };

    const statusList = [
        "All",
        ...new Set(bookings.map(x => x.status))
    ];

    const paymentList = [
        "All",
        ...new Set(bookings.map(x => x.paymentStatus))
    ];

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                📅 Booking Management
            </h2>

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        className="form-control"
                        placeholder="Search Booking / Customer / Provider / Service"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                    >

                        {

                            statusList.map(item => (

                                <option
                                    key={item}
                                    value={item}
                                >

                                    {item}

                                </option>

                            ))

                        }

                    </select>

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        value={paymentStatus}
                        onChange={(e) =>
                            setPaymentStatus(e.target.value)
                        }
                    >

                        {

                            paymentList.map(item => (

                                <option
                                    key={item}
                                    value={item}
                                >

                                    {item}

                                </option>

                            ))

                        }

                    </select>

                </div>

            </div>

            <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-dark">

                        <tr>

                            <th>Booking ID</th>

                            <th>Customer</th>

                            <th>Provider</th>

                            <th>Service</th>

                            <th>Appointment</th>

                            <th>Status</th>

                            <th>Payment</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredBookings.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center"
                                    >

                                        No Bookings Found

                                    </td>

                                </tr>

                                :

                                filteredBookings.map(b => (

                                    <tr key={b.id}>

                                        <td>

                                            {b.id}

                                        </td>

                                        <td>

                                            <div>

                                                <strong>

                                                    {b.customerName}

                                                </strong>

                                                <br />

                                                <small className="text-muted">

                                                    {b.customerEmail}

                                                </small>

                                            </div>

                                        </td>

                                        <td>

                                            {b.providerName}

                                        </td>

                                        <td>

                                            <div>

                                                <strong>

                                                    {b.serviceName}

                                                </strong>

                                                <br />

                                                <small>

                                                    ₹{b.servicePrice}

                                                </small>

                                            </div>

                                        </td>

                                        <td>

                                            {

                                                new Date(b.appointmentDate)
                                                    .toLocaleDateString()

                                            }

                                        </td>

                                        <td>

                                            <span
                                                className={`badge
                                                ${b.status === "Completed"
                                                        ? "bg-success"
                                                        : b.status === "Cancelled"
                                                            ? "bg-danger"
                                                            : b.status === "Pending"
                                                                ? "bg-warning text-dark"
                                                                : b.status === "Rejected"
                                                                    ? "bg-danger"
                                                                    : b.status === "Approved"
                                                                        ? "bg-primary"
                                                                        : b.status === "Waiting for Confirmation"
                                                                            ? "bg-info text-dark"
                                                                            : "bg-secondary"
                                                    }`}
                                            >

                                                {b.status}

                                            </span>

                                        </td>

                                        <td>

                                            <span
                                                className={`badge
                                                ${b.paymentStatus === "Paid"
                                                        ? "bg-success"
                                                        : "bg-danger"
                                                    }`}
                                            >

                                                {b.paymentStatus}

                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => viewBooking(b.id)}
                                            >
                                                View
                                            </button>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

                {
                    showViewModal && bookingDetails && (

                        <div
                            className="modal d-block"
                            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                        >

                            <div className="modal-dialog modal-xl">

                                <div className="modal-content">

                                    <div className="modal-header bg-primary text-white">

                                        <h4>

                                            Booking Details

                                        </h4>

                                        <button
                                            className="btn-close btn-close-white"
                                            onClick={() => setShowViewModal(false)}
                                        />

                                    </div>

                                    <div className="modal-body">

                                        <div className="row">

                                            <div className="col-md-6">

                                                <div className="card mb-3">

                                                    <div className="card-header bg-light">

                                                        <strong>Customer Information</strong>

                                                    </div>

                                                    <div className="card-body">

                                                        <p><strong>Name :</strong> {bookingDetails.customer.name}</p>

                                                        <p><strong>Email :</strong> {bookingDetails.customer.email}</p>

                                                        <p><strong>Phone :</strong> {bookingDetails.customer.phoneNumber}</p>

                                                    </div>

                                                </div>

                                            </div>

                                            <div className="col-md-6">

                                                <div className="card mb-3">

                                                    <div className="card-header bg-light">

                                                        <strong>Provider Information</strong>

                                                    </div>

                                                    <div className="card-body">

                                                        <p><strong>Name :</strong> {bookingDetails.provider.name}</p>

                                                        <p><strong>Email :</strong> {bookingDetails.provider.email}</p>

                                                        <p><strong>Phone :</strong> {bookingDetails.provider.phoneNumber}</p>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="card mb-3">

                                            <div className="card-header bg-light">

                                                <strong>Service Information</strong>

                                            </div>

                                            <div className="card-body">

                                                <p><strong>Title :</strong> {bookingDetails.service.title}</p>

                                                <p><strong>Category :</strong> {bookingDetails.service.category}</p>

                                                <p><strong>Price :</strong> ₹{bookingDetails.service.price}</p>

                                                <p><strong>Description :</strong> {bookingDetails.service.description}</p>

                                            </div>

                                        </div>

                                        <div className="row">

                                            <div className="col-md-6">

                                                <div className="card mb-3">

                                                    <div className="card-header bg-light">

                                                        <strong>Booking Information</strong>

                                                    </div>

                                                    <div className="card-body">

                                                        <p>

                                                            <strong>Booking Date :</strong>

                                                            {" "}

                                                            {new Date(bookingDetails.bookingDate).toLocaleDateString()}

                                                        </p>

                                                        <p>

                                                            <strong>Appointment :</strong>

                                                            {" "}

                                                            {new Date(bookingDetails.appointmentDate).toLocaleDateString()}

                                                        </p>

                                                        <p>

                                                            <strong>Status :</strong>

                                                            {" "}

                                                            {bookingDetails.status}

                                                        </p>

                                                        <p>

                                                            <strong>Payment :</strong>

                                                            {" "}

                                                            {bookingDetails.paymentStatus}

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                            <div className="col-md-6">

                                                <div className="card mb-3">

                                                    <div className="card-header bg-light">

                                                        <strong>Payment Details</strong>

                                                    </div>

                                                    <div className="card-body">

                                                        <p>

                                                            <strong>Service Price :</strong>

                                                            ₹{bookingDetails.payment.servicePrice}

                                                        </p>

                                                        <p>

                                                            <strong>Tip :</strong>

                                                            ₹{bookingDetails.payment.tipAmounts}

                                                        </p>

                                                        <p>

                                                            <strong>Platform Commission :</strong>

                                                            ₹{bookingDetails.payment.platformCommission}

                                                        </p>

                                                        <p>

                                                            <strong>Provider Amount :</strong>

                                                            ₹{bookingDetails.payment.providerAmount}

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="card">

                                            <div className="card-header bg-light">

                                                <strong>Address & Notes</strong>

                                            </div>

                                            <div className="card-body">

                                                <p>

                                                    <strong>Address :</strong>

                                                    {bookingDetails.address}

                                                </p>

                                                <p>

                                                    <strong>Notes :</strong>

                                                    {bookingDetails.notes || "No notes"}

                                                </p>

                                                {

                                                    bookingDetails.cancellationReason &&

                                                    <>

                                                        <hr />

                                                        <p>

                                                            <strong>Cancellation Reason :</strong>

                                                            {bookingDetails.cancellationReason}

                                                        </p>

                                                    </>

                                                }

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

            </div>

        </div>

    );

}

export default ManageBookings;