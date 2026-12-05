const message = document.getElementById("message");
const button = document.getElementById("change-message");

button.addEventListener("click", () => {
  message.textContent = "JavaScript is working successfully!";
});
