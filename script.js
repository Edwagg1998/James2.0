const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
let KnowlegeBase = {};

fetch("database.json")
.then((Response)=>Response.json())
.then((data) => {
    KnowlegeBase = data;
})
.catch((err) => console.error("Erro ao carregar o banco de dados:", err))

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;

  appendMessage("user", message);
  userInput.value = "";

  setTimeout(() => {
    const reply = getBotResponse(message);
    appendMessage("bot", reply);
  }, 500);
}

function appendMessage(sender, text) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add(`${sender}-message`);
  messageDiv.innerHTML = `<p>${text}</p>`;
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 🔹 Lógica simples do chatbot
function getBotResponse(input) {
  input = input.toLowerCase();

  for (let entry of KnowlegeBase){
    for(let keyword of entry.input) {
        if(input.includes(keyword.toLowerCase())){
            return entry.response;
        }
    }
  }
//caso não encontre
  return "Desculpe, ainda não sei responder isso.";
}
