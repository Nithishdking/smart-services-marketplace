import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


const BookingReport = () => {

    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [status, setStatus] = useState("");
    const [paymentStatus, setPaymentStatus] = useState("");

    useEffect(() => {

        getBookingReport();

    }, []);

    const getBookingReport = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Admin/booking-report",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBookings(response.data);
            setFilteredBookings(response.data);

        }
        catch (error) {

            console.log(error);

        }
        finally {

            setLoading(false);

        }

    };

    const filterBookings = () => {

        let data = [...bookings];

        if (fromDate) {

            data = data.filter(
                booking =>
                    new Date(booking.bookingDate) >= new Date(fromDate)
            );

        }

        if (toDate) {

            data = data.filter(
                booking =>
                    new Date(booking.bookingDate) <= new Date(toDate)
            );

        }

        if (status) {

            data = data.filter(
                booking => booking.bookingStatus === status
            );

        }

        if (paymentStatus) {

            data = data.filter(
                booking => booking.paymentStatus === paymentStatus
            );

        }

        setFilteredBookings(data);

    };

    const resetFilters = () => {

        setFromDate("");
        setToDate("");
        setStatus("");
        setPaymentStatus("");

        setFilteredBookings(bookings);

    };

    const exportToExcel = () => {

        const data = [];

        // Company Title
        data.push(["SMART SERVICES"]);
        data.push(["Booking Report"]);
        data.push([]);

        // Report Information
        data.push(["Generated On", new Date().toLocaleString()]);
        data.push(["From Date", fromDate || "All"]);
        data.push(["To Date", toDate || "All"]);
        data.push(["Booking Status", status || "All"]);
        data.push(["Payment Status", paymentStatus || "All"]);
        data.push([]);

        // Table Header
        data.push([
            "S.No",
            "Customer",
            "Provider",
            "Service",
            "Booking Date",
            "Appointment Date",
            "Status",
            "Payment",
            "Amount"
        ]);

        // Table Data
        filteredBookings.forEach((booking, index) => {

            data.push([

                index + 1,

                booking.customerName,

                booking.providerName,

                booking.serviceName,

                new Date(booking.bookingDate).toLocaleDateString(),

                booking.appointmentDate
                    ? new Date(booking.appointmentDate).toLocaleDateString()
                    : "-",

                booking.bookingStatus,

                booking.paymentStatus,

                booking.amount

            ]);

        });

        data.push([]);
        data.push(["Total Records", filteredBookings.length]);

        const worksheet = XLSX.utils.aoa_to_sheet(data);

        worksheet["!cols"] = [

            { wch: 8 },

            { wch: 20 },

            { wch: 20 },

            { wch: 25 },

            { wch: 18 },

            { wch: 18 },

            { wch: 15 },

            { wch: 15 },

            { wch: 12 }

        ];

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Booking Report"
        );

        XLSX.writeFile(
            workbook,
            `Booking_Report_${new Date().toISOString().split("T")[0]}.xlsx`
        );

    };

    const exportToPDF = () => {

        const doc = new jsPDF("landscape");

        // Title
        doc.setFontSize(20);
        doc.setTextColor(40, 40, 40);
        doc.text("Smart Services", 14, 18);

        doc.setFontSize(15);
        doc.text("Booking Report", 14, 28);

        // Report Details
        doc.setFontSize(10);

        const generatedDate = new Date().toLocaleString();

        doc.text(`Generated On : ${generatedDate}`, 14, 38);

        doc.text(
            `From Date : ${fromDate || "All"}        To Date : ${toDate || "All"}`,
            14,
            45
        );

        doc.text(
            `Booking Status : ${status || "All"}        Payment Status : ${paymentStatus || "All"}`,
            14,
            52
        );

        autoTable(doc, {

            startY: 60,

            theme: "grid",

            head: [[

                "S.No",

                "Customer",

                "Provider",

                "Service",

                "Booking Date",

                "Appointment",

                "Status",

                "Payment",

                "Amount"

            ]],

            body: filteredBookings.map((booking, index) => [

                index + 1,

                booking.customerName,

                booking.providerName,

                booking.serviceName,

                new Date(booking.bookingDate).toLocaleDateString(),

                booking.appointmentDate
                    ? new Date(booking.appointmentDate).toLocaleDateString()
                    : "-",

                booking.bookingStatus,

                booking.paymentStatus,

                `₹ ${booking.amount}`

            ]),

            headStyles: {

                fillColor: [41, 128, 185],

                textColor: 255,

                fontStyle: "bold",

                halign: "center"

            },

            bodyStyles: {

                fontSize: 9,

                cellPadding: 3,

                valign: "middle"

            },

            alternateRowStyles: {

                fillColor: [245, 245, 245]

            },

            styles: {

                overflow: "linebreak"

            }

        });

        const finalY = doc.lastAutoTable.finalY;

        // Total Records
        doc.setFontSize(11);

        doc.text(
            `Total Records : ${filteredBookings.length}`,
            14,
            finalY + 12
        );

        // Footer
        doc.setFontSize(10);

        doc.setTextColor(100);

        doc.text(
            "Generated by Smart Services",
            14,
            finalY + 22
        );

        // Page Numbers
        const pageCount = doc.getNumberOfPages();

        for (let i = 1; i <= pageCount; i++) {

            doc.setPage(i);

            doc.setFontSize(9);

            doc.text(
                `Page ${i} of ${pageCount}`,
                275,
                200,
                { align: "right" }
            );

        }

        doc.save("Booking_Report.pdf");

    };

    return (

        <div className="container-fluid mt-4">

            <h2 className="fw-bold mb-4">

                Booking Report

            </h2>

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <div className="row align-items-end">

                        <div className="col-md-2">

                            <label className="form-label">

                                From Date

                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                            />

                        </div>

                        <div className="col-md-2">

                            <label className="form-label">

                                To Date

                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                            />

                        </div>

                        <div className="col-md-2">

                            <label className="form-label">

                                Booking Status

                            </label>

                            <select
                                className="form-select"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >

                                <option value="">All</option>
                                <option value="Approved">Approved</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                                <option value="Rejected">Rejected</option>

                            </select>

                        </div>

                        <div className="col-md-2">

                            <label className="form-label">

                                Payment Status

                            </label>

                            <select
                                className="form-select"
                                value={paymentStatus}
                                onChange={(e) => setPaymentStatus(e.target.value)}
                            >

                                <option value="">All</option>
                                <option value="Pending">Pending</option>
                                <option value="Paid">Paid</option>

                            </select>

                        </div>

                        <div className="col-md-4 d-flex gap-2">

                            <button
                                className="btn btn-primary"
                                onClick={filterBookings}
                            >
                                Search
                            </button>

                            <button
                                className="btn btn-secondary"
                                onClick={resetFilters}
                            >
                                Reset
                            </button>

                            <button
                                className="btn btn-success"
                                onClick={exportToExcel}
                            >
                                Excel
                            </button>

                            <button
                                className="btn btn-danger"
                                onClick={exportToPDF}
                            >
                                PDF
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow-sm">

                <div className="card-body table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-dark">

                            <tr>

                                <th>ID</th>
                                <th>Customer</th>
                                <th>Provider</th>
                                <th>Service</th>
                                <th>Booking Date</th>
                                <th>Appointment</th>
                                <th>Status</th>
                                <th>Payment</th>
                                <th>Amount</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                loading ?

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="text-center"
                                        >

                                            Loading...

                                        </td>

                                    </tr>

                                    :

                                    filteredBookings.length === 0 ?

                                        <tr>

                                            <td
                                                colSpan="9"
                                                className="text-center"
                                            >

                                                No Records Found

                                            </td>

                                        </tr>

                                        :

                                        filteredBookings.map((booking) => (

                                            <tr key={booking.bookingId}>

                                                <td>

                                                    {booking.bookingId}

                                                </td>

                                                <td>

                                                    {booking.customerName}

                                                </td>

                                                <td>

                                                    {booking.providerName}

                                                </td>

                                                <td>

                                                    {booking.serviceName}

                                                </td>

                                                <td>

                                                    {new Date(
                                                        booking.bookingDate
                                                    ).toLocaleDateString()}

                                                </td>

                                                <td>

                                                    {new Date(
                                                        booking.appointmentDate
                                                    ).toLocaleDateString()}

                                                </td>

                                                <td>

                                                    <span className="badge bg-primary">

                                                        {booking.bookingStatus}

                                                    </span>

                                                </td>

                                                <td>

                                                    <span className="badge bg-success">

                                                        {booking.paymentStatus}

                                                    </span>

                                                </td>

                                                <td>

                                                    ₹ {booking.amount}

                                                </td>

                                            </tr>

                                        ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};

export default BookingReport;