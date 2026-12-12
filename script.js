// ===== EXTERNAL JAVASCRIPT (Expt 7) — linked on all 4 pages =====
console.log("External JavaScript loaded.");

// Show current date & time in the footer of every page
const dateBox = document.getElementById("dateTime");
if (dateBox) {
  dateBox.innerHTML = new Date().toLocaleString();
}

// Date & time button (external JS using addEventListener)
const timeBtn = document.getElementById("externalButton");
if (timeBtn) {
  timeBtn.addEventListener("click", function () {
    alert("Current date and time: " + new Date().toLocaleString());
  });
}

// ----- Water saving calculator (variables + arithmetic operators) -----
function calculateSaving() {
  const people = Number(document.getElementById("people").value);
  let litres = Number(document.getElementById("litres").value);
  const days = 30;

  if (people <= 0 || litres <= 0) {
    alert("Please enter values greater than 0.");
    return;
  }
  let perMonth = people * litres * days;    // multiplication
  let perYear  = perMonth * 12;
  let buckets  = Math.round(perYear / 15);   // division (15 L bucket)
  let extra    = perYear % 15;               // modulus

  document.getElementById("result").innerHTML =
    "Your family can save " + perMonth + " L per month and " + perYear +
    " L per year — that is about " + buckets + " buckets (" + extra + " L left over).";
}

// ----- Volunteer form validation (client-side validation) -----
function validateForm() {
  const name  = document.getElementById("fullname").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const pass  = document.getElementById("password").value;
  const areas = document.querySelectorAll('input[name="area"]:checked');
  let msg = "";

  if (name.length < 3)           msg += "Name must have at least 3 letters.\n";
  if (!/^[0-9]{10}$/.test(phone)) msg += "Phone number must have 10 digits.\n";
  if (pass.length < 6)           msg += "Password must have at least 6 characters.\n";
  if (areas.length === 0)        msg += "Choose at least one area of interest.\n";

  if (msg !== "") {
    alert(msg);
    return false;
  }
  const ok = confirm("Submit your registration, " + name + "?");
  if (ok) {
    alert("Thank you " + name + "! You are registered as a volunteer.");
    document.getElementById("regForm").reset();
  }
  return false; // stop page reload (no server)
}

// Show value of range slider
function showHours(val) {
  document.getElementById("hoursValue").innerHTML = val + " hrs/week";
}
