const input = document.getElementById("login-input");
const button = document.getElementById("login-submit");

const message = document.createElement("p");
message.setAttribute("role", "alert");
message.style.color = "red";
button.after(message);

async function submitLogin() {
  if (button.disabled) return; // already checking

  const id = input.value.trim();
  message.textContent = "";

  if (!/^[0-9]+$/.test(id)) {
    message.textContent = "Enter your ID using numbers only.";
    input.focus();
    return;
  }

  button.disabled = true;
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (response.ok) {
      window.location.href = "main-dispatch.htm";
      return;
    }

    message.textContent = response.status === 401
      ? "Unknown ID. Check the number and try again."
      : "Login failed because of a server error. Try again.";
    input.select();
  } catch {
    message.textContent = "Can't reach the server. Check your connection and try again.";
  }
  button.disabled = false;
}

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") submitLogin();
});

// Re-enable the button if the user comes back with the Back button
window.addEventListener("pageshow", () => { button.disabled = false; });