import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function UserReport() {

    const [report, setReport] = useState(null);

    const [loading, setLoading] = useState(true);

    const [fromDate, setFromDate] = useState("");

    const [toDate, setToDate] = useState("");

        useEffect(() => {

        getUserReport();

    }, []);

    const getUserReport = async () => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5247/api/Admin/user-report",

                {
                    headers:
                    {
                        Authorization: `Bearer ${token}`
                    },

                    params:
                    {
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

    const exportToExcel = () => {

        if (!report || report.userDetails.length === 0) {

            alert("No data available to export.");

            return;

        }

        const data = [];

        // Company Title
        data.push(["SMART SERVICES"]);
        data.push(["User Report"]);
        data.push([]);

        // Report Information
        data.push(["Generated On", new Date().toLocaleString()]);
        data.push(["From Date", fromDate || "All"]);
        data.push(["To Date", toDate || "All"]);
        data.push([]);

        // Summary
        data.push(["Total Users", report.totalUsers]);
        data.push(["Active Users", report.activeUsers]);
        data.push(["Inactive Users", report.inactiveUsers]);
        data.push(["New Users This Month", report.newUsersThisMonth]);
        data.push([]);

        // Table Header
        data.push([
            "S.No",
            "Name",
            "Email",
            "Phone",
            "Registered Date",
            "Total Bookings",
            "Completed",
            "Cancelled",
            "Status"
        ]);

        // Table Data
        report.userDetails.forEach((user, index) => {

            data.push([

                index + 1,

                user.name,

                user.email,

                user.phoneNumber,

                new Date(user.registeredDate)
                    .toLocaleDateString("en-IN"),

                user.totalBookings,

                user.completedBookings,

                user.cancelledBookings,

                user.isActive ? "Active" : "Inactive"

            ]);

        });

        data.push([]);

        data.push(["Total Records", report.userDetails.length]);

        const worksheet = XLSX.utils.aoa_to_sheet(data);

        worksheet["!cols"] = [

            { wch: 8 },

            { wch: 20 },

            { wch: 30 },

            { wch: 18 },

            { wch: 18 },

            { wch: 18 },

            { wch: 15 },

            { wch: 15 },

            { wch: 15 }

        ];

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "User Report"
        );

        XLSX.writeFile(
            workbook,
            `User_Report_${new Date().toISOString().split("T")[0]}.xlsx`
        );

    };

    const exportToPDF = () => {

        const doc = new jsPDF("landscape");

        // Title
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("SMART SERVICES", 14, 18);

        doc.setFontSize(15);
        doc.text("User Report", 14, 28);

        // Report Information
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");

        doc.text(
            `Generated On : ${new Date().toLocaleString()}`,
            14,
            40
        );

        doc.text(
            `From Date : ${fromDate || "All"}`,
            14,
            48
        );

        doc.text(
            `To Date : ${toDate || "All"}`,
            14,
            56
        );

        // Summary
        doc.setFont("helvetica", "bold");
        doc.text("Summary", 14, 70);

        doc.setFont("helvetica", "normal");

        doc.text(
            `Total Users : ${report.totalUsers}`,
            18,
            80
        );

        doc.text(
            `Active Users : ${report.activeUsers}`,
            18,
            88
        );

        doc.text(
            `Inactive Users : ${report.inactiveUsers}`,
            18,
            96
        );

        doc.text(
            `New Users This Month : ${report.newUsersThisMonth}`,
            18,
            104
        );

        autoTable(doc, {

            startY: 114,

            head: [[
                "S.No",
                "Name",
                "Email",
                "Phone",
                "Registered",
                "Bookings",
                "Completed",
                "Cancelled",
                "Status"
            ]],

            body: report.userDetails.map((user, index) => [

                index + 1,

                user.name,

                user.email,

                user.phoneNumber,

                new Date(user.registeredDate)
                    .toLocaleDateString("en-IN"),

                user.totalBookings,

                user.completedBookings,

                user.cancelledBookings,

                user.isActive ? "Active" : "Inactive"

            ]),

            styles: {

                fontSize: 8,

                cellPadding: 2

            },

            headStyles: {

                fillColor: [33, 37, 41],

                textColor: 255,

                fontStyle: "bold"

            }

        });

        const pageCount = doc.internal.getNumberOfPages();

        for (let i = 1; i <= pageCount; i++) {

            doc.setPage(i);

            doc.setFontSize(9);

            doc.text(
                `Page ${i} of ${pageCount}`,
                260,
                200
            );

        }

        doc.save(
            `User_Report_${new Date().toISOString().split("T")[0]}.pdf`
        );

    };

    if (loading) {

        return (

            <div className="container mt-5">

                <h4 className="text-center">

                    Loading...

                </h4>

            </div>

        );

    }
    return (

    <div className="container-fluid mt-4">

        <h2 className="fw-bold mb-4">

            User Report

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
                            onChange={(e)=>setFromDate(e.target.value)}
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
                            onChange={(e)=>setToDate(e.target.value)}
                        />

                    </div>

                    <div className="col-md-2">

                        <button
                            className="btn btn-primary w-100"
                            onClick={getUserReport}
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

                                getUserReport();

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

                            Export PDF

                        </button>

                    </div>

                </div>

            </div>

        </div>

        <div className="row mb-4">

            <div className="col-md-3">

                <div className="card bg-primary text-white shadow">

                    <div className="card-body text-center">

                        <h6>Total Users</h6>

                        <h3>

                            {report?.totalUsers}

                        </h3>

                    </div>

                </div>

            </div>

            <div className="col-md-3">

                <div className="card bg-success text-white shadow">

                    <div className="card-body text-center">

                        <h6>Active Users</h6>

                        <h3>

                            {report?.activeUsers}

                        </h3>

                    </div>

                </div>

            </div>

            <div className="col-md-3">

                <div className="card bg-danger text-white shadow">

                    <div className="card-body text-center">

                        <h6>Inactive Users</h6>

                        <h3>

                            {report?.inactiveUsers}

                        </h3>

                    </div>

                </div>

            </div>

            <div className="col-md-3">

                <div className="card bg-warning shadow">

                    <div className="card-body text-center">

                        <h6>New This Month</h6>

                        <h3>

                            {report?.newUsersThisMonth}

                        </h3>

                    </div>

                </div>

            </div>

        </div>
            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">

                        User Report Details

                    </h5>

                </div>

                <div className="card-body table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-light">

                            <tr>

                                <th>S.No</th>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Phone</th>

                                <th>Registered On</th>

                                <th>Total Bookings</th>

                                <th>Completed</th>

                                <th>Cancelled</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                report?.userDetails?.length === 0 ?

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="text-center"
                                        >

                                            No Users Found

                                        </td>

                                    </tr>

                                    :

                                    report.userDetails.map((user, index) => (

                                        <tr key={user.userId}>

                                            <td>

                                                {index + 1}

                                            </td>

                                            <td>

                                                {user.name}

                                            </td>

                                            <td>

                                                {user.email}

                                            </td>

                                            <td>

                                                {user.phoneNumber}

                                            </td>

                                            <td>

                                                {
                                                    new Date(user.registeredDate)
                                                        .toLocaleDateString("en-IN")
                                                }

                                            </td>

                                            <td>

                                                <span className="badge bg-primary">

                                                    {user.totalBookings}

                                                </span>

                                            </td>

                                            <td>

                                                <span className="badge bg-success">

                                                    {user.completedBookings}

                                                </span>

                                            </td>

                                            <td>

                                                <span className="badge bg-danger">

                                                    {user.cancelledBookings}

                                                </span>

                                            </td>

                                            <td>

                                                {

                                                    user.isActive ?

                                                        <span className="badge bg-success">

                                                            Active

                                                        </span>

                                                        :

                                                        <span className="badge bg-danger">

                                                            Inactive

                                                        </span>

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

export default UserReport;
