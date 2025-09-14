function startApp() {
    const name1 = document.getElementById("name1").value.trim(); // Trim spaces from input
    if (name1) {
        localStorage.setItem("userName", name1); // Save the name in localStorage
        window.location.href = "page2.html";
    } else {
        alert("Please enter your name."); // Show an alert if no name is entered
    }
}
