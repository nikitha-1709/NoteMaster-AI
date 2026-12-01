 // ========================================
// NOTEMASTER AI - AUTHENTICATION
// ========================================

const supabaseClient = window.supabaseClient;
// Display messages
function showMessage(element, message, type) {

    if (!element) return;

    element.textContent = message;
    element.className = "auth-message " + type;
    element.style.display = "block";
}


// ========================================
// LOGIN
// ========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        const submitButton = loginForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "Sign In";


        // Show loading
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Signing in...";
        }


        try {

            // Sign in through Supabase
            const { data, error } =
                await supabaseClient.auth.signInWithPassword({
                    email: email,
                    password: password
                });


            if (error) {
                throw error;
            }


            // Successful login
            showMessage(
                message,
                "Login successful! Redirecting to your dashboard...",
                "success"
            );


            // Redirect to dashboard
            window.location.href = "/static/dashboard.html";


        } catch (error) {

            showMessage(
                message,
                error.message || "Login failed. Please check your details.",
                "error"
            );

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }

        }

    });

}



// ========================================
// REGISTRATION
// ========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();


        // Get form values
        const name = document.getElementById("registerName").value.trim();

        const email = document.getElementById("registerEmail").value.trim();

        const password = document.getElementById("registerPassword").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        const terms = document.getElementById("acceptTerms").checked;

        const message = document.getElementById("registerMessage");


        const submitButton = registerForm.querySelector(
            'button[type="submit"]'
        );


        // ========================================
        // VALIDATION
        // ========================================

        if (name.length < 2) {

            showMessage(
                message,
                "Please enter your full name.",
                "error"
            );

            return;
        }


        if (!email) {

            showMessage(
                message,
                "Please enter your email address.",
                "error"
            );

            return;
        }


        if (password.length < 8) {

            showMessage(
                message,
                "Password must be at least 8 characters long.",
                "error"
            );

            return;
        }


        if (password !== confirmPassword) {

            showMessage(
                message,
                "Passwords do not match.",
                "error"
            );

            return;
        }


        if (!terms) {

            showMessage(
                message,
                "Please accept the terms before registering.",
                "error"
            );

            return;
        }


        // ========================================
        // LOADING
        // ========================================

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.textContent = "Creating account...";

        }


        // ========================================
        // SUPABASE REGISTRATION
        // ========================================

        try {

            const { data, error } =
                await supabaseClient.auth.signUp({

                    email: email,

                    password: password,

                    options: {

                        data: {
                            full_name: name
                        }

                    }

                });


            // Handle Supabase errors
            if (error) {

                throw error;

            }


            // ========================================
            // SUCCESS
            // ========================================

            if (data.user && !data.session) {

                // Email verification is enabled
                showMessage(
                    message,
                    "Account created successfully! Please check your email and verify your account before logging in.",
                    "success"
                );


                registerForm.reset();


            } else if (data.session) {

                // Email verification is disabled
                showMessage(
                    message,
                    "Account created successfully! Redirecting...",
                    "success"
                );


                window.location.href = "/static/dashboard.html";


            } else {

                showMessage(
                    message,
                    "Registration submitted. Please check your email.",
                    "success"
                );

            }


        } catch (error) {

            // Display error
            showMessage(
                message,
                error.message || "Registration failed. Please try again.",
                "error"
            );

        } finally {

            // Restore button
            if (submitButton) {

                submitButton.disabled = false;

                submitButton.textContent = "Create Account";

            }

        }

    });

}



// ========================================
// SHOW / HIDE PASSWORD
// ========================================

document.querySelectorAll("[data-toggle-password]").forEach(button => {

    button.addEventListener("click", function () {

        const selector = this.getAttribute("data-toggle-password");

        const input = document.querySelector(selector);


        if (!input) return;


        if (input.type === "password") {

            input.type = "text";

            this.textContent = "Hide";

        } else {

            input.type = "password";

            this.textContent = "Show";

        }

    });

});



// ========================================
// FORGOT PASSWORD
// ========================================

const forgotPasswordLink = document.getElementById("forgotPasswordLink");

if (forgotPasswordLink) {

    forgotPasswordLink.addEventListener("click", async function (event) {

        event.preventDefault();


        const emailInput = document.getElementById("loginEmail");

        const email = emailInput.value.trim();

        const message = document.getElementById("loginMessage");


        if (!email) {

            showMessage(
                message,
                "Please enter your email address first.",
                "error"
            );

            return;

        }


        try {

            const { error } =
                await supabaseClient.auth.resetPasswordForEmail(email);


            if (error) {

                throw error;

            }


            showMessage(
                message,
                "If this email belongs to an account, a password reset email will be sent.",
                "success"
            );


        } catch (error) {

            showMessage(
                message,
                error.message || "Could not send password reset email.",
                "error"
            );

        }

    });

}



// ========================================
// AUTHENTICATION SCRIPT LOADED
// ========================================

console.log("NoteMaster AI authentication loaded successfully.");