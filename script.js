const chatBox = document.getElementById("chatBox");
const input = document.getElementById("questionInput");

function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.classList.add("message", type);
  msg.innerText = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getAIResponse(question) {
  const responses = [
    "Yes, go for it 💪",
    "No bro, bad idea ❌",
    "Hmm… think again 🤔",
    "Absolutely YES 🔥",
    "Better avoid this 😅",
    "Follow your heart ❤️",
    "Use your brain 🧠",
    "Sleep first, decide later 😴",
    "This could change your life 😎"
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

function askAI() {
  const question = input.value.trim();

  if (question === "") {
    alert("Ask something first!");
    return;
  }

  addMessage(question, "user");
  input.value = "";

  setTimeout(() => {
    const answer = getAIResponse(question);
    addMessage(answer, "ai");
  }, 1000);
}