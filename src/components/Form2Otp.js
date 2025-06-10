import React from 'react';
import FormInput from './FormInput';
import OtpInput from './OtpInput';
import FormCheckbox from './FormCheckbox';

function Form2Otp({
  formText,
  handleFormSubmit,
  sucessMessage,
  errors,
  handleInputChange,
  isSubmitting,
  onStateChange,
  stateList,
  cityList,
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
    <section className="lp2-sec4" id="clinic">
      <h2 className="inline-space-lp2">{formText.form2.title}</h2>
      <form
        id="form2"
        className={`inline-space-lp2 lp2-form2 ${couponField ? "four-fields" : "three-fields"}`}
        onSubmit={isSubmit ? handleVerifyOtp : handleFormSubmit}
      >
        {sucessMessage && (
          <div className="alert alert-success" role="alert">
            {sucessMessage}
          </div>
        )}

        <FormInput
          name="name"
          placeholder="Full Name"
          error={errors.form2?.name}
          onChange={handleInputChange}
        />
        <FormInput
          name="phoneNumber"
          placeholder="Mobile Number"
          error={errors.form2?.phoneNumber}
          onChange={handleInputChange}
        />

        {/* OTP Section (Replacing Captcha) */}
        <OtpInput
          name="otp"
          placeholder="Enter OTP"
          value={enteredOtp}
          onChange={handleInputChange}
          error={errors.form2?.otp}
          disabled={!timerActive}
          otpMessage={otpMessage}
          timer={timer}
        />

        <div className="lp2-dropdown-wrap">
          <select name="state" onChange={onStateChange}>
            <option>Select City</option>
            {stateList.map((item, index) => (
              <option key={index} value={item.city}>{item.state}</option>
            ))}
          </select>
        </div>

        <div className="lp2-dropdown-wrap">
          <select name="city">
            <option>Select Location</option>
            {cityList.map((item, index) => (
              <option key={index} value={item.cityId}>{item.clinic_name}</option>
            ))}
          </select>
        </div>

        {couponField && (
          <div className="lp2-dropdown-wrap">
            <FormInput
              name="coupon"
              placeholder="Enter Coupon Code"
              error={errors.form2?.coupon}
              onChange={handleInputChange}
            />
          </div>
        )}

        <div className="lp2-submit">
          {!isSubmit ? (
            <button disabled={isSubmitting}>
              {isSubmitting?"Please Wait...":formText.form2.buttonText}
            </button>
          ) : (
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
              >
                Verify OTP
              </button>
            </div>
          )}
        </div>

        <FormCheckbox
          name="isConsent1"
          text="I hereby consent to receive calls / messages from Whistle and its partners and override DND settings."
        />
      </form>
    </section>
  );
}

export default Form2Otp;
