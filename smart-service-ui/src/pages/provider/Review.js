import React, { useEffect, useState } from "react";
import axios from "axios";

function ProviderReviews() {

    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        getReviews();
    }, []);

    const getReviews = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(
                    "http://localhost:5247/api/Booking/user-reviews",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setReviews(response.data);

        }
        catch (error) {

            console.log(error);

            alert(
                "Failed to load reviews"
            );

        }

    };

    const renderStars = (rating) => {

        let stars = "";

        for (let i = 0; i < rating; i++) {
            stars += "⭐";
        }

        return stars;

    };

    return (

        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Customer Reviews
                </h2>

                <span className="badge bg-primary fs-6">
                    Total Reviews:
                    {" "}
                    {reviews.length}
                </span>

            </div>

            {
                reviews.length === 0 && (

                    <div className="alert alert-info">

                        No reviews available

                    </div>

                )
            }

            <div className="row">

                {
                    reviews.map((review) => (

                        <div
                            className="col-md-6"
                            key={review.id}
                        >

                            <div className="card shadow border-0 mb-4">

                                <div className="card-body">

                                    <h5 className="text-primary">

                                        {review.serviceName}

                                    </h5>

                                    <hr />

                                    <div className="mb-2">

                                        <strong>
                                            Customer:
                                        </strong>

                                        <br />

                                        {review.customerName}

                                    </div>

                                    <div className="mb-2">

                                        <strong>
                                            Rating:
                                        </strong>

                                        <br />

                                        <span
                                            style={{
                                                fontSize: "20px"
                                            }}
                                        >
                                            {
                                                renderStars(
                                                    review.rating
                                                )
                                            }
                                        </span>

                                        {" "}
                                        ({review.rating}/5)

                                    </div>

                                    <div className="mb-2">

                                        <strong>
                                            Review:
                                        </strong>

                                        <br />

                                        {
                                            review.reviewText
                                                ? review.reviewText
                                                : "No Review Provided"
                                        }

                                    </div>

                                    <div className="mb-2">

                                        <strong>
                                            Tip Received:
                                        </strong>

                                        <br />

                                        <span className="text-success fw-bold">

                                            ₹{
                                                review.tipAmount
                                            }

                                        </span>

                                    </div>

                                    <div className="mb-2">

                                        <strong>
                                            Review Date:
                                        </strong>

                                        <br />

                                        {
                                            new Date(
                                                review.createdAt
                                            ).toLocaleString()
                                        }

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>

    );

}

export default ProviderReviews;