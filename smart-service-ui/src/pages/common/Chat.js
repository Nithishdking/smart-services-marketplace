import React, { useEffect, useState, useCallback, useRef } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Chats() {

    const { bookingId } = useParams();
    
    const [messages, setMessages] = useState([]);
    const [messageText, setMessageText] = useState("");
    const currentUserId = Number(localStorage.getItem("userId"));

    
    const messagesEndRef = useRef(null);
    

    const getMessages = useCallback(async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(
                    `http://localhost:5247/api/Chat/${bookingId}`,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setMessages(response.data);

        }
        catch(error) {

            console.log(error);

        }

    }, [bookingId]);

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    useEffect(() => {

        getMessages();

        markMessagesAsSeen();

        const interval = setInterval(() => {

            getMessages();

            markMessagesAsSeen();

        }, 5000);

        return () => clearInterval(interval);

    }, [getMessages]);

    const sendMessage = async () => {

        if (!messageText.trim())
            return;

        try {

            const token = localStorage.getItem("token");

            

            await axios.post(
                "http://localhost:5247/api/Chat/send",
                {
                    bookingId,
                    messageText
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setMessageText("");

            getMessages();

        }
        catch (error) {

            console.log(error);

        }

        console.log("Current User:", currentUserId);
        console.log(messages);

    };

    const markMessagesAsSeen = async () => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:5247/api/Chat/${bookingId}/seen`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h4 className="mb-0">
                        💬 Chat
                    </h4>

                </div>

                <div
                    className="card-body"
                    style={{
                        height: "500px",
                        overflowY: "auto",
                        background: "#f5f5f5"
                    }}
                >

                    {
                        messages.length === 0 && (

                            <div className="text-center text-muted">

                                No messages yet

                            </div>

                        )
                    }

                    {
                        messages.map((message, index) => (

                            <div
                                key={index}
                                className={`d-flex mb-3 ${
                                    message.senderId === currentUserId
                                        ? "justify-content-end"
                                        : "justify-content-start"
                                }`}
                            >
                                <div
                                    style={{
                                        maxWidth: "65%",
                                        padding: "12px 16px",
                                        borderRadius:
                                            message.senderId === currentUserId
                                                ? "18px 18px 4px 18px"
                                                : "18px 18px 18px 4px",

                                        background:
                                            message.senderId === currentUserId
                                                ? "#0d6efd"
                                                : "#ffffff",

                                        color:
                                            message.senderId === currentUserId
                                                ? "white"
                                                : "black",

                                        boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                                    }}
                                >
                                    <div>
                                        {message.messageText}
                                    </div>

                                    <div
                                        className={
                                            message.senderId === currentUserId
                                                ? "text-end mt-2"
                                                : "mt-2"
                                        }
                                    >
                                        <small
                                            style={{
                                                color:
                                                    message.senderId === currentUserId
                                                        ? "#d8e8ff"
                                                        : "#888"
                                            }}
                                        >
                                            {new Date(message.sentAt).toLocaleTimeString("en-IN", {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                                hour12: true
                                            })}
                                        </small>

                                        {
                                            message.senderId === currentUserId && (
                                                <small
                                                    className="ms-2"
                                                    style={{
                                                        color:
                                                            message.IsSeen
                                                                ? "#00ff88"
                                                                : "#d8e8ff"
                                                    }}
                                                >
                                                    {message.IsSeen ? "✓✓ Seen" : "✓ Sent"}
                                                </small>
                                            )
                                        }

                                    
                                    </div>
                                </div>
                            </div>

                        ))
                    }
                    <div ref={messagesEndRef}></div>
                </div>

                <div className="card-footer">

                    <div className="d-flex">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Type a message..."
                            value={messageText}
                            onChange={(e) =>
                                setMessageText(e.target.value)
                            }
                            onKeyDown={(e) => {

                                if (e.key === "Enter") {

                                    sendMessage();

                                }

                            }}
                        />

                        <button
                            className="btn btn-primary ms-2"
                            onClick={sendMessage}
                            disabled={!messageText.trim()}
                        >
                            Send
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Chats;