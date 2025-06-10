import React from 'react'
import FormInput from './FormInput';
import CaptchaInput from './CaptchaInput';
import FormCheckbox from './FormCheckbox';

function Form2({ formText, handleFormSubmit, sucessMessage, errors, handleInputChange, isSubmitting, onStateChange, stateList, cityList }) {
    return (
        <section className="lp2-sec4" id="clinic">
            <h2 className="inline-space-lp2">{ formText.form2.title }</h2>
            <form
                id="form2"
                className="inline-space-lp2 lp2-form2"
                onSubmit={ handleFormSubmit }
            >
                { sucessMessage && (
                    <div className="alert alert-success" role="alert">
                        { sucessMessage }
                    </div>
                ) }
                <FormInput name="name" placeholder="Full Name" error={ errors.form2?.name } onChange={ handleInputChange } />
                <FormInput name="phoneNumber" placeholder="Mobile Number" error={ errors.form2?.phoneNumber } onChange={ handleInputChange } />
                <CaptchaInput name="captcha" placeholder="Captcha" />
                <div className="lp2-dropdown-wrap">
                    <select
                        onChange={ (event) => {
                            onStateChange(event);
                        } }
                    >
                        <option>Select City</option>
                        { stateList.map((item) => {
                            return <option name={ item.state } value={ item.city }> { item.state }</option>;
                        }) }
                    </select>
                </div>
                <div className="lp2-dropdown-wrap">
                    <select>
                        <option>Select Location</option>
                        { cityList.map((item) => {
                            return (
                                <option name={ item.clinic_name } value={ item.cityId }> { item.clinic_name }</option>
                            );
                        }) }
                    </select>
                </div>
                <div className="lp2-submit">
                    <button disabled={ isSubmitting }>{ formText.form2.buttonText }</button>
                </div>
                <FormCheckbox
                    name="isConsent1"
                    text="I hereby consent to receive calls / messages from Whistle and its partners and override DND settings."
                />
            </form>
        </section>
    )
}

export default Form2