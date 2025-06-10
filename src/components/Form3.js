import React from 'react'
import FormInput from "./FormInput";
import CaptchaInput from "./CaptchaInput.js";
import FormCheckbox from "./FormCheckbox";


function Form3({formText, handleFormSubmit, sucessMessage, errors, handleInputChange, isSubmitting,setFormData}) {
    
      
    return (
        <section className="lp2-sec1" id="cost">
            <h2 className="inline-space-lp2">{ formText.form3.title }</h2>
            <h3 className='inline-space-subhead'>{formText.form3.subtitle }</h3>
            <form
                id="form3"
                className="inline-space-lp2 lp2-form1"
                onSubmit={ handleFormSubmit }
            >
                { sucessMessage && (
                    <div className="alert alert-success" role="alert">
                        { sucessMessage }
                    </div>
                ) }
                <div className="lp2-form1a">
                    <FormInput name="name" placeholder="Full Name" error={ errors.form3?.name } onChange={ handleInputChange } />
                    <FormInput name="phoneNumber" placeholder="Mobile Number" error={ errors.form3?.phoneNumber } onChange={ handleInputChange } />
                    <CaptchaInput name="captcha" placeholder="Captcha" setFormData={setFormData} handleInputChange={handleInputChange}  onChange={handleInputChange} error={ errors.form3?.captcha } formId="form3" />
                </div>
                {/* {errors.name && errors.name}
          {errors.phoneNumber && errors.phoneNumber}
          {errors.captcha && errors.captcha} */}
                <div className="lp2-form1b">
                    <FormCheckbox
                        name="isConsent1"
                        text="I hereby consent to receive calls / messages from Whistle and its partners and override DND settings."
                    />
                   <button disabled={isSubmitting}>
  {isSubmitting ? "Submitting..." : formText.form3.buttonText}
</button>
                </div>
            </form>
        </section>
    )
}

export default Form3