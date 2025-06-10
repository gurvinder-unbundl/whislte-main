import React, { useState } from "react";
import './FooterContent.css';

const WhistleContentCareer = () => {
  // State to manage content toggle
  const [isExpanded, setIsExpanded] = useState(false);

  const fullContent = `
  <h2>Careers at Whistle</h2>
  <p>
    At Whistle, we are revolutionizing the dental industry with cutting-edge solutions for teeth aligners and dental crowns. Our mission is to bring accessible, innovative, and high-quality dental treatments to everyone, solving issues like cross bites, deep bites, teeth gaps, proclamation, crowded teeth, and open bites. 
  </p>
  <p>
    By joining us, you’ll be part of a team transforming smiles and lives, one treatment at a time.
  </p>

  <h2>Why Work at Whistle?</h2>
  <h3>Innovative Dental Solutions:</h3>
  <p>
    Whistle combines state-of-the-art technology with expert care to redefine dental treatment delivery.
  </p>
  <h3>Transforming Lives:</h3>
  <p>
    Each smile we enhance represents our commitment to improving confidence and well-being.
  </p>
  <h3>Dynamic Growth:</h3>
  <p>
    Be part of an organization expanding rapidly across cities and making a tangible difference in dental healthcare.
  </p>
  <h3>Passionate Team:</h3>
  <p>
    Work alongside dedicated professionals passionate about creating a seamless dental care experience for our customers.
  </p>

  <h2>Life at Whistle</h2>
  <h3>Empowered Learning:</h3>
  <p>
    Dive into continuous learning opportunities to grow your career in the dental and healthcare industry.
  </p>
  <h3>Purpose-Driven Work:</h3>
  <p>
    Experience the satisfaction of directly impacting people's lives by transforming their smiles.
  </p>
  <h3>Inclusive Culture:</h3>
  <p>
    Join a diverse and inclusive team that encourages creativity and supports your ambitions.
  </p>
  <h3>Well-Being Focus:</h3>
  <p>
    Participate in wellness programs and activities that ensure work-life harmony.
  </p>

  <h2>Benefits We Offer</h2>
  <h3>Competitive salary packages:</h3>
  <p>
    Including performance-based incentives and ESOPs.
  </p>
  <h3>Comprehensive health coverage:</h3>
  <p>
    For you and your family.
  </p>
  <h3>Paid time off, parental leave, and flexible work policies:</h3>
  <p>
    We support you in maintaining a healthy work-life balance.
  </p>
  <h3>Career development opportunities:</h3>
  <p>
    Through training, mentorship, and leadership programs.
  </p>
  <h3>On-site meals/snacks and wellness programs:</h3>
  <p>
    To support your health.
  </p>
  <h3>Vibrant team culture:</h3>
  <p>
    With regular events, celebrations, and activities.
  </p>

  <h2>Current Opportunities</h2>
  <p>
    Explore exciting roles across various functions. Whether you’re a fresh graduate eager to learn or a seasoned professional, there’s a place for you at Whistle.
  </p>
  <h3>Key Departments:</h3>
  <ul>
    <li>Dental Technology & Innovation</li>
    <li>Clinical Operations</li>
    <li>Marketing & Branding</li>
    <li>Customer Success & Care</li>
    <li>Sales & Business Development</li>
  </ul>

  <h2>Our Achievements</h2>
  <ul>
    <li>Helped transform 3 million smiles across the country.</li>
    <li>Present in 550+ locations, delivering innovative dental solutions.</li>
    <li>35000+ successful treatments in cross bites, deep bites, teeth gaps, proclamation, crowded teeth, and open bites.</li>
    <li>1200+ expert dentists and orthodontists on board.</li>
  </ul>

  <h2>Join Our Mission</h2>
  <p>
    Are you ready to shape the future of dental care? At Whistle, we are committed to creating a positive impact, one smile at a time. Discover your opportunity to grow, innovate, and make a difference with us.
  </p>
  <p>Explore Open Positions and Apply Now.</p>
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

export default WhistleContentCareer;
