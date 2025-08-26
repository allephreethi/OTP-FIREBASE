document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const mobileInput = document.getElementById('mobile');
    const otpInputs = document.getElementById('otp-inputs');
    const messageElement = document.getElementById('message');
    const backButton = document.getElementById('back-button');
    const submitButton = this.querySelector('button[type="submit"]');

    if (otpInputs.style.display === "none") {
        // Simulate sending OTP
        messageElement.textContent = "✅ OTP sent successfully!";
        otpInputs.style.display = "flex";
        backButton.style.display = "block";
        mobileInput.style.display = "none";
        submitButton.textContent = "Verify OTP";

        // Focus on first OTP input
        const firstOtp = otpInputs.querySelector('.otp');
        if (firstOtp) firstOtp.focus();
    } else {
        // Simulate verifying OTP
        const otpValues = Array.from(document.querySelectorAll('.otp')).map(input => input.value).join('');
        if (otpValues.length === 6) {
            messageElement.textContent = "🎉 User Verified!";

            // Reset the form after a short delay
            setTimeout(() => {
                // Hide OTP section
                otpInputs.style.display = "none";

                // Show mobile input section and clear value
                mobileInput.style.display = "block";
                mobileInput.value = "";

                // Clear OTP inputs
                document.querySelectorAll('.otp').forEach(input => input.value = "");

                // Hide back button
                backButton.style.display = "none";

                // Reset submit button text
                submitButton.textContent = "Send OTP";

                // Clear message
                messageElement.textContent = "";
            }, 1500); // 1.5s delay
        } else {
            messageElement.textContent = "❌ Invalid OTP, try again.";
        }
    }
});

document.getElementById('back-button').addEventListener('click', function() {
    const otpInputs = document.getElementById('otp-inputs');
    const mobileInput = document.getElementById('mobile');
    const messageElement = document.getElementById('message');
    const backButton = document.getElementById('back-button');

    otpInputs.style.display = "none";
    mobileInput.style.display = "block";
    mobileInput.value = ""; // Clear mobile input
    messageElement.textContent = "";
    backButton.style.display = "none";
    document.querySelector('button[type="submit"]').textContent = "Send OTP";

    // Clear all OTP inputs
    document.querySelectorAll('.otp').forEach(input => input.value = "");
});

// Auto-tab logic for OTP inputs
document.querySelectorAll('.otp').forEach((input, index, arr) => {
    input.addEventListener('input', function() {
        if (this.value.length === this.maxLength) {
            if (index < arr.length - 1) {
                arr[index + 1].focus();
            }
        }
    });

    input.addEventListener('keydown', function(e) {
        if (e.key === "Backspace" && this.value.length === 0) {
            if (index > 0) {
                arr[index - 1].focus();
            }
        }
    });
});
