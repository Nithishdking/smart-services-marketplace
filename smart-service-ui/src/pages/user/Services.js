import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Services() {

    const [services, setServices] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedPrice, setSelectedPrice] = useState("");
    const [sortType, setSortType] = useState("");

    const [aiMessage, setAiMessage] = useState("");
    const [aiLoading, setAiLoading] = useState(false);
    const [aiRecommendations, setAiRecommendations] = useState([]);
    const [aiCategory, setAiCategory] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        getServices();
    }, []);
    
    
    const getServices = async () => {
        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Service/Get-Services",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setServices(response.data || []);

        }
        catch (error) {

            console.log(error);
            alert("Failed to fetch services");

        }
    };

    const searchServices = async (keyword) => {

        try {

            const token = localStorage.getItem("token");

            if (keyword === "") {
                getServices();
                return;
            }

            const response = await axios.get(
                `http://localhost:5247/api/Service/search?keyword=${keyword}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setServices(response.data);

        }
        catch (error) {

            console.log(error);

        }
    };

    const filterCategory = async (category) => {

        try {

            const token = localStorage.getItem("token");

            if (category === "") {
                getServices();
                return;
            }

            const response = await axios.get(
                `http://localhost:5247/api/Service/category/${category}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setServices(response.data);

        }
        catch (error) {

            console.log(error);

        }
    };

    const filterPrice = async (value) => {
        try{
        const token = localStorage.getItem("token");

        if(value === ""){
            getServices();
            return;
        }

        let min = 0;
        let max = 5000;

        if(value === "0-500"){
            min = 0;
            max = 500;
        }

        if(value === "500-1000"){
            min = 501;
            max = 1000;
        }

        if(value === "1000+"){
            min = 1000;
            max = 5000;
        }

        const response = await axios.get(
        `http://localhost:5247/api/Service/price-filter?minPrice=${min}&maxPrice=${max}`,
        {
        headers:{
            Authorization: `Bearer ${token}`
        }
        }
        );
        setServices(response.data);
        }
        catch(error){
        console.log(error);
        }
    };

    const sortServices =  async (type) =>{
        try{
        const token = localStorage.getItem("token");

        if (type === ""){
            getServices();
            return;
        }

        const response = await axios.get(
        `http://localhost:5247/api/Service/sort?type=${type}`,
        {
            headers:{
            Authorization: `Bearer ${token}`
            }
        }
        );
        setServices(response.data);
        }
        catch(error){
        console.log(error);
        }
    };

    const getAIRecommendations = async () => {

        if (!aiMessage.trim()) {
            alert("Please describe what service you need.");
            return;
        }

        try {

            setAiLoading(true);
            setAiRecommendations([]);
            setAiCategory("");

            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5247/api/AI/recommend",
                {
                    message: aiMessage
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAiCategory(response.data.category || "");
            setAiRecommendations(response.data.services || []);

        }
        catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Unable to get AI recommendations."
            );

        }
        finally {

            setAiLoading(false);

        }
    };

    

    return (

        <div
            className="container py-4"
            style={{
                minHeight: "100vh",
                backgroundColor: "#f8f9fa"
            }}
        >

            {/* PAGE TITLE */}

            <div className="mb-4">

                <h1 className="fw-bold">
                    Services
                </h1>

                <p className="text-muted">
                    Find the best service providers near you
                </p>

            </div>

            {/* FILTER SECTION */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body">

                    <h5 className="mb-4">
                        Find Services
                    </h5>

                    <div className="row g-3">

                      {/* SEARCH */}

                      <div className="col-md-4">

                          <label className="form-label fw-semibold">
                              Search Service
                          </label>

                          <input
                              type="text"
                              className="form-control"
                              placeholder="Search AC Repair, Plumbing..."
                              value={search}
                              onChange={(e) => {
                                  setSearch(e.target.value);
                                  searchServices(e.target.value);
                              }}
                          />

                      </div>

                      {/* CATEGORY */}

                      <div className="col-md-3">

                          <label className="form-label fw-semibold">
                              Category
                          </label>

                          <select
                              className="form-select"
                              onChange={(e) =>
                                  filterCategory(e.target.value)
                              }
                          >
                              <option value="">
                                  All Categories
                              </option>

                              <option value="AC Services">
                                  AC Services
                              </option>

                              <option value="Plumbing">
                                  Plumbing
                              </option>

                              <option value="Electrical">
                                  Electrical
                              </option>

                              <option value="Cleaning">
                                  Cleaning
                              </option>

                              <option value="Painting">
                                  Painting
                              </option>

                              <option value="Carpenter">
                                  Carpenter
                              </option>

                              <option value="Appliance Repair">
                                  Appliance Repair
                              </option>

                          </select>

                      </div>

                      {/* PRICE FILTER */}

                      <div className="col-md-2">

                          <label className="form-label fw-semibold">
                              Price
                          </label>

                          <select
                              className="form-select"
                              value={selectedPrice}
                              onChange={(e) => {

                                  setSelectedPrice(e.target.value);

                                  filterPrice(e.target.value);

                              }}
                          >

                              <option value="">
                                  All Prices
                              </option>

                              <option value="0-500">
                                  ₹0 - ₹500
                              </option>

                              <option value="500-1000">
                                  ₹500 - ₹1000
                              </option>

                              <option value="1000+">
                                  ₹1000+
                              </option>

                          </select>

                      </div>

                      {/* SORT */}

                      <div className="col-md-3">

                          <label className="form-label fw-semibold">
                              Sort By
                          </label>

                          <select
                              className="form-select"
                              value={sortType}
                              onChange={(e) => {

                                  setSortType(e.target.value);

                                  sortServices(e.target.value);

                              }}
                          >

                              <option value="">
                                  Default
                              </option>

                              <option value="low-high">
                                  Price Low → High
                              </option>

                              <option value="high-low">
                                  Price High → Low
                              </option>

                          </select>

                      </div>

                  </div>  
                </div>

            </div>

            {/* AI SERVICE ASSISTANT */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <div className="d-flex align-items-center mb-3">

                        <div
                            className="d-flex align-items-center justify-content-center me-3"
                            style={{
                                width: "45px",
                                height: "45px",
                                borderRadius: "50%",
                                backgroundColor: "#e7f1ff",
                                fontSize: "22px"
                            }}
                        >
                            🤖
                        </div>

                        <div>

                            <h5 className="fw-bold mb-1">
                                AI Service Assistant
                            </h5>

                            <p className="text-muted mb-0">
                                Not sure which service you need?
                                Describe your problem and we'll recommend services.
                            </p>

                        </div>

                    </div>


                    <div className="row g-3 align-items-end">

                        <div className="col-md-9">

                            <label className="form-label fw-semibold">
                                Describe your problem
                            </label>

                            <textarea
                                className="form-control"
                                rows="2"
                                placeholder="Example: My AC is running but the room is not cooling..."
                                value={aiMessage}
                                onChange={(e) =>
                                    setAiMessage(e.target.value)
                                }
                            />

                        </div>


                        <div className="col-md-3">

                            <button
                                className="btn btn-primary w-100"
                                onClick={getAIRecommendations}
                                disabled={aiLoading}
                            >

                                {aiLoading
                                    ? "Finding Services..."
                                    : "✨ Find My Service"
                                }

                            </button>

                        </div>

                    </div>

                </div>

            </div>
            {/* AI RECOMMENDATIONS */}

            {aiRecommendations.length > 0 && (

                <div className="mb-4">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <div>

                            <h4 className="fw-bold mb-1">
                                ✨ Recommended Services
                            </h4>

                            {aiCategory && (
                                <p className="text-muted mb-0">
                                    Based on your requirement:{" "}
                                    <strong>{aiCategory}</strong>
                                </p>
                            )}

                        </div>

                    </div>


                    <div className="row">

                        {aiRecommendations.map((s) => (

                            <div
                                className="col-lg-4 col-md-6 mb-3"
                                key={s.id}
                            >

                                <div
                                    className="card border-0 shadow-sm h-100"
                                    style={{
                                        borderRadius: "15px",
                                        borderTop: "4px solid #0d6efd"
                                    }}
                                >

                                    <div className="card-body d-flex flex-column">

                                        <span
                                            className="badge bg-primary mb-3"
                                            style={{
                                                width: "fit-content"
                                            }}
                                        >
                                            {aiCategory}
                                        </span>


                                        <h5 className="fw-bold">
                                            {s.title}
                                        </h5>


                                        <div className="mb-2">

                                            <span className="text-warning fw-bold">

                                                ⭐{" "}
                                                {Number(
                                                    s.averageRating || 0
                                                ).toFixed(1)}

                                            </span>

                                            <span className="text-muted ms-2">

                                                ({s.reviewCount || 0} Reviews)

                                            </span>

                                        </div>


                                        <p
                                            className="text-muted"
                                            style={{
                                                minHeight: "55px"
                                            }}
                                        >
                                            {s.description}
                                        </p>


                                        <div className="mt-auto">

                                            <div className="d-flex justify-content-between align-items-center mb-3">

                                                <h5 className="text-success mb-0">
                                                    ₹{s.price}
                                                </h5>

                                                <small className="text-muted">
                                                    {s.bookingCount || 0} bookings
                                                </small>

                                            </div>


                                            <button
                                                className="btn btn-dark w-100"
                                                onClick={() =>
                                                    navigate(`/service/${s.id}`)
                                                }
                                            >
                                                View Details
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            )}

            {/* RESULT COUNT */}

            <div className="mb-3">

                <h6 className="text-muted">
                    {services.length} Services Found
                </h6>

            </div>

            {/* SERVICE CARDS */}

            <div className="row">

                {
                    services.map((s) => (

                        <div
                            className="col-lg-4 col-md-6 mb-4"
                            key={s.id}
                        >

                            <div
                                className="card border-0 shadow-sm h-100"
                                style={{
                                    borderRadius: "15px"
                                }}
                            >

                                <div className="card-body d-flex flex-column">

                                    <span
                                        className="badge bg-primary mb-3"
                                        style={{
                                            width: "fit-content"
                                        }}
                                    >
                                        {s.category}
                                    </span>

                                    <h5 className="fw-bold">
                                        {s.title}
                                    </h5>
                                    <div className="mb-2">
                                        <span className="text-warning fw-bold">
                                            ⭐ {s.averageRating.toFixed(1)}
                                        </span>

                                        <span className="text-muted ms-2">
                                            ({s.reviewCount} Reviews)
                                        </span>
                                    </div>

                                    <p
                                        className="text-muted"
                                        style={{
                                            minHeight: "50px"
                                        }}
                                    >
                                        {s.description}
                                    </p>

                                    <div className="mt-auto">

                                        <h4 className="text-success mb-3">
                                            ₹{s.price}
                                        </h4>

                                        <button
                                            className="btn btn-dark w-100"
                                            onClick={() =>
                                                navigate(`/service/${s.id}`)
                                            }
                                        >
                                            View Details
                                        </button>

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

export default Services;