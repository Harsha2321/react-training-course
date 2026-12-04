
import { useState, useRef, useEffect } from "react";

export default function OTPVerification() {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef([]);
    const isComplete = otp.every((digit) => digit !== "");
    useEffect(() => {
        if (isComplete) {
            console.log("OTP Completed:", otp.join(""));
        }
    }, [otp, isComplete]);

    const handleChange = (e, index) => {

        const value = e.target.value;
        if (!/^\d$/.test(value)) {
            return;
        }

        const updatedOTP = [...otp];

        updatedOTP[index] = value;

        setOtp(updatedOTP);
        if (index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {

        if (e.key === "Backspace") {

            e.preventDefault();

            const updatedOTP = [...otp];

            if (otp[index] !== "") {

                updatedOTP[index] = "";
                setOtp(updatedOTP);

            } else if (index > 0) {

                inputRefs.current[index - 1].focus();

                updatedOTP[index - 1] = "";
                setOtp(updatedOTP);
            }
        }
        if (e.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1].focus();
        }
        if (e.key === "ArrowRight" && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handlePaste = (e) => {

        e.preventDefault();

        const pastedValue = e.clipboardData
            .getData("text")
            .trim();
        if (!/^\d{6}$/.test(pastedValue)) {
            return;
        }

        setOtp(pastedValue.split(""));
        inputRefs.current[5].focus();
    };

    const handleVerify = () => {

        if (isComplete) {
            alert("OTP Verified: " + otp.join(""));
        }
    };
    const handleReset = () => {

        setOtp(["", "", "", "", "", ""]);

        inputRefs.current[0].focus();
    };


    return (

        <div className="otp-wrapper">

            <div className="otp-card">

                <h2>OTP Verification</h2>

                <p>Enter your 6-digit OTP</p>

                <div className="otp-box">

                    {otp.map((digit, index) => (

                        <input
                            key={index}
                            type="text"
                            value={digit}
                            maxLength={1}
                            inputMode="numeric"
                            ref={(element) => {
                                inputRefs.current[index] = element;
                            }}
                            onChange={(e) => handleChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            onPaste={handlePaste}
                            aria-label={`OTP digit ${index + 1}`}
                        />

                    ))}

                </div>

                <button
                    onClick={handleVerify}
                    disabled={!isComplete}
                >
                    Verify OTP
                </button>

                <button
                    onClick={handleReset}
                    className="reset-btn"
                >
                    Reset
                </button>

            </div>

        </div>
    );
}
