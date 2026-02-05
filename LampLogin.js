// Lamp switch functionality
const lamp = document.getElementById('lamp');
const lampSwitch = document.getElementById('lamp-switch');
const loginForm = document.getElementById('login-form');
const body = document.body;

let isLampOn = false;

// Turn on lamp initially after a short delay
setTimeout(() => {
    toggleLamp();
}, 1000);

function toggleLamp() {
    isLampOn = !isLampOn;
    
    if (isLampOn) {
        // Turn lamp ON
        lamp.classList.add('lamp-on');
        body.classList.add('light-on');
        
        // Show login form with animation
        setTimeout(() => {
            loginForm.classList.add('visible');
        }, 300);
        
        // Add click sound effect (optional)
        playSound('click-on');
    } else {
        // Turn lamp OFF
        lamp.classList.remove('lamp-on');
        body.classList.remove('light-on');
        
        // Hide login form
        loginForm.classList.remove('visible');
        
        // Add click sound effect (optional)
        playSound('click-off');
    }
    
    // Add switch animation
    lampSwitch.style.transform = 'scale(0.9)';
    setTimeout(() => {
        lampSwitch.style.transform = 'scale(1)';
    }, 150);
}

// Click event for the lamp switch
lampSwitch.addEventListener('click', function(e) {
    e.stopPropagation(); // Prevent event bubbling
    toggleLamp();
});

// Click event for the entire lamp
lamp.addEventListener('click', function() {
    toggleLamp();
});

// Sound effect function (optional - will only work if you add sound files)
function playSound(type) {
    // You can add actual sound files here
    // For now, we'll just log to console
    console.log(`${type} sound played`);
    
    // Example with actual sound files:
    // const sound = new Audio(type === 'click-on' ? 'click-on.mp3' : 'click-off.mp3');
    // sound.volume = 0.3;
    // sound.play();
}

// Toggle password visibility
document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', function() {
        const input = this.parentElement.querySelector('input');
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        
        // Toggle eye icon
        if (type === 'password') {
            this.classList.remove('fa-eye-slash');
            this.classList.add('fa-eye');
        } else {
            this.classList.remove('fa-eye');
            this.classList.add('fa-eye-slash');
        }
    });
});

// Form submission
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = this.querySelector('input[type="text"]').value;
    const password = this.querySelector('input[type="password"]').value;
    
    // Simple validation
    if (!username || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // Add loading effect to button
    const loginBtn = this.querySelector('.login-btn');
    const originalText = loginBtn.innerHTML;
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> LOGGING IN...';
    loginBtn.disabled = true;
    
    // Simulate login process
    setTimeout(() => {
        loginBtn.innerHTML = originalText;
        loginBtn.disabled = false;
        
        // Lamp flicker effect on successful login
        if (isLampOn) {
            const originalAnimation = lamp.querySelector('.bulb').style.animation;
            lamp.querySelector('.bulb').style.animation = 'none';
            
            setTimeout(() => {
                lamp.querySelector('.bulb').style.animation = originalAnimation;
            }, 100);
            
            setTimeout(() => {
                lamp.querySelector('.bulb').style.animation = 'none';
            }, 200);
            
            setTimeout(() => {
                lamp.querySelector('.bulb').style.animation = originalAnimation;
            }, 300);
        }
        
        setTimeout(() => {
            alert(`Welcome back, ${username}!`);
        }, 500);
    }, 2000);
});

// Social login buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const platform = this.classList.contains('google') ? 'Google' :
                       this.classList.contains('github') ? 'GitHub' : 'Twitter';
        
        // Add click effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        alert(`Logging in with ${platform}... (This is a demo)`);
    });
});

// Keyboard shortcut for lamp toggle (Space bar)
document.addEventListener('keydown', function(e) {
    if (e.code === 'Space') {
        e.preventDefault();
        toggleLamp();
    }
});