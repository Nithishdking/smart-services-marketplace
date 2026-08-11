import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function ServiceReport() {

    const [report, setReport] = useState(null);

    const [loading, setLoading] = useState(true);

    const [fromDate, setFromDate] = useState("");

    const [toDate, setToDate] = useState("");

        useEffect(() => {

        getServiceReport();

    }, []);

    const getServiceReport = async () => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5247/api/Admin/service-report",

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

        if (!report || report.serviceDetails.length === 0 ) {

            alert("No data available to export.");

            return;

        }

        const data = [];

        // Company Title
        data.push(["SMART SERVICES"]);
        data.push(["Service Report"]);
        data.push([]);

        // Report Information
        data.push(["Generated On", new Date().toLocaleString()]);
        data.push(["From Date", fromDate || "All"]);
        data.push(["To Date", toDate || "All"]);
        data.push([]);

        // Summary
        data.push(["Total Services", report.totalServices]);
        data.push(["Active Services", report.activeServices]);
        data.push(["Inactive Services", report.inactiveServices]);
        data.push(["Total Revenue", report.totalRevenue]);
        data.push(["Total Bookings", report.totalBookings]);
        data.push([]);

        // Table Header
        data.push([
            "S.No",
            "Service",
            "Category",
            "Provider",
            "Price",
            "Bookings",
            "Completed",
            "Cancelled",
            "Revenue",
            "Reviews",
            "Rating",
            "Status"
        ]);

        // Table Data
        report.serviceDetails.forEach((service, index) => {

            data.push([

                index + 1,

                service.serviceName,

                service.category,

                service.providerName,

                service.price,

                service.totalBookings,

                service.completedBookings,

                service.cancelledBookings,

                service.revenue,

                service.totalReviews,

                service.averageRating,

                service.isActive ? "Active" : "Inactive"

            ]);

        });

        data.push([]);

        data.push(["Total Records", report.serviceDetails.length]);

        const worksheet = XLSX.utils.aoa_to_sheet(data);

        worksheet["!cols"] = [

            { wch: 8 },

            { wch: 25 },

            { wch: 20 },

            { wch: 22 },

            { wch: 12 },

            { wch: 12 },

            { wch: 12 },

            { wch: 12 },

            { wch: 15 },

            { wch: 10 },

            { wch: 10 },

            { wch: 12 }

        ];

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Service Report"
        );

        XLSX.writeFile(
            workbook,
            `Service_Report_${new Date().toISOString().split("T")[0]}.xlsx`
        );

    };

    const exportToPDF = () => {

        const doc = new jsPDF("landscape");

        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("SMART SERVICES", 14, 18);

        doc.setFontSize(15);
        doc.text("Service Report", 14, 28);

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

        doc.setFont("helvetica", "bold");
        doc.text("Summary", 14, 70);

        doc.setFont("helvetica", "normal");

        doc.text(`Total Services : ${report.totalServices}`,18,80);

        doc.text(`Active Services : ${report.activeServices}`,18,88);

        doc.text(`Inactive Services : ${report.inactiveServices}`,18,96);

        doc.text(`Total Revenue : ₹ ${report.totalRevenue}`,18,104);

        doc.text(`Total Bookings : ${report.totalBookings}`,18,112);

        autoTable(doc,{

            startY:122,

            head:[[
                "S.No",
                "Service",
                "Category",
                "Provider",
                "Price",
                "Bookings",
                "Completed",
                "Cancelled",
                "Revenue",
                "Reviews",
                "Rating",
                "Status"
            ]],

            body:report.serviceDetails.map((service,index)=>([

                index+1,

                service.serviceName,

                service.category,

                service.providerName,

                `₹ ${service.price}`,

                service.totalBookings,

                service.completedBookings,

                service.cancelledBookings,

                `₹ ${service.revenue}`,

                service.totalReviews,

                service.averageRating,

                service.isActive ? "Active":"Inactive"

            ])),

            styles:{
                fontSize:8,
                cellPadding:2
            },

            headStyles:{
                fillColor:[33,37,41],
                textColor:255,
                fontStyle:"bold"
            }

        });

        const pageCount=doc.internal.getNumberOfPages();

        for(let i=1;i<=pageCount;i++)
        {
            doc.setPage(i);

            doc.setFontSize(9);

            doc.text(
                `Page ${i} of ${pageCount}`,
                260,
                200
            );
        }

        doc.save(
            `Service_Report_${new Date().toISOString().split("T")[0]}.pdf`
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

                Service Report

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
                                onClick={getServiceReport}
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

                                    getServiceReport();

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

                    <div className="card shadow border-0 bg-primary text-white">

                        <div className="card-body text-center">

                            <h6>Total Services</h6>

                            <h3>

                                {report?.totalServices}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-0 bg-success text-white">

                        <div className="card-body text-center">

                            <h6>Active Services</h6>

                            <h3>

                                {report?.activeServices}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-0 bg-danger text-white">

                        <div className="card-body text-center">

                            <h6>Inactive Services</h6>

                            <h3>

                                {report?.inactiveServices}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-0 bg-warning">

                        <div className="card-body text-center">

                            <h6>Total Revenue</h6>

                            <h3>

                                ₹ {report?.totalRevenue?.toLocaleString()}

                            </h3>

                        </div>

                    </div>

                </div>

            </div>

                        <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">

                        Service Report Details

                    </h5>

                </div>

                <div className="card-body table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-light">

                            <tr>

                                <th>S.No</th>

                                <th>Service</th>

                                <th>Category</th>

                                <th>Provider</th>

                                <th>Price</th>

                                <th>Total Bookings</th>

                                <th>Completed</th>

                                <th>Cancelled</th>

                                <th>Revenue</th>

                                <th>Reviews</th>

                                <th>Rating</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                !report || report.serviceDetails.length === 0 ?

                                    <tr>

                                        <td
                                            colSpan="12"
                                            className="text-center"
                                        >

                                            No Services Found

                                        </td>

                                    </tr>

                                    :

                                    report.serviceDetails.map((service, index) => (

                                        <tr key={service.serviceId}>

                                            <td>

                                                {index + 1}

                                            </td>

                                            <td>

                                                {service.serviceName}

                                            </td>

                                            <td>

                                                {service.category}

                                            </td>

                                            <td>

                                                {service.providerName}

                                            </td>

                                            <td>

                                                ₹ {service.price.toLocaleString()}

                                            </td>

                                            <td>

                                                <span className="badge bg-primary">

                                                    {service.totalBookings}

                                                </span>

                                            </td>

                                            <td>

                                                <span className="badge bg-success">

                                                    {service.completedBookings}

                                                </span>

                                            </td>

                                            <td>

                                                <span className="badge bg-danger">

                                                    {service.cancelledBookings}

                                                </span>

                                            </td>

                                            <td>

                                                <span className="fw-bold text-success">

                                                    ₹ {service.revenue.toLocaleString()}

                                                </span>

                                            </td>

                                            <td>

                                                {service.totalReviews}

                                            </td>

                                            <td>

                                                ⭐ {service.averageRating}

                                            </td>

                                            <td>

                                                {

                                                    service.isActive ?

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

export default ServiceReport;