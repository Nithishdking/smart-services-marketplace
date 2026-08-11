import React, { useEffect, useState } from "react";
import axios from "axios";

function ManageUsers() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    const [selectedUserId, setSelectedUserId] = useState(null);

    const [showDeactivateModal, setShowDeactivateModal] = useState(false);
    const [showActivateModal, setShowActivateModal] = useState(false);

    const [reason, setReason] = useState("");

    const [showHistoryModal, setShowHistoryModal] = useState(false);

    const [history, setHistory] = useState([]);

    useEffect(() => {

        getUsers();

    }, []);

    const getUsers = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/Admin/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    const deactivateUser = async () => {

        if (reason.trim() === "") {

            alert("Please enter a reason.");

            return;

        }

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Admin/deactivate-user/${selectedUserId}`,
                {
                    reason
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("User Deactivated Successfully");

            setShowDeactivateModal(false);

            setReason("");

            setSelectedUserId(null);

            getUsers();

        }
        catch (error) {

            console.log(error);

            alert(error.response?.data);

        }

    };

    const activateUser = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Admin/activate-user/${selectedUserId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("User Activated Successfully");

            setShowActivateModal(false);

            setSelectedUserId(null);

            getUsers();

        }
        catch (error) {

            console.log(error);

            alert(error.response?.data);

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
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container mt-4">

            <h2 className="mb-4">
                👤 User Management
            </h2>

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

                            <th>Registered</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            filteredUsers.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="text-center"
                                    >

                                        No Users Found

                                    </td>

                                </tr>

                                :

                                filteredUsers.map(user => (

                                    <tr key={user.id}>

                                        <td>{user.name}</td>

                                        <td>{user.email}</td>

                                        <td>{user.phoneNumber}</td>

                                        <td>
                                            {
                                                new Date(user.createdAt)
                                                    .toLocaleDateString("en-IN")
                                            }
                                        </td>

                                        <td>

                                            {
                                                user.isActive ?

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

                                                {
                                                    user.isActive ?

                                                        <button
                                                            className="btn btn-warning btn-sm"
                                                            onClick={() => {

                                                                setSelectedUserId(user.id);

                                                                setShowDeactivateModal(true);

                                                            }}
                                                        >
                                                            Deactivate
                                                        </button>

                                                        :

                                                        <button
                                                            className="btn btn-success btn-sm"
                                                            onClick={() => {

                                                                setSelectedUserId(user.id);

                                                                setShowActivateModal(true);

                                                            }}
                                                        >
                                                            Activate
                                                        </button>

                                                }

                                                <button
                                                    className="btn btn-info btn-sm text-white"
                                                    onClick={() => viewHistory(user.id)}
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

            </div>

            {/* Deactivate Modal */}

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
                                        onClick={deactivateUser}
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

                                        Activate User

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
                                        onClick={activateUser}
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

                    <div className="modal d-block" style={{ backgroundColor:"rgba(0,0,0,0.5)" }}>

                        <div className="modal-dialog modal-lg">

                            <div className="modal-content">

                                <div className="modal-header">

                                    <h5>

                                    User Status History

                                    </h5>

                                    <button className="btn-close" onClick={()=> setShowHistoryModal(false) } />

                                </div>

                                <div className="modal-body">

                                    {
                                    history.length===0 ?

                                    <div className="text-center">

                                    No History Found

                                    </div>
                                    :
                                    history.map((item,index)=>(

                                    <div key={index} className="border rounded p-3 mb-3" >

                                        <div className="d-flex justify-content-between">

                                            <h5>

                                            {
                                            item.status==="Activated"

                                            ?

                                            "✅ Activated"

                                            :

                                            "❌ Deactivated"

                                            }

                                            </h5>

                                            <small>

                                            {
                                            new Date(item.actionDate)
                                            .toLocaleString()
                                            }

                                            </small>

                                        </div>

                                        <hr/>

                                        <p>

                                        <strong>Reason :</strong>

                                        {" "}

                                        {
                                        item.reason || "-"

                                        }

                                        </p>

                                        <p>

                                        <strong>Action By :</strong>

                                        {" "}

                                        {
                                        item.adminName
                                        }

                                        </p>

                                    </div>

                                    ))

                                    }

                                </div>

                                <div className="modal-footer">

                                    <button
                                    className="btn btn-secondary"
                                    onClick={()=>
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

export default ManageUsers;