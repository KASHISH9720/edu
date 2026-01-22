// Heder Script
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const currentRight = sidebar.style.right;
  sidebar.style.right = currentRight === '0px' ? '-250px' : '0px';
}
// For Onclick Url 

function navigateToUrl(url) {

  window.location.href = url;
}


// Toggle profile dropdown on click
function toggleProfileDropdown() {
  const dropdown = document.getElementById('profileDropdown');
  // Toggle display between none and block
  dropdown.style.display = (dropdown.style.display === 'block') ? 'none' : 'block';
}

// Close profile dropdown if clicked outside
document.addEventListener('click', function (event) {
  const dropdown = document.getElementById('profileDropdown');
  const profileIcon = document.querySelector('.profile-icon');
  if (!profileIcon.contains(event.target)) {
    dropdown.style.display = 'none';
  }
});

// Log out the user (replace with your logout functionality)
function logout() {
  alert('You have logged out!');
  // Implement actual logout logic here (e.g., clearing session, redirecting, etc.)
}




// profile js 

const editBtn = document.getElementById('editBtn');
const saveBtn = document.getElementById('saveBtn');
const profileUploadBtn = document.getElementById('profileUploadBtn');
const profilePicture = document.getElementById('profilePicture');
const profilePreview = document.getElementById('profilePreview');
const formFields = document.querySelectorAll('#editableForm input, #editableForm textarea');

// Enable Editing
editBtn.addEventListener('click', () => {
  formFields.forEach(field => field.disabled = false);
  profileUploadBtn.disabled = false;
  saveBtn.disabled = false;
  editBtn.disabled = true;

  // Add event listeners to form fields to check if all required fields are filled
  formFields.forEach(field => field.addEventListener('input', checkRequiredFields));
});

// Function to check if all required fields are filled
function checkRequiredFields() {
  let allFilled = true;

  // Loop through each required field and check if it's filled
  document.querySelectorAll('#editableForm input[required], #editableForm textarea[required]').forEach(field => {
    if (!field.value) {
      allFilled = false;
    }
  });

  // Enable or disable the Save button based on whether all required fields are filled
  saveBtn.disabled = !allFilled;
}

// Save Form
saveBtn.addEventListener('click', (e) => {
  e.preventDefault();
  formFields.forEach(field => field.disabled = true);
  profileUploadBtn.disabled = true;
  saveBtn.disabled = true;
  editBtn.disabled = false;
  alert('Form data saved!');
});

// Handle Profile Picture Upload
profileUploadBtn.addEventListener('click', () => {
  profilePicture.click();
});

profilePicture.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      profilePreview.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Form Validation
function validateForm() {
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');

  // Basic validation for email format
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  if (!email.value.match(emailRegex)) {
    alert('Please enter a valid email address.');
    return false;
  }

  // Basic validation for phone number (assuming it should be a 10 digit number)
  if (phone.value.length !== 10) {
    alert('Please enter a valid 10-digit phone number.');
    return false;
  }

  return true;
}





// Login Signup Javascript

// Function to open the popup
function openPopupLogin() {
  document.getElementById("popupContainerLogin").style.display = "flex";
}

// Function to close the popup
function closePopupLogin() {
  document.getElementById("popupContainerLogin").style.display = "none";
}
// ------------------------------------------------------------------------
// Function to open the popup
function openPopupSignup() {
  document.getElementById("popupContainerSignup").style.display = "flex";
}

// Function to close the popup
function closePopupSignup() {
  document.getElementById("popupContainerSignup").style.display = "none";
}

function validateForm(event) {
  event.preventDefault(); // Prevent form submission
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorMessage = document.getElementById("errorMessage");

  if (password !== confirmPassword) {
      errorMessage.style.display = "block";
      return false;
  } else {
      errorMessage.style.display = "none";
      alert("Form submitted successfully!");
      return true;
  }
}


