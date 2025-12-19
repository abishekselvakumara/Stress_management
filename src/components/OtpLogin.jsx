import React, { useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";

export default function OtpLogin() {
  const [phone, setPhone] = useState(localStorage.getItem("signupPhone") || "");
  const [otp, setOtp] = useState("");
  const [confirmResult, setConfirmResult] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const setUpRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "invisible" }
      );
    }
  };

  const sendOtp = async () => {
    if (!phone) return setMessage("Enter valid phone number");
    try {
      setUpRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      const confirmation = await signInWithPhoneNumber(auth, phone, appVerifier);
      setConfirmResult(confirmation);
      setMessage("OTP sent!");
    } catch (err) {
      console.error(err);
      setMessage(err.message);
    }
  };

  const verifyOtp = async () => {
    if (!otp || !confirmResult) return;
    try {
      await confirmResult.confirm(otp);
      setMessage("Phone verified successfully!");
      navigate("/dashboard"); // ✅ redirect after OTP verification
    } catch (err) {
      console.error(err);
      setMessage("Invalid OTP, try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">OTP Login</h2>
      <div className="w-80 p-6 bg-white shadow-md rounded-md">
        <input
          type="text"
          placeholder="Mobile Number (+91...)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border p-2 rounded w-full mb-3"
        />
        <button
          onClick={sendOtp}
          className="bg-blue-600 text-white w-full py-2 rounded mb-3"
        >
          Send OTP
        </button>

        {confirmResult && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="border p-2 rounded w-full mb-3"
            />
            <button
              onClick={verifyOtp}
              className="bg-green-600 text-white w-full py-2 rounded"
            >
              Verify OTP
            </button>
          </>
        )}
        <p className="mt-3 text-sm text-gray-600">{message}</p>
        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}
