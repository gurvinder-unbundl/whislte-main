import { useEffect, useState } from "react";

const CaptchaInput = ({ name, placeholder, setFormData,handleInputChange,error,formId }) => {
    const [captcha, setCaptcha] = useState("");

    useEffect(() => {
        generateNumericCaptcha();
    }, []);

    function generateNumericCaptcha() {
        const charset = "0123456789";
        const captchaLength = 3;
        let generatedCaptcha = "";

        for (let i = 0; i < captchaLength; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            generatedCaptcha += charset[randomIndex];
        }

        setCaptcha(generatedCaptcha);

        // Ensure setFormData is a function before calling it
        if (typeof setFormData === "function") {
            setFormData((prevData) => ({
                ...prevData,
                [formId]: {
                    ...prevData[formId],
                    captcha: generatedCaptcha, // Store captcha specific to this form
                },
            }));
        }
    }

    return (
        <div className="lp2-captcha-wrap">
             <div className="captcha-inner-div">
            <input name={name} placeholder={placeholder} onChange={handleInputChange} maxLength={3} minLength={3} required />
            {error && <div className="error-message">{error}</div>}
            </div>
            <div className="captcha-img">{captcha}</div>
        </div>
    );
};

export default CaptchaInput;
