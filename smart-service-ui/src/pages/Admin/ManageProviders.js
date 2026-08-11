import React, { useEffect, useState } from "react";
import axios from "axios";

function ManageProviders() {

    const [providers, setProviders] = useState([]);
    const [search, setSearch] = useState("");
    const [showViewModal, setShowViewModal] = useState(false);
    const [showServicesModal, setShowServicesModal] = useState(false);
    const [providerDetails, setProviderDetails] = useState(null);
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [history, setHistory] = useState([]);
    const [showDeactivateModal, setShowDeactivateModal] = useState(false);
    const [showActivateModal, setShowActivateModal] = useState(false);
    const [selectedProviderId, setSelectedProviderId] = useState(null);
    const [reason, setReason] = useState("");

    useEffect(() => {

        getProviders();

    }, []);

    const getProviders = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Admin/provider",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProviders(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    const filteredProviders = providers.filter(provider =>

        provider.name.toLowerCase().includes(search.toLowerCase()) ||

        provider.email.toLowerCase().includes(search.toLowerCase())

    );

    const viewProvider = async (id) => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `http://localhost:5247/api/Admin/provider/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProviderDetails(response.data);

            setShowViewModal(true);

        }
        catch (error) {

            console.log(error);

        }

    };

    const viewHistory = async (id) => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `http://localhost:5247/api/Admin/status-history/${id}`,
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

    const deactivateProvider = async () => {

        if (reason.trim() === "") {

            alert("Please enter a reason.");

            return;

        }

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Admin/deactivate-provider/${selectedProviderId}`,
                {
                    reason
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Provider Deactivated Successfully");

            setShowDeactivateModal(false);

            setReason("");

            getProviders();

        }
        catch (error) {

            console.log(error);

            alert(error.response?.data);

        }

    };

    const activateProvider = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Admin/activate-provider/${selectedProviderId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Provider Activated Successfully");

            setShowActivateModal(false);

            getProviders();

        }
        catch (error) {

            console.log(error);

            alert(error.response?.data);

        }

    };

    return (

        <div className="container mt-4">

            <div className="d-flex align-items-center mb-4">

                <h2 className="mb-0">

                    🛠 Provider Management

                </h2>

            </div>

            <input
                className="form-control mb-4"
                placeholder="Search by Name or Email..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            <div className="table-responsive">

                <table className="table table-bordered table-hover">

                    <thead className="table-dark">

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Phone</th>

                            <th>Services</th>

                            <th>Rating</th>

                            <th>Earnings</th>

                            <th>Registered</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredProviders.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="text-center"
                                    >

                                        No Providers Found

                                    </td>

                                </tr>

                                :

                                filteredProviders.map(provider => (

                                    <tr key={provider.id}>

                                        <td>

                                            {provider.name}

                                        </td>

                                        <td>

                                            {provider.email}

                                        </td>

                                        <td>

                                            {provider.phoneNumber}

                                        </td>

                                        <td>

                                            {provider.totalServices}

                                        </td>

                                        <td>

                                            ⭐ {provider.averageRating.toFixed(1)}

                                        </td>

                                        <td className="text-success fw-bold">

                                            ₹{provider.totalEarnings}

                                        </td>

                                        <td>

                                            {
                                                new Date(provider.createdAt)
                                                    .toLocaleDateString("en-IN")
                                            }

                                        </td>

                                        <td>

                                            {
                                                provider.isActive ?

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
                                                    onClick={() => viewProvider(provider.id)}
                                                >
                                                    View
                                                </button>

                                                {
                                                    provider.isActive ?

                                                        <button
                                                            className="btn btn-warning btn-sm"
                                                            onClick={() => {

                                                                setSelectedProviderId(provider.id);

                                                                setShowDeactivateModal(true);

                                                            }}
                                                        >
                                                            Deactivate
                                                        </button>

                                                        :

                                                        <button
                                                            className="btn btn-success btn-sm"
                                                            onClick={() => {

                                                                setSelectedProviderId(provider.id);

                                                                setShowActivateModal(true);

                                                            }}
                                                        >
                                                            Activate
                                                        </button>

                                                }

                                                <button
                                                    className="btn btn-info btn-sm text-white"
                                                    onClick={() => viewHistory(provider.id)}
                                                >
                                                    History
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>
                {
                    showViewModal && providerDetails && (

                        <div className="modal d-block" style={{backgroundColor:"rgba(0,0,0,0.5)"}}>

                            <div className="modal-dialog modal-lg">

                                <div className="modal-content">

                                    <div className="modal-header bg-primary text-white">

                                        <h4>

                                            Provider Details

                                        </h4>

                                        <button className="btn-close btn-close-white" onClick={ ()=> setShowViewModal(false) } />

                                    </div>

                                    <div className="modal-body">

                                        <div className="row">

                                            <div className="col-md-6">

                                                <p><strong>Name :</strong> {providerDetails.name}</p>

                                                <p><strong>Email :</strong> {providerDetails.email}</p>

                                                <p><strong>Phone :</strong> {providerDetails.phoneNumber}</p>

                                                <p>

                                                <strong>Joined :</strong>

                                                {" "}

                                                {
                                                new Date(providerDetails.createdAt)
                                                .toLocaleDateString("en-IN")
                                                }

                                                </p>

                                            </div>

                                            <div className="col-md-6">

                                                <p>

                                                    <strong>Status :</strong>

                                                    {
                                                    providerDetails.isActive ?

                                                    <span className="badge bg-success ms-2">

                                                    Active

                                                    </span>

                                                    :

                                                    <span className="badge bg-danger ms-2">

                                                    Inactive

                                                    </span>

                                                    }

                                                </p>

                                                <p>

                                                    <strong>Total Services :</strong>

                                                    {" "}

                                                    {providerDetails.totalServices}

                                                </p>

                                                <p>

                                                    <strong>Completed Jobs :</strong>

                                                    {" "}

                                                    {providerDetails.completedBookings}

                                                </p>

                                                <p>

                                                    <strong>Cancelled Jobs :</strong>

                                                    {" "}

                                                    {providerDetails.cancelledBookings}

                                                </p>

                                            </div>

                                        </div>

                                        <hr/>

                                        <div className="row">

                                            <div className="col-md-6">

                                                <h5>

                                                ⭐ Average Rating

                                                </h5>

                                                <h3 className="text-warning">

                                                {(providerDetails.averageRatings ?? 0).toFixed(1)}

                                                </h3>

                                            </div>

                                            <div className="col-md-6">

                                                <h5>

                                                💰 Total Earnings

                                                </h5>

                                                <h3 className="text-success">

                                                ₹{providerDetails.totalEarnings ?? 0}

                                                </h3>

                                            </div>

                                        </div>

                                        <hr/>

                                        <h5>

                                        Services

                                        </h5>

                                        <div className="d-flex flex-wrap gap-2">

                                            {(providerDetails.services ?? [])
                                                .slice(0, 8)
                                                .map((service, index) => (

                                                    <span
                                                        key={index}
                                                        className="badge bg-primary p-2"
                                                    >
                                                        {service}
                                                    </span>

                                                ))}

                                            {(providerDetails.services?.length ?? 0) > 8 && (

                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => setShowServicesModal(true)}
                                                >
                                                    +{providerDetails.services.length - 8} More
                                                </button>

                                            )}

                                        </div>
                                    </div>

                                    <div className="modal-footer">

                                        <button
                                        className="btn btn-secondary"
                                        onClick={()=>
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
                    showServicesModal && (

                        <div
                            className="modal d-block"
                            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                        >
                            <div className="modal-dialog modal-lg">

                                <div className="modal-content">

                                    <div className="modal-header">

                                        <h4>All Services</h4>

                                        <button
                                            className="btn-close"
                                            onClick={() =>
                                                setShowServicesModal(false)
                                            }
                                        />

                                    </div>

                                    <div
                                        className="modal-body"
                                        style={{
                                            maxHeight: "400px",
                                            overflowY: "auto"
                                        }}
                                    >

                                        <div className="row">

                                            {
                                                providerDetails.services.map((service, index) => (

                                                    <div
                                                        className="col-md-6 mb-2"
                                                        key={index}
                                                    >

                                                        <div className="border rounded p-2">

                                                            ✔ {service}

                                                        </div>

                                                    </div>

                                                ))
                                            }

                                        </div>

                                    </div>

                                    <div className="modal-footer">

                                        <button
                                            className="btn btn-secondary"
                                            onClick={() =>
                                                setShowServicesModal(false)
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

                                        Deactivate User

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
                                        onClick={deactivateProvider}
                                    >
                                        Deactivate
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

            {/* Activate Modal */}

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

                                        Activate Provider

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
                                        onClick={activateProvider}
                                    >
                                        Activate
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

            </div>

        </div>

    );

}

export default ManageProviders;