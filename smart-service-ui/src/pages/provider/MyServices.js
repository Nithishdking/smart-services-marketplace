import React, { useEffect, useState } from "react";
import axios from "axios";

function MyServices() {

    const [services, setServices] = useState([]);

    const [showEditModal, setShowEditModal] =
        useState(false);

    const [selectedService, setSelectedService] =
        useState(null);

    useEffect(() => {
        getServices();
    }, []);

    // ==========================
    // GET MY SERVICES
    // ==========================

    const getServices = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(
                    "http://localhost:5247/api/Service/my-services",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setServices(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    // ==========================
    // DELETE SERVICE
    // ==========================

    const deleteService = async (id) => {

        const confirmDelete =
            window.confirm(
                "Delete this service?"
            );

        if (!confirmDelete)
            return;

        try {

            const token =
                localStorage.getItem("token");

            await axios.delete(
                `http://localhost:5247/api/Service/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert(
                "Service Deleted Successfully"
            );

            getServices();

        }
        catch (error) {

            console.log(error);

            alert(
                "Delete Failed"
            );

        }

    };

    // ==========================
    // OPEN EDIT MODAL
    // ==========================

    const openEditModal = (service) => {

        setSelectedService(service);

        setShowEditModal(true);

    };

    // ==========================
    // UPDATE SERVICE
    // ==========================

    const updateService = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Service/update/${selectedService.id}`,
                selectedService,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert(
                "Service Updated Successfully"
            );

            setShowEditModal(false);

            getServices();

        }
        catch (error) {

            console.log(error);

            alert(
                "Update Failed"
            );

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                My Services
            </h2>

            <div className="row">

                {
                    services.map((service) => (

                        <div
                            className="col-md-4"
                            key={service.id}
                        >

                            <div className="card shadow mb-3 border-0">

                                <div className="card-body">

                                    <h5>
                                        {service.title}
                                    </h5>

                                    <p>
                                        <strong>
                                            Category:
                                        </strong>
                                        {" "}
                                        {service.category}
                                    </p>

                                    <p>
                                        <strong>
                                            Price:
                                        </strong>
                                        {" "}
                                        ₹{service.price}
                                    </p>

                                    <p>
                                        <strong>
                                            Description:
                                        </strong>
                                        <br />
                                        {service.description}
                                    </p>

                                    <div className="d-flex gap-2">

                                        <button
                                            className="btn btn-warning"
                                            onClick={() =>
                                                openEditModal(
                                                    service
                                                )
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger"
                                            onClick={() =>
                                                deleteService(
                                                    service.id
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

            {/* ==========================
                EDIT MODAL
            ========================== */}

            {
                showEditModal &&
                selectedService && (

                    <div
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background:
                                "rgba(0,0,0,0.5)",
                            display: "flex",
                            justifyContent:
                                "center",
                            alignItems:
                                "center",
                            zIndex: 999
                        }}
                    >

                        <div
                            className="bg-white p-4 rounded shadow"
                            style={{
                                width: "500px"
                            }}
                        >

                            <h4 className="mb-3">
                                Edit Service
                            </h4>

                            <input
                                className="form-control mb-2"
                                value={
                                    selectedService.title
                                }
                                onChange={(e) =>
                                    setSelectedService({
                                        ...selectedService,
                                        title:
                                            e.target.value
                                    })
                                }
                            />

                            <input
                                className="form-control mb-2"
                                value={
                                    selectedService.category
                                }
                                onChange={(e) =>
                                    setSelectedService({
                                        ...selectedService,
                                        category:
                                            e.target.value
                                    })
                                }
                            />

                            <input
                                type="number"
                                className="form-control mb-2"
                                value={
                                    selectedService.price
                                }
                                onChange={(e) =>
                                    setSelectedService({
                                        ...selectedService,
                                        price:
                                            e.target.value
                                    })
                                }
                            />

                            <textarea
                                rows="4"
                                className="form-control mb-3"
                                value={
                                    selectedService.description
                                }
                                onChange={(e) =>
                                    setSelectedService({
                                        ...selectedService,
                                        description:
                                            e.target.value
                                    })
                                }
                            />

                            <div className="d-flex justify-content-end gap-2">

                                <button
                                    className="btn btn-secondary"
                                    onClick={() =>
                                        setShowEditModal(false)
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    className="btn btn-success"
                                    onClick={updateService}
                                >
                                    Update
                                </button>

                            </div>

                        </div>

                    </div>

                )
            }

        </div>

    );
}

export default MyServices;