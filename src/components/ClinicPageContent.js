import React, { useState } from "react";
import './FooterContent.css';

const WhistleContentClinic = () => {
  // State to manage content toggle
  const [isExpanded, setIsExpanded] = useState(false);

  const fullContent = `
  <h2>Find the Best Orthodontist Near You at Whistle</h2>
  <p>
    Finding the right orthodontist is essential for achieving a confident and healthy smile. Whistle offers expert orthodontic care with a focus on innovation and personalization. Whether you’re dealing with teeth gaps, deep bites, or crowded teeth, Whistle’s skilled specialists and cutting-edge aligners provide tailored solutions for every patient. With affordable pricing, convenient consultations, and advanced technology, Whistle ensures a seamless journey to your dream smile. Start your transformation today with Whistle and experience orthodontic care that’s truly designed for you. Book your consultation now and take the first step toward a brighter smile!
  </p>

  <h2>Why Choose Whistle for Orthodontic Care?</h2>
  <p>
    Whistle is your trusted partner for achieving a confident, healthy smile. With a team of expert orthodontists, Whistle ensures precision and effectiveness in every treatment. Using cutting-edge technology like 3D imaging and custom-designed aligners, Whistle provides tailored solutions for a wide range of orthodontic issues, including teeth gaps, deep bites, crowded teeth, and more.
  </p>
  <p>
    Affordability is a key focus at Whistle, making high-quality orthodontic care accessible to everyone without compromising on results. The treatment process is simple, efficient, and patient-centered, ensuring comfort and convenience from the initial consultation to the final results.
  </p>
  <p>
    Beyond aligners, Whistle also offers premium dental crowns, addressing comprehensive dental health needs. With a mission to revolutionize orthodontic care and a vision of inspiring confidence, Whistle delivers exceptional results while keeping costs competitive.
  </p>
  <p>
    Choose Whistle for innovative, affordable, and personalized orthodontic care, and start your journey to a radiant smile today.
  </p>

  <h2>Understanding Your Orthodontic Needs</h2>
  <p>
    Orthodontic issues can impact not just your smile but your overall oral health and confidence. Whistle addresses a variety of dental concerns with precision and personalized care, ensuring effective solutions for every patient.
  </p>
  <p>
    If you’re dealing with teeth gaps, Whistle’s aligners gently close spaces to create a seamless smile. For those with a deep bite, the aligners work to realign the upper and lower teeth for a balanced jaw structure. Issues like crossbite and crowded teeth are corrected by gradually shifting misaligned teeth into their ideal positions, improving both aesthetics and functionality.
  </p>
  <p>
    Whistle also treats proclamation by adjusting protruding teeth for a harmonious smile and facial balance. For open bite cases, aligners ensure proper closure of the teeth for better functionality and appearance.
  </p>
  <p>
    Each treatment plan is tailored to the patient’s specific needs, leveraging advanced technology to achieve predictable and long-lasting results for a brighter, healthier smile.
  </p>

  <h2>The Whistle Experience: What Sets Us Apart</h2>
  <p>
    Whistle redefines orthodontic care by blending expertise, advanced technology, and a patient-first approach. Every treatment begins with a detailed consultation to create personalized aligners tailored to address unique dental concerns, such as teeth gaps, deep bites, crossbites, and more. Using 3D imaging and innovative techniques, Whistle ensures precise and effective results.
  </p>
  <p>
    Comfort is key, with aligners designed to fit seamlessly into your lifestyle, offering a discreet and hassle-free solution. Beyond aligners, Whistle provides premium dental crowns for restorative needs. Affordable pricing and comprehensive support further enhance the experience, making Whistle the ultimate choice for transforming your smile.
  </p>

  <h2>Book a Free 3D Scan</h2>
  <p>
    Whistle offers personalized orthodontic solutions for teeth gaps, deep bites, crossbites, crowded teeth, proclamations, and open bites. With advanced technology and expert care, Whistle’s custom aligners provide precise, effective, and comfortable treatments. Achieve a brighter, healthier smile with Whistle’s tailored plans, designed to deliver lasting results and unmatched confidence.
  </p>
  
`;



  const truncatedContent = fullContent.slice(0, 370); // Truncate to the first 1000 characters (adjust as needed)

  const toggleContent = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="whistle-content-career"  style={{
        padding: "20px",
       
        fontSize: "16px", 
      }}>
      <div
        dangerouslySetInnerHTML={{
          __html: isExpanded ? fullContent : truncatedContent,
        }}
      />
      <button
        onClick={toggleContent}
        style={{
          color: "#7D65AC",
          cursor: "pointer",
          background: "none",
          border: "none",
          fontSize: "16px",
          marginTop: "10px",
        }}
      >
        {isExpanded ? "Read Less" : "Read More"}
      </button>
    </div>
  );
};

export default WhistleContentClinic;
