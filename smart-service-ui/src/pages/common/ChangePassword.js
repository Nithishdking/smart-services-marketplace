import React, { useState } from "react";
import axios from "axios";

function ChangePassword() {

    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const changePassword = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.put(
                "http://localhost:5247/api/UserProvider/change-password",
                form,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        }
        catch (error) {

            alert(
                error.response?.data ||
                "Failed to change password"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div
                className="card shadow p-4"
                style={{
                    maxWidth: "500px",
                    margin: "auto"
                }}
            >

                <h3 className="mb-4">
                    Change Password
                </h3>

                <div className="mb-3">

                    <input
                        type="password"
                        name="currentPassword"
                        className="form-control"
                        placeholder="Current Password"
                        value={form.currentPassword}
                        onChange={handleChange}
                    />

                </div>

                <div className="mb-3">

                    <input
                        type="password"
                        name="newPassword"
                        className="form-control"
                        placeholder="New Password"
                        value={form.newPassword}
                        onChange={handleChange}
                    />

                </div>

                <div className="mb-3">

                    <input
                        type="password"
                        name="confirmPassword"
                        className="form-control"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                    />

                </div>

                <button
                    className="btn btn-primary w-100"
                    onClick={changePassword}
                >
                    Change Password
                </button>

            </div>

        </div>
    );
}

export default ChangePassword;