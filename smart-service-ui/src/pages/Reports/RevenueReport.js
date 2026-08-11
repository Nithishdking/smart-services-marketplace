import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function RevenueReport() {

    const [report, setReport] = useState(null);

    const [loading, setLoading] = useState(true);

    const [fromDate, setFromDate] = useState("");

    const [toDate, setToDate] = useState("");

    useEffect(() => {

        getRevenueReport();

    }, []);

    const getRevenueReport = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5247/api/Admin/revenue-report",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },

                    params: {
                        fromDate,
                        toDate
                    }
                }

            );

            setReport(response.data);

        }
        catch (error) {

            console.log(error);

        }

    
        finally {

            setLoading(false);

        }

    };

    if (loading)
    {
        return (

            <div className="container mt-5">

                <h4 className="text-center">

                    Loading...

                </h4>

            </div>

        );
    }

    const exportToExcel = () => {

        const data = [];

        // Company Title
        data.push(["SMART SERVICES"]);
        data.push(["Revenue Report"]);
        data.push([]);

        // Report Information
        data.push(["Generated On", new Date().toLocaleString()]);
        data.push(["From Date", fromDate || "All"]);
        data.push(["To Date", toDate || "All"]);
        data.push([]);

        // Summary
        data.push(["Total Revenue", report.totalRevenue]);
        data.push(["Platform Commission", report.totalCommission]);
        data.push(["Provider Earnings", report.totalProviderEarnings]);
        data.push(["Total Tips", report.totalTips]);
        data.push(["Completed Bookings", report.CompletedBookings]);
        data.push([]);

        // Table Header
        data.push([
            "S.No",
            "Booking ID",
            "Customer",
            "Provider",
            "Service",
            "Service Amount",
            "Platform Commission",
            "Provider Earnings",
            "Tip Amount",
            "Payment Status",
            "Payment Date"
        ]);

        // Table Data
        report.revenueDetails.forEach((item, index) => {

            data.push([

                index + 1,

                item.bookingId,

                item.customerName,

                item.providerName,

                item.serviceName,

                item.serviceAmount,

                item.commission,

                item.providerEarnings,

                item.tipAmount,

                item.paymentStatus,

                item.paymentDate
                    ? new Date(item.paymentDate).toLocaleDateString("en-IN")
                    : "-"

            ]);

        });

        data.push([]);

        data.push(["Total Records", report.revenueDetails.length]);

        const worksheet = XLSX.utils.aoa_to_sheet(data);

        worksheet["!cols"] = [

            { wch: 8 },   // S.No
            { wch: 12 },  // Booking ID
            { wch: 22 },  // Customer
            { wch: 22 },  // Provider
            { wch: 25 },  // Service
            { wch: 18 },  // Service Amount
            { wch: 22 },  // Commission
            { wch: 22 },  // Provider Earnings
            { wch: 15 },  // Tip
            { wch: 18 },  // Payment Status
            { wch: 18 }   // Payment Date

        ];

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Revenue Report"
        );

        XLSX.writeFile(
            workbook,
            `Revenue_Report_${new Date().toISOString().split("T")[0]}.xlsx`
        );

    };

    const exportToPDF = () => {

    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("SMART SERVICES", 14, 20);

    doc.setFontSize(15);
    doc.text("Revenue Report", 14, 30);

    // Report Information
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");

    doc.text(
        `Generated On : ${new Date().toLocaleString()}`,
        14,
        42
    );

    doc.text(
        `From Date : ${fromDate || "All"}`,
        14,
        50
    );

    doc.text(
        `To Date : ${toDate || "All"}`,
        14,
        58
    );

    // Summary
    doc.setFont("helvetica", "bold");

    doc.text("Revenue Summary", 14, 72);

    doc.setFont("helvetica", "normal");

    doc.text(
        `Total Revenue : ₹ ${report.totalRevenue}`,
        18,
        82
    );

    doc.text(
        `Platform Commission : ₹ ${report.totalCommission}`,
        18,
        90
    );

    doc.text(
        `Provider Earnings : ₹ ${report.totalProviderEarnings}`,
        18,
        98
    );

    doc.text(
        `Total Tips : ₹ ${report.totalTips}`,
        18,
        106
    );

    doc.text(
        `Completed Bookings : ${report.CompletedBookings}`,
        18,
        114
    );

    // Revenue Table
    autoTable(doc, {

        startY: 124,

        head: [[
            "S.No",
            "Customer",
            "Provider",
            "Service",
            "Amount",
            "Commission",
            "Provider",
            "Tip",
            "Payment Date"
        ]],

        body: report.revenueDetails.map((item, index) => [

            index + 1,

            item.customerName,

            item.providerName,

            item.serviceName,

            `₹ ${item.serviceAmount}`,

            `₹ ${item.commission}`,

            `₹ ${item.providerEarnings}`,

            `₹ ${item.tipAmount}`,

            item.paymentDate
            ? new Date(item.paymentDate).toLocaleDateString("en-IN")
            : "-"

        ]),

        styles: {

            fontSize: 9,

            cellPadding: 3

        },

        headStyles: {

            fillColor: [33, 37, 41],

            textColor: 255,

            fontStyle: "bold"

        }

    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();

    for (let i = 1; i <= pageCount; i++) {

        doc.setPage(i);

        doc.setFontSize(9);

        doc.text(

            `Page ${i} of ${pageCount}`,

            170,

            290

        );

    }

    doc.save(
        `Revenue_Report_${new Date().toISOString().split("T")[0]}.pdf`
    );

};

    return (

        <div className="container-fluid mt-4">

            <h2 className="fw-bold mb-4">

                Revenue Report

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

                            <button
                                className="btn btn-primary w-100"
                                onClick={getRevenueReport}
                            >

                                Search

                            </button>

                        </div>

                        <div className="col-md-2">

                            <button
                                className="btn btn-secondary w-100"
                                onClick={() => {

                                    setFromDate("");

                                    setToDate("");

                                    getRevenueReport();

                                }}
                            >

                                Reset

                            </button>

                        </div>

                        <div className="col-md-2">

                            <button
                                className="btn btn-success w-100"
                                onClick={exportToExcel}
                            >

                                Export Excel

                            </button>
                        </div>
                        
                        <div className="col-md-2">
                            <button
                                className="btn btn-danger w-100"
                                onClick={exportToPDF}
                            >

                                Export Excel

                            </button>

                        </div>

                    </div>

                </div>

            </div>

            {/* Summary Cards */}

            <div className="row g-4 mb-4">

                <div className="col-md-3">

                    <div className="card shadow border-0 bg-primary text-white">

                        <div className="card-body text-center">

                            <h6>Total Revenue</h6>

                            <h3>

                                ₹ {report.totalRevenue}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-0 bg-success text-white">

                        <div className="card-body text-center">

                            <h6>Platform Commission</h6>

                            <h3>

                                ₹ {report.totalCommission}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-0 bg-warning">

                        <div className="card-body text-center">

                            <h6>Provider Earnings</h6>

                            <h3>

                                ₹ {report.totalProviderEarnings}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-0 bg-info text-white">

                        <div className="card-body text-center">

                            <h6>Total Tips</h6>

                            <h3>

                                ₹ {report.totalTips}

                            </h3>

                        </div>

                    </div>

                </div>

            </div>

            {/* Completed Bookings */}

            <div className="card shadow border-0 mb-4">

                <div className="card-body">

                    <h5>

                        Total Completed Bookings :
                        <span className="text-success ms-2">

                            {report.completedBookings}

                        </span>

                    </h5>

                </div>

            </div>

            {/* Revenue Table */}

            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">

                        Revenue Details

                    </h5>

                </div>

                <div className="card-body table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-light">

                            <tr>

                                <th>Booking ID</th>

                                <th>Customer</th>

                                <th>Provider</th>

                                <th>Service</th>

                                <th>Service Amount</th>

                                <th>Commission</th>

                                <th>Provider Earnings</th>

                                <th>Tip</th>

                                <th>Payment Status</th>

                                <th>Payment Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                report.revenueDetails.length === 0 ?

                                    (

                                        <tr>

                                            <td
                                                colSpan="10"
                                                className="text-center"
                                            >

                                                No Revenue Found

                                            </td>

                                        </tr>

                                    )

                                    :

                                    report.revenueDetails.map((item) => (

                                        <tr key={item.bookingId}>

                                            <td>

                                                {item.bookingId}

                                            </td>

                                            <td>

                                                {item.customerName}

                                            </td>

                                            <td>

                                                {item.providerName}

                                            </td>

                                            <td>

                                                {item.serviceName}

                                            </td>

                                            <td>

                                                ₹ {item.serviceAmount}

                                            </td>

                                            <td>

                                                ₹ {item.commission}

                                            </td>

                                            <td>

                                                ₹ {item.providerEarnings}

                                            </td>

                                            <td>

                                                ₹ {item.tipAmount}

                                            </td>

                                            <td>

                                                {

                                                    item.paymentStatus === "Paid"

                                                        ?

                                                        <span className="badge bg-success">

                                                            Paid

                                                        </span>

                                                        :

                                                        <span className="badge bg-danger">

                                                            Pending

                                                        </span>

                                                }

                                            </td>

                                            <td>

                                                {

                                                    item.paymentDate

                                                        ?

                                                        new Date(item.paymentDate).toLocaleDateString()

                                                        :

                                                        "-"

                                                }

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

}

export default RevenueReport;