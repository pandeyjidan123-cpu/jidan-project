// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', function() {
    var hamburger = document.getElementById('hamburger');
    var navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            var icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }
    
    // Contact form validation
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            var name = document.getElementById('name');
            var email = document.getElementById('email');
            var phone = document.getElementById('phone');
            var message = document.getElementById('message');
            
            // Error message elements
            var nameErr = document.getElementById('nameError');
            var emailErr = document.getElementById('emailError');
            var phoneErr = document.getElementById('phoneError');
            var messageErr = document.getElementById('messageError');
            var statusDiv = document.getElementById('formStatus');
            
            // Clear previous errors
            nameErr.textContent = '';
            emailErr.textContent = '';
            phoneErr.textContent = '';
            messageErr.textContent = '';
            statusDiv.textContent = '';
            statusDiv.style.color = '#0b1a2e';
            
            var valid = true;
            
            // Validate name
            if (name.value.trim() === '') {
                nameErr.textContent = 'Name is required.';
                valid = false;
            }
            
            // Validate email
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '') {
                emailErr.textContent = 'Email is required.';
                valid = false;
            } else if (!emailPattern.test(email.value.trim())) {
                emailErr.textContent = 'Please enter a valid email address.';
                valid = false;
            }
            
            // Validate phone
            var phonePattern = /^[0-9+\-\s()]{7,15}$/;
            if (phone.value.trim() === '') {
                phoneErr.textContent = 'Phone number is required.';
                valid = false;
            } else if (!phonePattern.test(phone.value.trim())) {
                phoneErr.textContent = 'Enter a valid phone number (7-15 digits).';
                valid = false;
            }
            
            // Validate message
            if (message.value.trim() === '') {
                messageErr.textContent = 'Message cannot be empty.';
                valid = false;
            }
            
            // Show success or error
            if (valid) {
                statusDiv.textContent = 'Thank you! Your message has been sent.';
                statusDiv.style.color = '#0b5e2e';
                form.reset();
            } else {
                statusDiv.textContent = 'Please fix the errors above.';
                statusDiv.style.color = '#b91c1c';
            }
        });
    }
});