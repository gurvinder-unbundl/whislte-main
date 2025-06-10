import React from 'react';

const OtpInput = (props) => {
  return (
   
        <div>
      <input 
        name={props.name}
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
        className={`Otp-input ${props.className || ''}`}
        disabled={props.disabled}
      />
      <div className='otp-text-div'>
      {props.error && (
        <div className="error-message">
          {props.error}
        </div>
      )}
      
      {props.otpMessage && (
        <div className={`otp-message ${props.otpMessage === "OTP Verification Failed" ? "failed-message" : ""}`}>
          {props.otpMessage}
        </div>
      )}
      {typeof props.timer !== 'undefined' && (
        <div className="otp-timer"  style={{ display: props.disabled ? "none" : "block" }}>
          You can resend OTP after: {Math.floor(props.timer / 60)}:
          {props.timer % 60 < 10 ? "0" : ""}{props.timer % 60}
        </div>
      )}
      </div>
    </div>
  );
};

export default OtpInput;
