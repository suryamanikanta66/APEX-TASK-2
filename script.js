// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let isValid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required.";
    isValid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Enter a valid email.";
    isValid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  if (message === "") {
    document.getElementById("messageError").innerText = "Message cannot be empty.";
    isValid = false;
  } else {
    document.getElementById("messageError").innerText = "";
  }

  if (isValid) {
    alert("Form submitted successfully!");
    document.getElementById("contactForm").reset();
  }
});

// To-Do List
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `${taskText} <span class="remove" onclick="removeTask(this)">❌</span>`;
  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
}

function removeTask(element) {
  element.parentElement.remove();
}
