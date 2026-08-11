import React, { useEffect, useState } from "react";
import axios from "axios";

function ManageServices() {

    const [services, setServices] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");
    const [showViewModal, setShowViewModal] = useState(false);
    const [serviceDetails, setServiceDetails] = useState(null);
    const [showDeactivateModal, setShowDeactivateModal] = useState(false);
    const [showActivateModal, setShowActivateModal] = useState(false);
    const [selectedServiceId, setSelectedServiceId] = useState(null);
    const [reason, setReason] = useState("");
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [history, setHistory] = useState([]);

    useEffect(() => {

        getServices();

    }, []);

    const getServices = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Admin/services",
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

            alert("Failed to load services.");

        }

    };

    const filteredServices = services.filter(service => {

        const matchSearch =
            service.title.toLowerCase().includes(search.toLowerCase()) ||
            service.providerName.toLowerCase().includes(search.toLowerCase());

        const matchCategory =
            category === "All" ||
            service.category === category;

        const matchStatus =
            status === "All" ||
            (status === "Active" && service.isActive) ||
            (status === "Inactive" && !service.isActive);

        return matchSearch && matchCategory && matchStatus;

    });

    const viewService = async (id) => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `http://localhost:5247/api/Admin/service/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setServiceDetails(response.data);

            setShowViewModal(true);

        }
        catch (error) {

            console.log(error);

        }

    };

    const deactivateService = async () => {

        if (reason.trim() === "") {
            alert("Please enter a reason.");
            return;
        }

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Admin/deactivate-service/${selectedServiceId}`,
                {
                    reason
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Service deactivated successfully.");

            setShowDeactivateModal(false);
            setReason("");
            getServices();

        } catch (error) {

            console.log(error);
            alert(error.response?.data || "Something went wrong.");

        }

    };

    const activateService = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Admin/activate-service/${selectedServiceId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Service activated successfully.");

            setShowActivateModal(false);

            getServices();

        } catch (error) {

            console.log(error);
            alert(error.response?.data || "Something went wrong.");

        }

    };

    const viewHistory = async (id) => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `http://localhost:5247/api/Admin/service-history/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setHistory(response.data);

            setShowHistoryModal(true);

        }
        catch (error) {

            console.log(error);

        }

    };

    const categories = [
        "All",
        ...new Set(services.map(s => s.category))
    ];

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                🛠 Service Management
            </h2>

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        className="form-control"
                        placeholder="Search Service / Provider"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                    >

                        {
                            categories.map(cat => (

                                <option
                                    key={cat}
                                    value={cat}
                                >

                                    {cat}

                                </option>

                            ))
                        }

                    </select>

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                    >

                        <option>All</option>

                        <option>Active</option>

                        <option>Inactive</option>

                    </select>

                </div>

            </div>

            <div className="table-responsive">

                <table className="table table-bordered table-hover">

                    <thead className="table-dark">

                        <tr>

                            <th>Service</th>

                            <th>Provider</th>

                            <th>Category</th>

                            <th>Price</th>

                            <th>Bookings</th>

                            <th>Rating</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            filteredServices.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center"
                                    >

                                        No Services Found

                                    </td>

                                </tr>

                                :

                                filteredServices.map(service => (

                                    <tr key={service.id}>

                                        <td>

                                            {service.title}

                                        </td>

                                        <td>

                                            {service.providerName}

                                        </td>

                                        <td>

                                            {service.category}

                                        </td>

                                        <td>

                                            ₹{service.price}

                                        </td>

                                        <td>

                                            {service.totalBookings}

                                        </td>

                                        <td>

                                            ⭐ {(service.averageRating ?? 0).toFixed(1)}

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

                                        <td>

                                            <div className="d-flex gap-2">

                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => viewService(service.id)}
                                                >
                                                    View
                                                </button>

                                                {
                                                    service.isActive ?

                                                    <button
                                                        className="btn btn-warning btn-sm"
                                                        onClick={() => {
                                                            setSelectedServiceId(service.id);
                                                            setShowDeactivateModal(true);
                                                        }}
                                                    >
                                                        Deactivate
                                                    </button>

                                                    :

                                                    <button
                                                        className="btn btn-success btn-sm"
                                                        onClick={() => {
                                                            setSelectedServiceId(service.id);
                                                            setShowActivateModal(true);
                                                        }}
                                                    >
                                                        Activate
                                                    </button>


                                                }

                                                <button
                                                    className="btn btn-info btn-sm text-white"
                                                     onClick={() => viewHistory(service.id)}
                                                >
                                                    History
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                )
                            )

                        }

                    </tbody>

                </table>

            </div>
            {
                showViewModal && serviceDetails && (

                    <div
                        className="modal d-block"
                        style={{
                            backgroundColor: "rgba(0,0,0,0.5)"
                        }}
                    >

                        <div className="modal-dialog modal-lg">

                            <div className="modal-content">

                                <div className="modal-header bg-primary text-white">

                                    <h4>Service Details</h4>

                                    <button
                                        className="btn-close btn-close-white"
                                        onClick={() =>
                                            setShowViewModal(false)
                                        }
                                    />

                                </div>

                                <div className="modal-body">

                                    <div className="row">

                                        <div className="col-md-6">

                                            <p>
                                                <strong>Title :</strong>{" "}
                                                {serviceDetails.title}
                                            </p>

                                            <p>
                                                <strong>Category :</strong>{" "}
                                                {serviceDetails.category}
                                            </p>

                                            <p>
                                                <strong>Price :</strong>{" "}
                                                ₹{serviceDetails.price}
                                            </p>

                                            <p>
                                                <strong>Status :</strong>{" "}

                                                {
                                                    serviceDetails.isActive ?

                                                        <span className="badge bg-success">
                                                            Active
                                                        </span>

                                                        :

                                                        <span className="badge bg-danger">
                                                            Inactive
                                                        </span>

                                                }

                                            </p>

                                        </div>

                                        <div className="col-md-6">

                                            <p>
                                                <strong>Provider :</strong>{" "}
                                                {serviceDetails.providerName}
                                            </p>

                                            <p>
                                                <strong>Email :</strong>{" "}
                                                {serviceDetails.providerEmail}
                                            </p>

                                            <p>
                                                <strong>Phone :</strong>{" "}
                                                {serviceDetails.providerPhone}
                                            </p>

                                        </div>

                                    </div>

                                    <hr />

                                    <h5>Description</h5>

                                    <p>
                                        {serviceDetails.description}
                                    </p>

                                    <hr />

                                    <div className="row">

                                        <div className="col-md-3">

                                            <div className="card">

                                                <div className="card-body text-center">

                                                    <h6>Total Bookings</h6>

                                                    <h4>

                                                        {serviceDetails.totalBookings}

                                                    </h4>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="col-md-3">

                                            <div className="card">

                                                <div className="card-body text-center">

                                                    <h6>Completed</h6>

                                                    <h4>

                                                        {serviceDetails.completedBooking}

                                                    </h4>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="col-md-3">

                                            <div className="card">

                                                <div className="card-body text-center">

                                                    <h6>Cancelled</h6>

                                                    <h4>

                                                        {serviceDetails.cancelledBooking}

                                                    </h4>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="col-md-3">

                                            <div className="card">

                                                <div className="card-body text-center">

                                                    <h6>Rating</h6>

                                                    <h4>

                                                        ⭐ {(serviceDetails.averageRating ?? 0).toFixed(1)}

                                                    </h4>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                                <div className="modal-footer">

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowViewModal(false)
                                        }
                                    >
                                        Close
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

            {
                showDeactivateModal && (

                    <div
                        className="modal d-block"
                        style={{
                            backgroundColor: "rgba(0,0,0,0.5)"
                        }}
                    >

                        <div className="modal-dialog">

                            <div className="modal-content">

                                <div className="modal-header">

                                    <h5 className="modal-title">

                                        Deactivate Service

                                    </h5>

                                    <button
                                        className="btn-close"
                                        onClick={() => {

                                            setShowDeactivateModal(false);

                                            setReason("");

                                        }}
                                    />

                                </div>

                                <div className="modal-body">

                                    <label className="form-label">

                                        Reason

                                    </label>

                                    <textarea
                                        rows="4"
                                        className="form-control"
                                        placeholder="Enter reason..."
                                        value={reason}
                                        onChange={(e) =>
                                            setReason(e.target.value)
                                        }
                                    />

                                </div>

                                <div className="modal-footer">

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => {

                                            setShowDeactivateModal(false);

                                            setReason("");

                                        }}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        onClick={deactivateService}
                                    >
                                        Deactivate
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

            {
                showActivateModal && (

                    <div
                        className="modal d-block"
                        style={{
                            backgroundColor: "rgba(0,0,0,0.5)"
                        }}
                    >

                        <div className="modal-dialog">

                            <div className="modal-content">

                                <div className="modal-header">

                                    <h5 className="modal-title">

                                        Activate Service

                                    </h5>

                                    <button
                                        className="btn-close"
                                        onClick={() =>
                                            setShowActivateModal(false)
                                        }
                                    />

                                </div>

                                <div className="modal-body">

                                    Are you sure you want to activate this user?

                                </div>

                                <div className="modal-footer">

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowActivateModal(false)
                                        }
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="btn btn-success"
                                        onClick={activateService}
                                    >
                                        Activate
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }
            {
                    showHistoryModal && (

                        <div
                            className="modal d-block"
                            style={{
                                backgroundColor: "rgba(0,0,0,0.5)"
                            }}
                        >

                            <div className="modal-dialog modal-lg">

                                <div className="modal-content">

                                    <div className="modal-header bg-info text-white">

                                        <h4>
                                            Status History
                                        </h4>

                                        <button
                                            className="btn-close btn-close-white"
                                            onClick={() =>
                                                setShowHistoryModal(false)
                                            }
                                        />

                                    </div>

                                    <div className="modal-body">

                                        {
                                            history.length === 0 ? (

                                                <div className="alert alert-info">
                                                    No Status History Found.
                                                </div>

                                            ) : (

                                                history.map((item, index) => (

                                                    <div
                                                        key={index}
                                                        className="card mb-3 shadow-sm"
                                                    >

                                                        <div className="card-body">

                                                            <div className="d-flex justify-content-between align-items-center">

                                                                <h5 className="mb-0">

                                                                    {
                                                                        item.status === "Activated" ? (

                                                                            <span className="text-success">
                                                                                ✅ Activated
                                                                            </span>

                                                                        ) : (

                                                                            <span className="text-danger">
                                                                                ❌ Deactivated
                                                                            </span>

                                                                        )
                                                                    }

                                                                </h5>

                                                                <small className="text-muted">

                                                                    {
                                                                        new Date(item.actionDate)
                                                                            .toLocaleString("en-IN")
                                                                    }

                                                                </small>

                                                            </div>

                                                            <hr />

                                                            <p className="mb-2">

                                                                <strong>Reason :</strong>{" "}

                                                                {
                                                                    item.reason || "-"
                                                                }

                                                            </p>

                                                            <p className="mb-0">

                                                                <strong>Action By :</strong>{" "}

                                                                {
                                                                    item.adminName
                                                                }

                                                            </p>

                                                        </div>

                                                    </div>

                                                ))

                                            )
                                        }

                                    </div>

                                    <div className="modal-footer">

                                        <button
                                            className="btn btn-secondary"
                                            onClick={() =>
                                                setShowHistoryModal(false)
                                            }
                                        >
                                            Close
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    )
                }

        </div>

    );

}

export default ManageServices;