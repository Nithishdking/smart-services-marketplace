import React, { useEffect, useState } from "react";
import axios from "axios";

function Earnings() {

    const [earnings, setEarnings] = useState(null);

    useEffect(() => {

        getEarnings();

    }, []);

    const getEarnings = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Payment/provider-earnings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setEarnings(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Failed to load earnings");

        }

    };

    if (!earnings)
        return <div className="text-center mt-5">Loading...</div>;

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                💰 My Earnings
            </h2>

            {/* Summary Cards */}

            <div className="row">

                <div className="col-md-4 mb-3">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>Total Earnings</h6>

                            <h3 className="text-success">

                                ₹{earnings.totalEarnings}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-3">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>Today's Earnings</h6>

                            <h3 className="text-primary">

                                ₹{earnings.todayEarnings}

                            </h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-3">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>This Month</h6>

                            <h3 className="text-warning">

                                ₹{earnings.monthlyEarnings}

                            </h3>

                        </div>

                    </div>

                </div>

            </div>

            {/* Recent Earnings */}

            <div className="card shadow border-0 mt-4">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">
                        Recent Earnings
                    </h5>

                </div>

                <div className="table-responsive">

                    <table className="table table-hover mb-0">

                        <thead>

                            <tr>

                                <th>Booking</th>

                                <th>Customer</th>

                                <th>Service</th>

                                <th>Amount</th>

                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                earnings.recentEarnings.length === 0 ?

                                    <tr>

                                        <td
                                            colSpan="5"
                                            className="text-center"
                                        >

                                            No earnings found

                                        </td>

                                    </tr>

                                    :

                                    earnings.recentEarnings.map(item => (

                                        <tr
                                            key={item.paymentId}
                                        >

                                            <td>

                                                #{item.bookingId}

                                            </td>

                                            <td>

                                                {item.customerName}

                                            </td>

                                            <td>

                                                {item.serviceName}

                                            </td>

                                            <td className="text-success fw-bold">

                                                ₹{item.amount}

                                            </td>

                                            <td>

                                                {
                                                    new Date(item.paymentDate)
                                                        .toLocaleDateString("en-IN", {
                                                            day: "2-digit",
                                                            month: "short",
                                                            year: "numeric"
                                                        })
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

export default Earnings;