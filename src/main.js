const signUpLink = document.getElementById('sign-up');
const loginForm = document.getElementById('form');
const signupContainer = document.getElementById('signup-container');
const backToLogin = document.getElementById('back-to-login');

if (signUpLink && loginForm && signupContainer) {
	signUpLink.addEventListener('click', (e) => {
		e.preventDefault();
		loginForm.style.display = 'none';
		signupContainer.style.display = 'block';
	});
}

if (backToLogin && loginForm && signupContainer) {
	backToLogin.addEventListener('click', (e) => {
		e.preventDefault();
		signupContainer.style.display = 'none';
		loginForm.style.display = 'block';
	});
}

// Handle sign up button click 
const signupBtn = document.getElementById('signup-btn');
if (signupBtn) {
	signupBtn.addEventListener('click', (e) => {
		e.preventDefault();
		const firstName = document.getElementById('given-name').value;
		const surname = document.getElementById('surname').value;
		const email = document.getElementById('email-signup').value;
		const address = document.getElementById('address').value;
		const college = document.getElementById('college').value;
	
		// For now, just log the values
		console.log({ firstName, surname, email, address, college });
		// Redirect to success page (new tab)
		window.open('signup.html', '_blank');
	});

    // Handle Microsoft Outlook redirect (simple approach)
    const webmailButtons = document.querySelectorAll('.webmail');
  
    webmailButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Simple redirect to Outlook login
      window.open('https://outlook.com', '_blank');
    });
  });
}
// Redirect to success page on login
const signInBtn = document.querySelector('button[type="signin"]');
if (signInBtn) {
	signInBtn.addEventListener('click', function(e) {
		e.preventDefault();
		window.open('login.html', '_blank');
	});
}
