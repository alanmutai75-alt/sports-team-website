// Handle form submission
document.getElementById('teamRegistration').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Here you would typically send this data to a server
    // For now, we'll just show a success message
    const messageDiv = document.getElementById('formMessage');
    messageDiv.innerHTML = '<div class="success-message">Registration successful! We\'ll contact you soon.</div>';
    
    // Clear form
    this.reset();
    
    // Store registration in localStorage (optional)
    const registrations = JSON.parse(localStorage.getItem('teamRegistrations') || '[]');
    registrations.push({
        ...data,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('teamRegistrations', JSON.stringify(registrations));
});

// Generate and display shareable link
function getShareableLink() {
    // Get the current URL
    const currentUrl = window.location.href;
    
    // You can create a custom short link here
    // For now, we'll just use the current URL
    return currentUrl;
}

// Display shareable link
document.addEventListener('DOMContentLoaded', function() {
    const linkElement = document.getElementById('shareableLink');
    if (linkElement) {
        linkElement.textContent = getShareableLink();
    }
});

// Copy link to clipboard
function copyLink() {
    const linkText = document.getElementById('shareableLink').textContent;
    
    navigator.clipboard.writeText(linkText).then(function() {
        alert('Link copied to clipboard!');
    }).catch(function(err) {
        console.error('Could not copy text: ', err);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation (additional)
const form = document.getElementById('teamRegistration');
const inputs = form.querySelectorAll('input[required], select[required]');

inputs.forEach(input => {
    input.addEventListener('invalid', function(e) {
        e.preventDefault();
        this.classList.add('error');
    });
    
    input.addEventListener('input', function() {
        if (this.validity.valid) {
            this.classList.remove('error');
        }
    });
});