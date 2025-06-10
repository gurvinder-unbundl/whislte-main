import React from 'react';
import FormInput from "./FormInput";
import FormCheckbox from "./FormCheckbox";
import OtpInput from './OtpInput';

function Form1Otp({
  formText,
  handleFormSubmit,
  sucessMessage,
  errors,
  handleInputChange,
  isSubmitting,
  couponField = false,
  isSubmit,           // Boolean indicating if OTP flow is active
  handleVerifyOtp,    // Function to verify OTP and submit final data
  enteredOtp,         // OTP value entered by the user
  setEnteredOtp,      // Function to update the OTP value
  otpMessage,         // OTP status message
  timer,              // Timer value (in seconds)
  timerActive,        // Boolean indicating whether the timer is active
  handleResendClick   // Function to handle OTP resend
}) {
  return (
    <section className="lp2-sec1" id="cost">
      <h1 className="inline-space-lp2">{formText.form1.title}</h1>
      <form
        id="form1"
        className="inline-space-lp2 lp2-form1"
        onSubmit={isSubmit ? handleVerifyOtp : handleFormSubmit}
      >
        {sucessMessage && (
          <div className="alert alert-success" role="alert">
            {sucessMessage}
          </div>
        )}
        <div className={`lp2-form1a ${couponField ? "four-fields" : "three-fields"}`}>
          <FormInput
            name="name"
            placeholder="Full Name"
            error={errors.form1?.name}
            onChange={handleInputChange}
          />
          <FormInput
            name="phoneNumber"
            placeholder="Mobile Number"
            error={errors.form1?.phoneNumber}
            onChange={handleInputChange}
          />
          {couponField && (
            <FormInput
              name="coupon"
              placeholder="Enter Coupon Code"
              error={errors.form1?.coupon}
              onChange={handleInputChange}
            />
          )}
          {/* OTP field is always rendered, but disabled until isSubmit becomes true */}
          <OtpInput
            name="otp"
            placeholder="Enter OTP"
            value={enteredOtp}
            onChange={handleInputChange}
            error={errors.form1?.otp}
            disabled={!timerActive}
            otpMessage={otpMessage}
            timer={timer}
            
          />
        </div>
        <div className="lp2-form1botp">
          <FormCheckbox
            name="isConsent1"
            text="I hereby consent to receive calls / messages from Whistle and its partners and override DND settings."
          />
          {/* When not in OTP flow, show the normal submit button */}
          {!isSubmit ? (
            <button disabled={isSubmitting} className="Otp-button">
              {isSubmitting?"Please Wait...":formText.form1.buttonText}
            </button>
          ) : (
            // When in OTP flow, show the OTP buttons
            <div className="otp-buttons">
              <button
                type="button"
                disabled={timerActive}
                onClick={handleResendClick}
              >
                Resend OTP
              </button>
              <button
                type="submit"
                disabled={!timerActive}
                onClick={handleVerifyOtp}
              >
                Verify OTP
              </button>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

export default Form1Otp;
