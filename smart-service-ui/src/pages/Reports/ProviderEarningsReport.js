import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function ProviderEarningsReport() {

    const [report, setReport] = useState(null);

    const [loading, setLoading] = useState(true);

    const [fromDate, setFromDate] = useState("");

    const [toDate, setToDate] = useState("");

    useEffect(() => {

        getProviderReport();

    }, []);

    const getProviderReport = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5247/api/Admin/provider-report",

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

        if (!report || report.providerDetails.length === 0) {

            alert("No data available to export.");

            return;

        }

        const data = [];

        // Company Title
        data.push(["SMART SERVICES"]);
        data.push(["Provider Earnings Report"]);
        data.push([]);

        // Report Information
        data.push(["Generated On", new Date().toLocaleString()]);
        data.push(["From Date", fromDate || "All"]);
        data.push(["To Date", toDate || "All"]);
        data.push([]);

        // Summary
        data.push(["Total Revenue", report.totalProviderRevenue]);
        data.push(["Platform Commission", report.totalPlatformCommission]);
        data.push(["Provider Earnings", report.totalProviderEarnings]);
        data.push(["Total Providers", report.totalProviders]);
        data.push([]);

        // Header
        data.push([
            "S.No",
            "Provider",
            "Email",
            "Phone",
            "Completed Jobs",
            "Revenue",
            "Commission",
            "Provider Earnings",
            "Reviews",
            "Average Rating"
        ]);

        // Table Data
        report.providerDetails.forEach((provider, index) => {

            data.push([

                index + 1,

                provider.providerName,

                provider.email,

                provider.phoneNumber,

                provider.completedBookings,

                provider.revenue,

                provider.platformCommission,

                provider.providerEarnings,

                provider.totalReviews,

                provider.averageRating

            ]);

        });

        data.push([]);
        data.push(["Total Records", report.providerDetails.length]);

        const worksheet = XLSX.utils.aoa_to_sheet(data);

        worksheet["!cols"] = [

            { wch: 8 },

            { wch: 20 },

            { wch: 30 },

            { wch: 18 },

            { wch: 18 },

            { wch: 18 },

            { wch: 18 },

            { wch: 20 },

            { wch: 12 },

            { wch: 15 }

        ];

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Provider Earnings"
        );

        XLSX.writeFile(
            workbook,
            `Provider_Earnings_Report_${new Date().toISOString().split("T")[0]}.xlsx`
        );

    };

    const exportToPDF = () => {

        const doc = new jsPDF("landscape");

        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("SMART SERVICES", 14, 18);

        doc.setFontSize(15);
        doc.text("Provider Earnings Report", 14, 28);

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

        doc.text(
            `Total Revenue : ₹ ${report.totalProviderRevenue}`,
            18,
            80
        );

        doc.text(
            `Platform Commission : ₹ ${report.totalPlatformCommission}`,
            18,
            88
        );

        doc.text(
            `Provider Earnings : ₹ ${report.totalProviderEarnings}`,
            18,
            96
        );

        doc.text(
            `Total Providers : ${report.totalProviders}`,
            18,
            104
        );

        autoTable(doc, {

            startY: 114,

            head: [[
                "S.No",
                "Provider",
                "Email",
                "Phone",
                "Jobs",
                "Revenue",
                "Commission",
                "Earnings",
                "Reviews",
                "Rating"
            ]],

            body: report.providerDetails.map((provider, index) => [

                index + 1,

                provider.providerName,

                provider.email,

                provider.phoneNumber,

                provider.completedBookings,

                `₹ ${provider.revenue}`,

                `₹ ${provider.platformCommission}`,

                `₹ ${provider.providerEarnings}`,

                provider.totalReviews,

                provider.averageRating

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
            `Provider_Earnings_Report_${new Date().toISOString().split("T")[0]}.pdf`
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

            Provider Earnings Report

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
                                onChange={(e) =>
                                    setFromDate(e.target.value)
                                }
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
                                onChange={(e) =>
                                    setToDate(e.target.value)
                                }
                            />

                        </div>

                        <div className="col-md-2">

                            <button
                                className="btn btn-primary w-100"
                                onClick={getProviderReport}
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

                                    getProviderReport();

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

                                <h6>Total Revenue</h6>

                                

                                    <h3>₹ {report?.totalProviderRevenue?.toLocaleString() || 0}</h3>

                            

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 bg-success text-white">

                            <div className="card-body text-center">

                                <h6>Provider Earnings</h6>

                                <h3>

                                    ₹ {report?.totalProviderEarnings?.toLocaleString()}

                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 bg-warning">

                            <div className="card-body text-center">

                                <h6>Platform Commission</h6>

                                <h3>

                                    ₹ {report?.totalPlatformCommission?.toLocaleString()}

                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 bg-info text-white">

                            <div className="card-body text-center">

                                <h6>Total Providers</h6>

                                <h3>

                                    {report?.totalProviders}

                                </h3>

                            </div>

                        </div>

                    </div>

                </div>
                <div className="card shadow">

                    <div className="card-header bg-dark text-white">

                        <h5 className="mb-0">

                            Provider Earnings Details

                        </h5>

                    </div>

                    <div className="card-body table-responsive">

                        <table className="table table-bordered table-hover align-middle">

                            <thead className="table-light">

                                <tr>

                                    <th>S.No</th>

                                    <th>Provider</th>

                                    <th>Email</th>

                                    <th>Phone</th>

                                    <th>Completed Jobs</th>

                                    <th>Revenue</th>

                                    <th>Commission</th>

                                    <th>Provider Earnings</th>

                                    <th>Reviews</th>

                                    <th>Rating</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    report?.providerDetails?.length === 0 ?

                                        <tr>

                                            <td
                                                colSpan="10"
                                                className="text-center"
                                            >

                                                No Provider Earnings Found

                                            </td>

                                        </tr>

                                        :

                                        report?.providerDetails?.map((provider, index) => (

                                            <tr key={provider.providerId}>

                                                <td>

                                                    {index + 1}

                                                </td>

                                                <td>

                                                    {provider.providerName}

                                                </td>

                                                <td>

                                                    {provider.email}

                                                </td>

                                                <td>

                                                    {provider.phoneNumber}

                                                </td>

                                                <td>

                                                    <span className="badge bg-primary">

                                                        {provider.completedBookings}

                                                    </span>

                                                </td>

                                                <td>

                                                    ₹ {provider.revenue.toLocaleString()}

                                                </td>

                                                <td>

                                                    ₹ {provider.platformCommission.toLocaleString()}

                                                </td>

                                                <td>

                                                    <span className="text-success fw-bold">

                                                        ₹ {provider.providerEarnings.toLocaleString()}

                                                    </span>

                                                </td>

                                                <td>

                                                    {provider.totalReviews}

                                                </td>

                                                <td>

                                                    ⭐ {provider.averageRating}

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

export default ProviderEarningsReport;