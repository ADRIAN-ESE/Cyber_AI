// ==================================================
// CYBERAI FRONTEND
// ==================================================


// --------------------------------------------------
// SESSION
// --------------------------------------------------

let sessionId = localStorage.getItem("cyberAI_session");


if (!sessionId) {

    sessionId = crypto.randomUUID();

    localStorage.setItem(
        "cyberAI_session",
        sessionId
    );
}


// --------------------------------------------------
// DOM ELEMENTS
// --------------------------------------------------

const input =
    document.getElementById("userInput");

const sendButton =
    document.getElementById("sendButton");

const messages =
    document.getElementById("messages");


// --------------------------------------------------
// ADD MESSAGE TO CHAT
// --------------------------------------------------

function addMessage(
    sender,
    message,
    type
) {

    const messageElement =
        document.createElement("div");


    messageElement.classList.add(
        "message",
        type
    );


    const senderElement =
        document.createElement("strong");


    senderElement.textContent =
        sender + ":";


    const contentElement =
        document.createElement("p");


    contentElement.textContent =
        message;


    messageElement.appendChild(
        senderElement
    );


    messageElement.appendChild(
        contentElement
    );


    messages.appendChild(
        messageElement
    );


    // Automatically scroll down
    messages.scrollTop =
        messages.scrollHeight;
}


// --------------------------------------------------
// SHOW TYPING INDICATOR
// --------------------------------------------------

function showTyping() {

    const typing =
        document.createElement("div");


    typing.id =
        "typingIndicator";


    typing.classList.add(
        "message",
        "ai"
    );


    typing.innerHTML = `
        <strong>CyberAI:</strong>
        <p>CyberAI is thinking...</p>
    `;


    messages.appendChild(
        typing
    );


    messages.scrollTop =
        messages.scrollHeight;
}


// --------------------------------------------------
// REMOVE TYPING INDICATOR
// --------------------------------------------------

function removeTyping() {

    const typing =
        document.getElementById(
            "typingIndicator"
        );


    if (typing) {

        typing.remove();
    }
}


// --------------------------------------------------
// SEND MESSAGE
// --------------------------------------------------

async function sendMessage() {

    const message =
        input.value.trim();


    // Don't send empty messages
    if (!message) {

        return;
    }


    // Display user message
    addMessage(
        "You",
        message,
        "user"
    );


    // Clear input
    input.value = "";


    // Disable send button
    sendButton.disabled = true;


    // Show AI typing indicator
    showTyping();


    try {

        const response =
            await fetch(
                "http://127.0.0.1:8000/api/chat",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        message: message,

                        session_id:
                            sessionId
                    })
                }
            );


        // Check HTTP response
        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );
        }


        const data =
            await response.json();


        // Remove typing indicator
        removeTyping();


        // Display AI response
        addMessage(
            "CyberAI",
            data.response,
            "ai"
        );


    } catch (error) {

        console.error(
            "CyberAI Error:",
            error
        );


        removeTyping();


        addMessage(
            "CyberAI",
            "⚠️ Unable to connect to the CyberAI backend.",
            "ai"
        );


    } finally {

        // Re-enable send button
        sendButton.disabled = false;


        // Put cursor back in input
        input.focus();
    }
}


// --------------------------------------------------
// SEND BUTTON
// --------------------------------------------------

sendButton.addEventListener(
    "click",
    sendMessage
);


// --------------------------------------------------
// ENTER KEY
// --------------------------------------------------

input.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {

            event.preventDefault();

            sendMessage();
        }
    }
);