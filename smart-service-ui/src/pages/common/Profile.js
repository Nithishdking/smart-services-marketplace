import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

function Profile() {

    const [profile, setProfile] = useState({});
    const [previewImage, setPreviewImage] = useState(null);

    const fileInputRef = useRef();

    useEffect(() => {
        getProfile();
    }, []);

    const role = localStorage.getItem("role");

    const getProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5247/api/UserProvider/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("PROFILE DATA:", response.data);

            setProfile(response.data);

        }
        catch (error) {

            console.log(error);

        }
    };

    const handleChange = (e) => {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });

    };

    const updateProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                "http://localhost:5247/api/UserProvider/update-profile",
                profile,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Profile Updated Successfully");

        }
        catch (error) {

            console.log(error);

            alert("Failed to update profile");

        }

    };

    const openFilePicker = () => {

        fileInputRef.current.click();

    };

    const handleImageChange = async (e) => {

        const file = e.target.files[0];

        if (!file)
            return;

        setPreviewImage(
            URL.createObjectURL(file)
        );

        const confirmUpload =
            window.confirm(
                "Upload this image?"
            );

        if (!confirmUpload)
            return;

        try {

            const token =
                localStorage.getItem("token");

            const formData =
                new FormData();

            formData.append(
                "file",
                file
            );

            const response =
                await axios.post(
                    "http://localhost:5247/api/UserProvider/upload-profile-image",
                    formData,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                            "Content-Type":
                                "multipart/form-data"
                        }
                    }
                );

            setProfile({
                ...profile,
                profileImage:
                    response.data.imageUrl
            });

            alert(
                "Profile image updated successfully"
            );

        }
        catch (error) {

            console.log(error);

            alert(
                "Failed to upload image"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div
                className="card shadow-lg border-0 p-4"
                style={{
                    maxWidth: "850px",
                    margin: "auto",
                    borderRadius: "20px"
                }}
            >

                <h2 className="text-center mb-4">
                    My Profile
                </h2>

                {/* PROFILE IMAGE */}

                <div className="text-center mb-4">

                    <div
                        style={{
                            position: "relative",
                            display: "inline-block"
                        }}
                    >

                        <img
                            src={
                                previewImage
                                    ? previewImage
                                    : profile.profileImage
                                        ? `http://localhost:5247${profile.profileImage}`
                                        : "https://ui-avatars.com/api/?name=User&size=200"
                            }
                            alt="Profile"
                            style={{
                                width: "180px",
                                height: "180px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                border: "5px solid #ddd"
                            }}
                        />

                        <button
                            className="btn btn-primary"
                            style={{
                                position: "absolute",
                                bottom: "10px",
                                right: "10px",
                                borderRadius: "50%",
                                width: "45px",
                                height: "45px"
                            }}
                            onClick={openFilePicker}
                        >
                            +
                        </button>

                        <input
                            type="file"
                            hidden
                            ref={fileInputRef}
                            onChange={handleImageChange}
                        />

                    </div>

                </div>

                {/* PROVIDER STATS */}

                {
                    profile.role === "Provider" && (

                        <div className="row mb-4">

                            <div className="col-md-4">

                                <div className="card text-center shadow-sm">

                                    <div className="card-body">

                                        <h4>
                                            {profile.totalServices || 0}
                                        </h4>

                                        <small>
                                            Services
                                        </small>

                                    </div>

                                </div>

                            </div>

                            <div className="col-md-4">

                                <div className="card text-center shadow-sm">

                                    <div className="card-body">

                                        <h4>
                                            {profile.completedJobs || 0}
                                        </h4>

                                        <small>
                                            Completed Jobs
                                        </small>

                                    </div>

                                </div>

                            </div>

                            <div className="col-md-4">

                                <div className="card text-center shadow-sm">

                                    <div className="card-body">

                                        <h4>
                                            ₹{profile.totalEarnings || 0}
                                        </h4>

                                        <small>
                                            Earnings
                                        </small>

                                    </div>

                                </div>

                            </div>

                        </div>

                    )
                }

                {/* NAME */}

                <div className="mb-3">

                    <label className="form-label">
                        Name
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={profile.name || ""}
                        onChange={handleChange}
                    />

                </div>

                {/* EMAIL */}

                <div className="mb-3">

                    <label className="form-label">
                        Email
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={profile.email || ""}
                        disabled
                    />

                </div>

                {/* ROLE */}

                <div className="mb-3">

                    <label className="form-label">
                        Role
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={role || ""}
                        disabled
                    />

                </div>

                {/* PHONE */}

                <div className="mb-3">

                    <label className="form-label">
                        Phone Number
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        name="phoneNumber"
                        value={profile.phoneNumber || ""}
                        onChange={handleChange}
                    />

                </div>

                {/* ADDRESS */}

                <div className="mb-3">

                    <label className="form-label">
                        Address
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        name="address"
                        value={profile.address || ""}
                        onChange={handleChange}
                    />

                </div>

                {/* PROVIDER ONLY */}

                {
                    role === "Provider" && (

                        <>

                            <div className="mb-3">

                                <label className="form-label">
                                    Experience
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="experience"
                                    value={profile.experience || ""}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">
                                    Bio
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    name="bio"
                                    value={profile.bio || ""}
                                    onChange={handleChange}
                                />

                            </div>

                        </>

                    )
                }

                <button
                    className="btn btn-success w-100 mt-3"
                    onClick={updateProfile}
                >
                    Update Profile
                </button>

            </div>

        </div>

    );

}

export default Profile;