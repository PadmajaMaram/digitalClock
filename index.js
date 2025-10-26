// Function to create and display the current time
function createclock() {
  // Get the current date and time
  const now = new Date();

  // Extract the current hour (0–23)
  let hours = now.getHours();

  // Determine whether it's AM or PM
  const temp = hours >= 12 ? "PM" : "AM";

  // Convert 24-hour format to 12-hour format
  // (If hour is 0, display as 12)
  hours = hours % 12 || 12;

  // Ensure hours always have two digits (e.g., "03" instead of "3")
  hours = hours.toString().padStart(2, 0);

  // Get minutes and seconds, formatted with leading zeros if needed
  const minute = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);

  // Combine hours, minutes, seconds, and AM/PM into one formatted string
  const time = `${hours}:${minute}:${seconds} ${temp}`;

  // Update the clock element in the HTML with the new time
  document.getElementById("clock").textContent = time;
}

//  Update the clock every 2 seconds (2000 milliseconds)
setInterval(createclock, 2000);

//  Call once immediately to show the time without waiting for the first interval
createclock();
