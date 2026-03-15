/*home owl slider */
$(document).ready(function(){
  
  $('.recipe-carousel').owlCarousel({
    loop: true,              
    margin: 20,              
    nav: false,              
    dots: true,              
    autoplay: true,          
    autoplayTimeout: 4000,   
    autoplayHoverPause: true, 
    smartSpeed: 800,         
    responsive: {
      0: {                  
        items: 1,
        margin: 10
      },
      768: {                 
        items: 2,
        margin: 15
      },
      992: {                
        items: 3,
        margin: 20
      }
    }
  });

  
  $('.owl-nav-prev').click(function() {
    $('.recipe-carousel').trigger('prev.owl.carousel');
  });

  $('.owl-nav-next').click(function() {
    $('.recipe-carousel').trigger('next.owl.carousel');
  });
});


/*login */

  function togglePassword() {
      const passwordInput = document.getElementById('password');
      const toggleIcon = document.getElementById('toggleIcon');
      
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
      } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
      }
    }

    
    function handleLogin(event) {
      event.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const loginBtn = document.getElementById('loginBtn');
      const errorMessage = document.getElementById('errorMessage');
      
     
      if (email && password) {
        
        loginBtn.classList.add('loading');
        loginBtn.innerHTML = '<span>Signing in...</span><svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        
        
        errorMessage.classList.remove('show');
        
        
        setTimeout(() => {
          loginBtn.classList.remove('loading');
          loginBtn.innerHTML = '<span>Sign in to account</span><svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke-linecap="round" stroke-linejoin="round"/></svg>';
          
          
          if (email === 'demo@gmail.com' && password === 'demo123') {
            alert('Login successful! Welcome back to Orange Oven 🍊');
           
          } else {
            errorMessage.classList.add('show');
          }
        }, 1500);
      }
    }

    
    document.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('focus', function() {
        this.parentElement.querySelector('.input-icon').style.opacity = '1';
      });
      
      input.addEventListener('blur', function() {
        if (!this.value) {
          this.parentElement.querySelector('.input-icon').style.opacity = '0.7';
        }
      });
    });

    
    document.addEventListener('DOMContentLoaded', function() {
      const loginCard = document.querySelector('.login-card');
      loginCard.style.opacity = '0';
      loginCard.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        loginCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        loginCard.style.opacity = '1';
        loginCard.style.transform = 'translateY(0)';
      }, 100);
    });

       (function() {
      var faLink = document.querySelector('link[href*="font-awesome"]');
      if (!faLink) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://use.fontawesome.com/releases/v6.4.0/css/all.css';
        document.head.appendChild(link);
      }
    })();



/*register */


 function togglePassword(inputId, iconId) {
      const passwordInput = document.getElementById(inputId);
      const toggleIcon = document.getElementById(iconId);
      
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
      } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
      }
    }

    
    function checkPasswordStrength() {
      const password = document.getElementById('password').value;
      const bar1 = document.getElementById('bar1');
      const bar2 = document.getElementById('bar2');
      const bar3 = document.getElementById('bar3');
      const strengthText = document.getElementById('strengthText');
      
  
      bar1.className = 'strength-bar';
      bar2.className = 'strength-bar';
      bar3.className = 'strength-bar';
      
      if (password.length === 0) {
        strengthText.textContent = 'Enter password';
        return;
      }
      
      
      let strength = 0;
      
      
      if (password.length >= 8) strength++;
      
      
      if (/\d/.test(password)) strength++;
      
      
      if (/[!@#$%^&*(),.?":{}|<>]|[A-Z]/.test(password)) strength++;
      
     
      if (strength === 1) {
        bar1.classList.add('weak');
        strengthText.textContent = 'Weak password';
      } else if (strength === 2) {
        bar1.classList.add('medium');
        bar2.classList.add('medium');
        strengthText.textContent = 'Medium password';
      } else if (strength === 3) {
        bar1.classList.add('strong');
        bar2.classList.add('strong');
        bar3.classList.add('strong');
        strengthText.textContent = 'Strong password';
      }
    }

    
    function handleRegister(event) {
      event.preventDefault();
      
      const fullname = document.getElementById('fullname').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      const terms = document.getElementById('terms').checked;
      const registerBtn = document.getElementById('registerBtn');
      const errorMessage = document.getElementById('errorMessage');
      const errorText = document.getElementById('errorText');
      const successMessage = document.getElementById('successMessage');
      
      
      errorMessage.classList.remove('show');
      successMessage.classList.remove('show');
      
      
      if (password !== confirmPassword) {
        errorText.textContent = 'Passwords do not match. Please try again.';
        errorMessage.classList.add('show');
        return;
      }
      
      
      if (password.length < 8) {
        errorText.textContent = 'Password must be at least 8 characters long.';
        errorMessage.classList.add('show');
        return;
      }
      
      
      if (!terms) {
        errorText.textContent = 'You must agree to the Terms of Service.';
        errorMessage.classList.add('show');
        return;
      }
      
      
      if (fullname && email && password && confirmPassword && terms) {
        
        registerBtn.classList.add('loading');
        registerBtn.innerHTML = '<span>Creating account...</span><svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        
       
        setTimeout(() => {
          registerBtn.classList.remove('loading');
          registerBtn.innerHTML = '<span>Create free account</span><svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke-linecap="round" stroke-linejoin="round"/></svg>';
          
          
          if (email === 'existing@email.com') {
            errorText.textContent = 'This email is already registered. Please sign in instead.';
            errorMessage.classList.add('show');
          } else {
            
            successMessage.classList.add('show');
            
            
            setTimeout(() => {
              alert('Registration successful! Welcome to Orange Oven! 🍊');
              
            }, 2000);
          }
        }, 1500);
      }
    }

    
    document.getElementById('confirmPassword').addEventListener('input', function() {
      const password = document.getElementById('password').value;
      const confirm = this.value;
      
      if (confirm.length > 0) {
        if (password === confirm) {
          this.style.borderColor = '#51cf66';
        } else {
          this.style.borderColor = '#ff6b6b';
        }
      } else {
        this.style.borderColor = '#f0e2d8';
      }
    });

   
    document.addEventListener('DOMContentLoaded', function() {
      const registerCard = document.querySelector('.register-card');
      registerCard.style.opacity = '0';
      registerCard.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        registerCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        registerCard.style.opacity = '1';
        registerCard.style.transform = 'translateY(0)';
      }, 100);
    });