import React from 'react'
import FormInput from "./FormInput";
import CaptchaInput from "./CaptchaInput.js";
import FormCheckbox from "./FormCheckbox";

function Form1({formText, handleFormSubmit, sucessMessage, errors, handleInputChange, isSubmitting}) {
    return (
        <section className="lp2-sec1" id="cost">
            <h1 className="inline-space-lp2">{ formText.form1.title }</h1>
            <form
                id="form1"
                className="inline-space-lp2 lp2-form1"
                onSubmit={ handleFormSubmit }
            >
                { sucessMessage && (
                    <div className="alert alert-success" role="alert">
                        { sucessMessage }
                    </div>
                ) }
                <div className="lp2-form1a">
                    <FormInput name="name" placeholder="Full Name" error={ errors.form1?.name } onChange={ handleInputChange } />
                    <FormInput name="phoneNumber" placeholder="Mobile Number" error={ errors.form1?.phoneNumber } onChange={ handleInputChange } />
                    <CaptchaInput name="captcha" placeholder="Captcha" />
                </div>
                {/* {errors.name && errors.name}
          {errors.phoneNumber && errors.phoneNumber}
          {errors.captcha && errors.captcha} */}
                <div className="lp2-form1b">
                    <FormCheckbox
                        name="isConsent1"
                        text="I hereby consent to receive calls / messages from Whistle and its partners and override DND settings."
                    />
                    <button disabled={ isSubmitting }>{ formText.form1.buttonText }</button>
                </div>
            </form>
        </section>
    )
}

export default Form1