// Make sure elements exist before using them
const notifications = document.querySelector(".notifications");
const buttons = document.querySelectorAll(".buttons .btn");

const toastDetails = {
  timer: 5000,
  success: {
    icon: "fa-circle-check",
    text: "Acceptation: The request was successfully accepted",
  },
  error: {
    icon: "fa-circle-xmark",
    text: "Ignorance: The request was successfully ignored.",
  },
};

const removeToast = (toast) => {
  toast.classList.add("hide");
  if (toast.timeoutId) clearTimeout(toast.timeoutId); // Clearing the timeout for the toast
  setTimeout(() => toast.remove(), 500); // Removing the toast after 500ms
};

const createToast = (id) => {
  // Check if notifications element exists
  if (!notifications) {
    console.error("Notifications container not found");
    return;
  }

  // Getting the icon and text for the toast based on the id passed
  const { icon, text } = toastDetails[id];
  const toast = document.createElement("li"); // Creating a new 'li' element for the toast
  toast.className = `toast ${id}`; // Setting the classes for the toast
  // Setting the inner HTML for the toast
  toast.innerHTML = `<div class="column">
                        <i class="fa-solid ${icon}"></i>
                        <span>${text}</span>
                      </div>
                      <i class="fa-solid fa-xmark" onclick="removeToast(this.parentElement)"></i>`;
  notifications.appendChild(toast); // Append the toast to the notification ul
  // Setting a timeout to remove the toast after the specified duration
  toast.timeoutId = setTimeout(() => removeToast(toast), toastDetails.timer);
};

// Only add event listeners if both elements exist
if (notifications && buttons.length > 0) {
  // Adding a click event listener to each button to create a toast when clicked
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => createToast(btn.id));
  });
} else {
  console.error("Required elements not found:", {
    notifications: Boolean(notifications),
    buttons: buttons.length,
  });
}
