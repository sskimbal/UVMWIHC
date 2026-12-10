const form = document.getElementById("interestForm");
const message = document.getElementById("message");
const interestList = document.getElementById("interestList");

let responses = JSON.parse(localStorage.getItem("interests")) || [];

function showResponses() {
  interestList.innerHTML = "";
  for (let i = 0; i < responses.length; i++) {
    const item = document.createElement("li");
    item.textContent = responses[i].name + " (" + responses[i].experience + ")";
    interestList.appendChild(item);
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const experience = document.getElementById("experience").value;
  const reason = document.getElementById("reason").value.trim();


  if (name === "") {
    message.textContent = "Please enter your name.";
    return;
  }
  if (!email.includes("@")) {
    message.textContent = "Please enter a valid email.";
    return;
  }
  if (experience === "") {
    message.textContent = "Please choose your experience level.";
    return;
  }

  responses.push({ name: name, email: email, experience: experience, reason: reason });
  localStorage.setItem("interests", JSON.stringify(responses));

  message.textContent = "Thanks, " + name + "! We got your interest form.";
  form.reset();
  showResponses();
});


showResponses();