const botResponses = [
  { patterns: ['hello', 'hi', 'hey', 'howdy'],
    reply: "Hi there! How can I help you today?" },
  { patterns: ['how are you', 'how r you', "how's it going"],
    reply: "I'm doing great, thanks for asking! What can I do for you?" },
  { patterns: ['your name', 'who are you', 'what are you'],
    reply: "I'm a simple chatbot built with HTML, CSS & JavaScript!" },
  { patterns: ['help', 'what can you do', 'features'],
    reply: "I can answer questions and have basic conversations. Try saying hello!" },
  { patterns: ['bye', 'goodbye', 'see you', 'cya'],
    reply: "Goodbye! Have a wonderful day! 👋" },
  { patterns: ['thanks', 'thank you', 'thx'],
    reply: "You're welcome! Is there anything else I can help with?" },
  { patterns: ['weather', 'temperature'],
    reply: "I can't check live weather, but you can visit weather.com!" },
  { patterns: ['joke', 'funny'],
    reply: "Why do programmers prefer dark mode? Because light attracts bugs! 🐛" },
  { patterns: ['time', 'what time'],
    reply: `The current time is ${new Date().toLocaleTimeString()}.` },
  { patterns: ['date', 'today', 'what day'],
    reply: `Today is ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.` },
  { patterns: ['age', 'how old'],
    reply: "I'm ageless — just a bunch of JavaScript! 😄" },
  { patterns: ['creator', 'who made you', 'who built you'],
    reply: "I was built by a developer learning HTML, CSS & JavaScript!" },
  { patterns: ['favorite color', 'favourite color'],
    reply: "I love #3498db — a nice shade of blue! 💙" },
  { patterns: ['yes', 'yeah', 'yep', 'sure'],
    reply: "Great! How can I assist you further?" },
  { patterns: ['no', 'nope', 'nah'],
    reply: "Alright, no problem! Let me know if you need anything." },
];

function getBotResponse(userMessage) {
  const lower = userMessage.toLowerCase();
  for (const { patterns, reply } of botResponses) {
    if (patterns.some(p => lower.includes(p))) return reply;
  }
  return "I'm not sure about that. Could you rephrase or ask something else?";
}

document.addEventListener("DOMContentLoaded", () => {
  const chatMessages = document.getElementById("chat-messages");
  const userInput = document.getElementById("user-input");
  const sendButton = document.getElementById("send-button");

  // Add a message bubble to the chat
  function addMessage(message, isUser = false) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", isUser ? "user-message" : "bot-message");

    const messageText = document.createElement("p");
    messageText.textContent = message;
    messageDiv.appendChild(messageText);

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Show animated typing dots
  function showTypingIndicator() {
    const typingDiv = document.createElement("div");
    typingDiv.classList.add("message", "bot-message", "typing-indicator");
    typingDiv.id = "typing-indicator";
    typingDiv.innerHTML = "<span></span><span></span><span></span>";
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Remove typing dots
  function removeTypingIndicator() {
    const indicator = document.getElementById("typing-indicator");
    if (indicator) indicator.remove();
  }

  // Handle sending a message
  function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    addMessage(message, true);
    userInput.value = "";
    sendButton.disabled = true;

    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const botResponse = getBotResponse(message);
      addMessage(botResponse);
      sendButton.disabled = false;
      userInput.focus();
    }, 700);
  }

  // Click to send
  sendButton.addEventListener("click", sendMessage);

  // Enter key to send
  userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  });

  // Show welcome message on load
  setTimeout(() => {
    addMessage("Hi! I'm your assistant. Type 'help' to see what I can do 👋");
  }, 300);
});