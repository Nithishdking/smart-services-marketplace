import React, { useEffect, useRef, useState } from "react";
import "./Chatbot.css";

const API_URL = "https://localhost:7089/api/Chatbot/chat";

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);

    const [messages, setMessages] = useState([
        {
            type: "bot",
            text: "Hi! 👋 I'm the Smart Services Assistant. How can I help you?"
        }
    ]);

    const [question, setQuestion] = useState("");

    const [sessionId, setSessionId] = useState(null);

    const [loading, setLoading] = useState(false);

    const [userType, setUserType] = useState("Guest");

    const [guestDetails, setGuestDetails] = useState({
        name: "",
        mobile: "",
        email: ""
    });

    const getToken = () => {

        return (
            localStorage.getItem("token") ||
            localStorage.getItem("jwtToken") ||
            localStorage.getItem("accessToken")
        );
    };


    const messagesEndRef = useRef(null);

    const authTokenRef = useRef(getToken());

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    useEffect(() => {

        const role = getUserRole();

        setUserType(role);

    }, [isOpen]);

    
   const getUserRole = () => {

        const token = getToken();

        if (!token) {
            return "Guest";
        }

        try {

            const payload = JSON.parse(
                atob(token.split(".")[1])
            );

            const role =
                payload[
                    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
                ] ||
                payload.role;

            if (role === "Provider") {
                return "Provider";
            }

            if (role === "User") {
                return "User";
            }

            return "Guest";

        } catch (error) {

            console.error("Unable to read user role:", error);

            return "Guest";
        }
    };

    useEffect(() => {

        const currentToken = getToken();

        // Authentication state changed
        if (authTokenRef.current !== currentToken) {

            authTokenRef.current = currentToken;

            // Clear old conversation
            setMessages([
                {
                    type: "bot",
                    text: "Hi! 👋 I'm the Smart Services Assistant. How can I help you?"
                }
            ]);

            // Important: don't reuse guest session
            setSessionId(null);

            // Clear question
            setQuestion("");

            // Clear guest information
            setGuestDetails({
                name: "",
                mobile: "",
                email: ""
            });

            // Set correct role
            if (!currentToken) {
                setUserType("Guest");
            }
        }

    }, [isOpen]);

    const sendMessage = async () => {

        const trimmedQuestion = question.trim();

        if (!trimmedQuestion) {
            return;
        }

        const token = getToken();

        const isLoggedIn = !!token;

        if (!isLoggedIn && !sessionId) {

            if (!guestDetails.name.trim()) {
                alert("Please enter your name.");
                return;
            }

            if (
                !guestDetails.mobile.trim() &&
                !guestDetails.email.trim()
            ) {
                alert(
                    "Please enter your mobile number or email."
                );
                return;
            }
        }


        setMessages((previous) => [
            ...previous,
            {
                type: "user",
                text: trimmedQuestion
            }
        ]);

        setQuestion("");

        setLoading(true);

        try {

            const requestBody = {
                question: trimmedQuestion
            };

            if (sessionId) {
                requestBody.sessionId = sessionId;
            }

            if (!isLoggedIn && !sessionId) {

                requestBody.guestName =
                    guestDetails.name.trim();

                requestBody.guestMobile =
                    guestDetails.mobile.trim();

                requestBody.guestEmail =
                    guestDetails.email.trim();
            }

            const headers = {
                "Content-Type": "application/json",
                "Accept": "*/*"
            };

            if (token) {
                headers["Authorization"] =
                    `Bearer ${token}`;
            }

            const response = await fetch(
                API_URL,
                {
                    method: "POST",
                    headers: headers,
                    body: JSON.stringify(requestBody)
                }
            );

            if (!response.ok) {

                const errorText =
                    await response.text();

                throw new Error(
                    errorText ||
                    "Unable to get chatbot response."
                );
            }

            const data =
                await response.json();

            if (data.sessionId) {
                setSessionId(data.sessionId);
            }

            setMessages((previous) => [
                ...previous,
                {
                    type: "bot",
                    text:
                        data.answer ||
                        "Sorry, I could not find an answer."
                }
            ]);

        } catch (error) {

            console.error(
                "Chatbot error:",
                error
            );

            setMessages((previous) => [
                ...previous,
                {
                    type: "bot",
                    text:
                        "Sorry, something went wrong. Please try again."
                }
            ]);

        } finally {

            setLoading(false);
        }
    };

    const handleKeyDown = (event) => {

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {
            event.preventDefault();

            sendMessage();
        }
    };

    const clearChat = () => {

        setMessages([
            {
                type: "bot",
                text:
                    "Hi! 👋 I'm the Smart Services Assistant. How can I help you?"
            }
        ]);

        setQuestion("");

        setSessionId(null);
    };

    const suggestedQuestions = {

        Guest: [
            "What is Smart Services?",
            "How can I register?",
            "How can I find a service?",
            "How can I become a Provider?"
        ],

        User: [
            "How can I book a service?",
            "How can I cancel my booking?",
            "How can I pay for a service?",
            "How can I contact a Provider?"
        ],

        Provider: [
            "How can I add a service?",
            "How can I manage my services?",
            "How can I view booking requests?",
            "How can I check my earnings?"
        ]

    };

    const askSuggestedQuestion = (selectedQuestion) => {

        setQuestion(selectedQuestion);

    };

    return (
        <>

            {!isOpen && (
                <button
                    className="chatbot-floating-button"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open Smart Services Assistant"
                >
                    💬
                </button>
            )}


            {isOpen && (
                <div className="chatbot-container">

                    <div className="chatbot-header">

                        <div>
                            <div className="chatbot-title">
                                Smart Services
                            </div>

                            <div className="chatbot-subtitle">
                                Assistant
                            </div>
                        </div>

                        <div className="chatbot-header-actions">

                            <button
                                className="chatbot-clear-button"
                                onClick={clearChat}
                                title="New chat"
                            >
                                ↻
                            </button>

                            <button
                                className="chatbot-close-button"
                                onClick={() => setIsOpen(false)}
                                title="Close"
                            >
                                ×
                            </button>

                        </div>

                    </div>

                    {!getToken() && !sessionId && (
                        <div className="chatbot-guest-form">

                            <div className="guest-form-title">
                                Before we start
                            </div>

                            <input
                                type="text"
                                placeholder="Your name"
                                value={guestDetails.name}
                                onChange={(event) =>
                                    setGuestDetails({
                                        ...guestDetails,
                                        name: event.target.value
                                    })
                                }
                            />

                            <input
                                type="text"
                                placeholder="Mobile number"
                                value={guestDetails.mobile}
                                onChange={(event) =>
                                    setGuestDetails({
                                        ...guestDetails,
                                        mobile: event.target.value
                                    })
                                }
                            />

                            <input
                                type="email"
                                placeholder="Email address (optional)"
                                value={guestDetails.email}
                                onChange={(event) =>
                                    setGuestDetails({
                                        ...guestDetails,
                                        email: event.target.value
                                    })
                                }
                            />

                        </div>
                    )}

                    

                    {messages.length === 1 && !loading && (

                        <div
                            className="chatbot-suggestions"
                            style={{
                                padding: "14px 16px",
                                backgroundColor: "#ffffff",
                                borderBottom: "1px solid #e5e7eb"
                            }}
                        >

                            <div className="chatbot-suggestions-title">
                                You can ask me:
                            </div>

                            <div
                                className="chatbot-suggestions-list"
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "9px"
                                }}
                            >

                                {suggestedQuestions[userType].map(
                                    (suggestedQuestion, index) => (

                                        <button
                                        key={index}
                                        className="chatbot-suggestion-button"
                                        onClick={() =>
                                            askSuggestedQuestion(suggestedQuestion)
                                        }
                                        style={{
                                            backgroundColor: "#f8fafc",
                                            border: "1px solid #d7dee8",
                                            borderRadius: "18px",
                                            padding: "7px 12px",
                                            fontSize: "13px",
                                            lineHeight: "1.3",
                                            color: "#2563eb",
                                            cursor: "pointer",
                                            fontFamily: "inherit",
                                            boxShadow: "none",
                                            outline: "none"
                                        }}
                                    >
                                        {suggestedQuestion}
                                    </button>

                                    )
                                )}

                            </div>

                        </div>

                    )}

                    <div className="chatbot-messages">

                        {messages.map(
                            (message, index) => (

                                <div
                                    key={index}
                                    className={
                                        message.type === "user"
                                            ? "chat-message user-message"
                                            : "chat-message bot-message"
                                    }
                                >
                                    {message.text}
                                </div>
                            )
                        )}

                        {loading && (
                            <div className="chat-message bot-message typing">
                                Thinking...
                            </div>
                        )}

                        <div
                            ref={messagesEndRef}
                        />

                    </div>

                    <div className="chatbot-input-area">

                        <textarea
                            value={question}
                            onChange={(event) =>
                                setQuestion(
                                    event.target.value
                                )
                            }
                            onKeyDown={handleKeyDown}
                            placeholder="Ask something..."
                            rows={1}
                            disabled={loading}
                        />

                        <button
                            onClick={sendMessage}
                            disabled={
                                loading ||
                                !question.trim()
                            }
                        >
                            ➤
                        </button>

                    </div>

                </div>
            )}
        </>
    );
}

export default Chatbot;