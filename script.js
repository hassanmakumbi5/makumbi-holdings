
// MAKUMBI HOLDINGS WEBSITE

console.log("Welcome to Makumbi Holdings!");

function showWelcomeMessage() {
    alert("Welcome to Makumbi Holdings! Thank you for visiting us.");
}

// CUSTOMER LIVE CHAT

document.addEventListener("DOMContentLoaded", function () {

    const chatToggle = document.getElementById("chat-toggle");
    const chatWindow = document.getElementById("chat-window");
    const chatClose = document.getElementById("chat-close");
    const chatForm = document.getElementById("chat-form");
    const chatMessages = document.getElementById("chat-messages");

    if (!chatToggle || !chatWindow || !chatClose || !chatForm || !chatMessages) {
        console.error("Some chat elements are missing.");
        return;
    }

    chatToggle.addEventListener("click", function () {
        chatWindow.hidden = false;
    });

    chatClose.addEventListener("click", function () {
        chatWindow.hidden = true;
    });

    chatForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const visitorName = document.getElementById("visitor-name").value.trim();
        const messageInput = document.getElementById("chat-message");
        const message = messageInput.value.trim();

        if (!visitorName || !message) {
            return;
        }

        const messageElement = document.createElement("p");
        messageElement.textContent = visitorName + ": " + message;

        chatMessages.appendChild(messageElement);
        messageInput.value = "";

        chatMessages.scrollTop = chatMessages.scrollHeight;
    });

});
