import React, { useEffect, useState, useRef } from 'react';
import axios from "axios";
function PostComment({blog_id}) {

    const [sucessMessage, setSucessMessage] = useState(null);
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        comment: '',
    });
    const [agreeChecked, setAgreeChecked] = useState(false); // State for checkbox

    const errorRef = useRef(null); // Create a ref for the input with an error
  

    const closePopup = () => {
        setErrors({})
    };

   
    const handleCheckboxChange = (event) => {
        setAgreeChecked(event.target.checked);
    };
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name || !formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        if (!formData.email || !formData.email.trim()) {
            newErrors.email = 'Email is required';
        }

        if (!formData.comment || !formData.comment.trim()) {
            newErrors.comment = 'Comment is required';
        }
        // Add more validation rules for other fields if needed
        return newErrors;
    };

    const handleBookingForm = async (event) => {
        try {
            event.preventDefault();

            const newErrors = validateForm();
            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
                if (errorRef.current) {
                    errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            const bookingResult = await axios({
                method: "post",
                url: `${process.env.REACT_APP_API_URL}addBlogComment`,
                headers: {
                    "Content-Type": "application/json",
                },
                data: {
                    name: formData.name,
                    email: formData.email,
                    comment: formData.comment,
                    blog_id: blog_id,
                },
            });

            if (bookingResult.status === 201) {
                setSucessMessage('Your comment has been added successfully')
                setTimeout(() => {
                    setSucessMessage(null);
                    closePopup();

                }, 5000);
                setFormData({
                    name: '',
                    email: '',
                    comment: '',
                });

            } else {
                console.error('Failed to submit form: ', bookingResult.status);
            }
        } catch (error) {
            console.error('Error submitting form: ', error);
        }
    };

    return (


        <div className="popup_call">
            <div className="rt">
                <form onSubmit={handleBookingForm}>
                    {sucessMessage &&
                        <div className="alert alert-success" role="alert">
                            {sucessMessage}
                        </div>
                    }
                    <div className="t1">Write a <span>Comment</span></div>
                    <div className="bx">
                        <div className="ic"><img src="/images/frm_name.svg"  alt='name-img'/></div>
                        <input className="inp" type="text" placeholder="enter your name *" name="name" value={formData.name} onChange={handleInputChange} ref={errors.name ? errorRef : null} />
                    </div>
                    {errors.name && <div className="error">{errors.name}</div>}

                    <div className="bx">
                        <div className="ic"><img src="/images/frm_email.svg"  alt='email-img'/></div>
                        <input className="inp" type="text" placeholder="enter your email *" name="email" value={formData.email} onChange={handleInputChange} />
                    </div>
                    {errors.email && <div className="error">{errors.email}</div>}

                    <div className="bx">
                        <div className="ic"><img src="/images/frm_message.svg"  alt='message-img'/></div>
                        <textarea className="inp" type="text" placeholder="write comment here" name="comment" value={formData.comment} onChange={handleInputChange}></textarea>
                    </div>
                    {errors.comment && <div className="error">{errors.comment}</div>}

                    <div className="agree">
                        <div className="l">
                            <label className="frm_cnt">
                                <input type="checkbox" onChange={handleCheckboxChange} />
                                <span className="checkmark"></span>
                            </label>
                        </div>
                        <div className="r">I agree to allow Whistle and its partners to contact me. </div>
                    </div>
                    <button type="submit">Post Comment</button>

                </form>
            </div>
        </div>
    );
}
export default PostComment;