
// Store users in an array
let users = [];

// Select HTML elements
const form = document.getElementById("myForm");
const message = document.getElementById("message");
const userList = document.getElementById("userList");

// Listen for submit event
form.addEventListener("submit", function(event) {

    // 1. Prevent page refresh
    event.preventDefault();

    // 2. Read input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    // Clear previous message
    message.textContent = "";

    // 3. Validate empty fields
    if (name === "" || email === "") {
        message.textContent = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    // 4. Push data into array
    users.push({
        name: name,
        email: email
    });

    // 5. Redraw the user list
    userList.innerHTML = "";

    users.forEach(function(user) {

        const li = document.createElement("li");

        li.textContent = user.name + " - " + user.email;

        userList.appendChild(li);

    });

    // 6. Show success message
    message.textContent = "User added successfully!";
    message.style.color = "green";

    // 7. Reset form
    form.reset();

});

console.log("Javascript is working!");

alert("Javascript is working!");