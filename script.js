// Typing Effect Script
const textElement = document.getElementById('animated-text');
const phrases = ["UI/UX DESIGNER", "FRONTEND DEVELOPER", "WEB DEVELOPER", "QA ENGINEER"];
let phraseIndex = 0;
let charIndex = 0;
let isTyping = true;

function type() {
    if (isTyping) {
        if (charIndex < phrases[phraseIndex].length) {
            textElement.textContent += phrases[phraseIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, 100); 
        } else {
            isTyping = false;
            setTimeout(erase, 1000); 
        }
    }
}

function erase() {
    if (!isTyping) {
        if (charIndex > 0) {
            textElement.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50); 
        } else {
            isTyping = true;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(type, 500); 
        }
    }
}

setTimeout(type, 1000);

function erase() {
    if (!isTyping) {
        if (charIndex > 0) {
            textElement.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            isTyping = true;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(type, 500);
        }
    }
}

// Handle Contact Form Submit
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        console.log('Form Submitted!');
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Message:', message);
        showMessageBox("Thank you! Your message has been sent.");
        event.target.reset();
    });
}

function showMessageBox(message) {
    const messageBox = document.createElement('div');
    messageBox.textContent = message;
    messageBox.classList.add('message-box');
    document.body.appendChild(messageBox);

    setTimeout(() => {
        messageBox.style.opacity = '1';
    }, 10);

    setTimeout(() => {
        messageBox.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(messageBox);
        }, 500);
    }, 3000);
}


function animateSkillCircle(card) {
    const canvas = card.querySelector('.skill-circle');
    const percentageText = card.querySelector('.skill-percentage-text');
    const percentage = parseInt(card.dataset.percentage);

    const ctx = canvas.getContext('2d');
    const size = canvas.width = canvas.height = 120;
    const radius = size / 2;
    const centerX = size / 2;
    const centerY = size / 2;
    const lineWidth = 10;
    const startAngle = -Math.PI / 2;
    const endAngle = (percentage / 100) * (Math.PI * 2) + startAngle;

    let animationStartTime = null;
    const animationDuration = 1000; 
    function animate(timestamp) {
        if (!animationStartTime) animationStartTime = timestamp;
        const progress = timestamp - animationStartTime;
        const percentageProgress = Math.min(progress / animationDuration, 1);
        
        const currentAngle = (percentageProgress * percentage / 100) * (Math.PI * 2) + startAngle;
        const currentText = Math.floor(percentageProgress * percentage);

        ctx.clearRect(0, 0, size, size);

        
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius - lineWidth / 2, 0, Math.PI * 2, false);
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = '#374151';
        ctx.stroke();


        ctx.beginPath();
        ctx.arc(centerX, centerY, radius - lineWidth / 2, startAngle, currentAngle, false);
        ctx.strokeStyle = '#10b981';
        ctx.stroke();

        
        percentageText.textContent = `${currentText}%`;

        if (percentageProgress < 1) {
            requestAnimationFrame(animate);
        } else {
            percentageText.textContent = `${percentage}%`;
        }
    }
    requestAnimationFrame(animate);
}


const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            animateSkillCircle(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 1000);
    document.querySelectorAll('.skill-card').forEach(card => {
        observer.observe(card);
    });
});
