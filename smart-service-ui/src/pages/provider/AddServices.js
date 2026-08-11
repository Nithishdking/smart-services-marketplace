import React, {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddService(){
    const navigate = useNavigate();

    const [service, setService] = useState({
        title: "",
        category: "",
        price: "",
        description: ""
    });

    const handleChange = (e) =>{
        setService({
            ...service,
            [e.target.name]: e.target.value
        });
    };

    const addService = async (e) => {
        e.preventDefault();
        try{
            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:5247/api/Service/AddService",
                {
                    title: service.title,
                    category: service.category,
                    price: service.price,
                    description: service.description
                },
                {
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(
                "Service Added Successfully"
            );

            navigate("/my-services")
        }
        catch(error){
            console.log(error);

            alert("Failed to add")
        }
    };

    return (

        <div className="container mt-5">

            <div
                className="card shadow-lg border-0 p-4"
                style={{
                    maxWidth: "700px",
                    margin: "auto",
                    borderRadius: "15px"
                }}
            >

                <h2 className="text-center mb-4">
                    Add New Service
                </h2>

                <form onSubmit={addService}>

                    {/* TITLE */}

                    <div className="mb-3">

                        <label className="form-label">
                            Service Title
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={service.title}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    {/* CATEGORY */}

                    <div className="mb-3">

                        <label className="form-label">
                            Category
                        </label>

                        <select
                            className="form-select"
                            name="category"
                            value={service.category}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Category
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

                    {/* PRICE */}

                    <div className="mb-3">

                        <label className="form-label">
                            Price (₹)
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            name="price"
                            value={service.price}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    {/* DESCRIPTION */}

                    <div className="mb-3">

                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            className="form-control"
                            rows="4"
                            name="description"
                            value={service.description}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Add Service
                    </button>

                </form>

            </div>

        </div>

    );
}

export default AddService;

