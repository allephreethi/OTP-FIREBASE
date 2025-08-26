// src/Login.js
import React from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "./firebase";

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobile: "",
      otp: ["", "", "", "", "", ""], // 6 boxes
      message: "",
      otpSent: false,
    };
    this.otpRefs = []; // to auto-focus next input
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  // OTP input handling
  handleOtpChange = (index, value) => {
    if (isNaN(value)) return; // only numbers
    let otpArr = [...this.state.otp];
    otpArr[index] = value.slice(-1); // only last digit
    this.setState({ otp: otpArr });

    // Move to next input automatically
    if (value && index < 5) {
      this.otpRefs[index + 1].focus();
    }
  };

  configureCaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "sign-in-button",
        {
          size: "invisible",
          callback: () => this.onSubmit(),
        }
      );
    }
  };

  onSubmit = (e) => {
    e.preventDefault();

    if (!this.state.otpSent) {
      // Send OTP
      this.configureCaptcha();
      const phoneNumber = "+91" + this.state.mobile;
      const appVerifier = window.recaptchaVerifier;

      signInWithPhoneNumber(auth, phoneNumber, appVerifier)
        .then((confirmationResult) => {
          window.confirmationResult = confirmationResult;
          this.setState({
            message: "✅ OTP sent successfully!",
            otpSent: true,
          });
        })
        .catch(() => {
          this.setState({ message: "❌ Failed to send OTP. Try again." });
        });
    } else {
      // Verify OTP
      const code = this.state.otp.join(""); // combine 6 digits
      window.confirmationResult
        .confirm(code)
        .then(() => {
          this.setState({ message: "🎉 User Verified!" });
        })
        .catch(() => {
          this.setState({ message: "❌ Invalid OTP, try again." });
        });
    }
  };

  // ✅ Back button handler
  goBack = () => {
    this.setState({
      otpSent: false,
      otp: ["", "", "", "", "", ""],
      message: "",
    });
  };

  render() {
    return (
      <div className="container">
        <div className="card">
          <h2>📱 Login with OTP</h2>

          <form onSubmit={this.onSubmit}>
            <div id="sign-in-button"></div>

            {!this.state.otpSent && (
              <input
                type="number"
                name="mobile"
                placeholder="Enter mobile number"
                required
                onChange={this.handleChange}
              />
            )}

            {this.state.otpSent && (
              <>
                <div className="otp-inputs">
                  {this.state.otp.map((digit, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) =>
                        this.handleOtpChange(i, e.target.value)
                      }
                      ref={(ref) => (this.otpRefs[i] = ref)}
                    />
                  ))}
                </div>
                {/* ✅ Back button */}
                <button
                  type="button"
                  onClick={this.goBack}
                  style={{
                    background: "#ccc",
                    color: "#000",
                    marginTop: "10px",
                  }}
                >
                  ⬅ Back
                </button>
              </>
            )}

            <button type="submit" style={{ marginTop: "10px" }}>
              {this.state.otpSent ? "Verify OTP" : "Send OTP"}
            </button>
          </form>

          {this.state.message && (
            <p className="message">{this.state.message}</p>
          )}
        </div>
      </div>
    );
  }
}

export default Login;
