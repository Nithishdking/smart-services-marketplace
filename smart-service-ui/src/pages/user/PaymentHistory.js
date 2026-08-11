import React, { useEffect, useState } from "react";
import axios from "axios";

function PaymentHistory() {

    const [payments, setPayments] = useState([]);

    useEffect(() => {

        getPayments();

    }, []);

    const getPayments = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Payment/history",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setPayments(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Failed to load payment history");

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                💳 Payment History
            </h2>

            {
                payments.length === 0 ?

                    <div className="alert alert-info">
                        No payments found.
                    </div>

                    :

                    <div className="row">

                        {
                            payments.map(payment => (

                                <div
                                    className="col-md-6"
                                    key={payment.id}
                                >

                                    <div className="card shadow mb-4">

                                        <div className="card-body">

                                            <div className="d-flex justify-content-between">

                                                <h5 className="fw-bold">
                                                    {payment.serviceName}
                                                </h5>

                                                <span className="badge bg-success">
                                                    {payment.status}
                                                </span>

                                            </div>

                                            <hr />

                                            <p>
                                                <strong>
                                                    Amount
                                                </strong>

                                                <br />

                                                ₹{payment.amount}
                                            </p>

                                            <p>
                                                <strong>
                                                    Payment Date
                                                </strong>

                                                <br />

                                                {
                                                    new Date(
                                                        payment.paymentDate
                                                    ).toLocaleString()
                                                }
                                            </p>

                                            <p>
                                                <strong>
                                                    Payment ID
                                                </strong>

                                                <br />

                                                <small className="text-muted">

                                                    {payment.paymentId}

                                                </small>

                                            </p>

                                        </div>

                                    </div>

                                </div>

                            ))
                        }

                    </div>

            }

        </div>

    );

}

export default PaymentHistory;