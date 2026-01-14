// 1. Get the screen sections
const welcomeScreen = document.getElementById("welcomeScreen");
const schedulelist = document.getElementById("schedulelist");
const inputArea = document.getElementById("inputArea");

// 2. Get the buttons (Exactly matching your HTML IDs)
const startButton = document.getElementById("startButton");
const addHabitButton = document.getElementById("addHabitButton"); // Matches HTML ID
const saveHabitButton = document.getElementById("saveHabitButton"); // Matches HTML ID

// 3. Get input fields and display areas
const habitName = document.getElementById("habitName"); // Matches HTML ID
const habitTime = document.getElementById("habitTime"); // Matches HTML ID
const habitsUl = document.getElementById("habitsUl");
const successMessage = document.getElementById("successfully saved"); // Matches HTML ID

// --- ACTION 1: Get Started ---
startButton.onclick = function() {
    welcomeScreen.style.display = "none";
    schedulelist.style.display = "block";
};

// --- ACTION 2: Add Habit (THE FIX) ---
// We use 'addHabitButton' here because that is the variable we created above
addHabitButton.onclick = function() {
    schedulelist.style.display = "none";
    inputArea.style.display = "block";
    successMessage.style.display = "none";
};

// --- ACTION 3: Save Habit ---
saveHabitButton.onclick = function() {
    const habit = habitName.value;
    const time = habitTime.value;

    if(habit === "" || time === "") {
        alert("Please enter both habit and time.");
        return;
    }

    // Add to list
    const li = document.createElement("li");
    li.innerHTML = `<strong>${time}:</strong> ${habit}`;
    habitsUl.appendChild(li);

    // Reset and Switch Screens
    habitName.value = "";
    habitTime.value = "";
    inputArea.style.display = "none";
    
    // Show the list again
    schedulelist.style.display = "block";
    
    // Show success message
    successMessage.style.display = "block";
    schedulelist.appendChild(successMessage);
};