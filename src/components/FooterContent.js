import React, { useState } from "react";
import './FooterContent.css';

const WhistleContent = () => {
  // State to manage content toggle
  const [isExpanded, setIsExpanded] = useState(false);

  const fullContent = `
    <h2>About Whistle and Smile</h2>
    <p>
      Whistle is a pioneering company committed to transforming orthodontic care through its innovative Teeth Aligners and Dental Crowns. 
      With a vision of "Crafting Smiles, Inspiring Confidence," Whistle is dedicated to making high-quality dental solutions accessible, effective, and convenient.
    </p>
    <p>
      Whistle’s advanced <a href="https://whistle.in/aligners">invisible braces</a> address orthodontic issues, including teeth gaps, deep bites, crossbites, crowded teeth, proclamation, and open bites.
      By harnessing cutting-edge technology, the company provides custom-fit aligners that seamlessly blend comfort and effectiveness, offering patients a hassle-free path to achieving their ideal smile.
    </p>
    <p>
      Beyond Aligners, Whistle also excels in crafting premium Dental Crowns(<a href="https://whistle.in/crowns">Teeth Cap</a>), ensuring robust, aesthetic solutions for restorative dental needs. 
      Whistle’s mission is clear: to revolutionize orthodontic care and empower individuals with brighter, more confident smiles. 
      By blending precision dentistry with advanced technology, Whistle ensures each patient’s journey is tailored, effective, and transformative.
    </p>
    <h2>Whistle Teeth Aligners: Your Trusted Solution for Orthodontic Perfection</h2>
    <p>Whistle teeth aligners offer a cutting-edge approach to address a wide range of dental alignment issues, delivering effective and personalized treatment for the following concerns:</p>
    <h3>Teeth Gap</h3>
    <p>
      Whistle aligners gently and precisely do the <a href="https://whistle.in/treatment/teeth-gaps">teeth gaps treatment</a>, ensuring a seamless and natural alignment. 
      With gradual pressure, they help achieve a balanced and aesthetically pleasing smile.
    </p>
    <h3>Deep Bite</h3>
    <p>
      <a href="https://whistle.in/treatment/deep-bite">Correcting deep bites</a> requires meticulous care. Whistle aligners are designed to reposition teeth and align the upper and lower jaws harmoniously,
      relieving pressure and preventing long-term dental complications.
    </p>
    <h3>Crossbite</h3>
    <p>
      Whistle aligners effectively target <a href="https://whistle.in/treatment/cross-bite">crossbite problems</a> by gradually shifting misaligned teeth into their proper position. 
      This not only improves your smile but also protects against uneven wear and jaw issues.
    </p>
    <h3>Crowded Teeth</h3>
    <p>
      For <a href="https://whistle.in/treatment/crowded-teeth">overcrowded teeth</a>, Whistle aligners create the necessary space by aligning teeth in a structured manner. 
      The result is improved alignment, better oral hygiene, and a radiant smile.
    </p>
    <h3>Proclination</h3>
    <p>
      Whistle aligners skillfully correct <a href="https://whistle.in/treatment/proclination">protruding(buck,bunny or goofy) teeth</a>, bringing them back into alignment. This enhances the overall harmony of your smile and boosts your confidence.
    </p>
    <h3>Open Bite</h3>
    <p>
      Whistle aligners close gaps between the upper and lower teeth when the mouth is closed, ensuring proper bite functionality and improving facial aesthetics.
    </p>
    <h2>Why Whistle is the Perfect Solution for Your Orthodontic Needs</h2>
    <p>Whistle offers a comprehensive and innovative approach to orthodontic care, making it the perfect choice for anyone seeking effective and personalized dental treatment.</p>
    <h3>1. Expertise and Specialist Team</h3>
    <p>
      At Whistle, every treatment is guided by skilled orthodontists and dental experts. The team ensures precision and effectiveness, crafting aligners and dental crowns tailored to each patient’s unique needs.
    </p>
    <h3>2. Advanced Technology</h3>
    <p>
      Whistle uses cutting-edge 3D imaging and advanced technology to create custom-fit aligners that are both comfortable and highly effective.
      This ensures predictable and seamless results for all types of orthodontic issues.
    </p>
    <h3>3. Personalized Treatment Plans</h3>
    <p>
      Whistle prioritizes individual needs by designing treatment plans that address specific dental concerns such as teeth gaps, deep bites, crossbites, crowded teeth, proclamation, and open bites. 
      Each step is customized to achieve the best possible outcome.
    </p>
    <h3>4. Comfort and Convenience</h3>
    <p>
      With Whistle, patients experience a hassle-free treatment process. The aligners are easy to use, discreet, and comfortable, ensuring a seamless journey toward a perfect smile. 
      Additionally, Whistle provides accessible support throughout the treatment process.
    </p>
    <h3>5. Proven Track Record and Quality Assurance</h3>
    <p>
      Whistle upholds the highest standards in quality, ensuring each aligner and dental crown meets rigorous benchmarks. 
      The brand’s commitment to innovation and excellence guarantees reliable and lasting results.
    </p>
    <h3>6. Comprehensive Care Beyond Aligners</h3>
    <p>
      In addition to teeth aligners, Whistle offers premium dental crowns to address restorative dental needs. 
      This holistic approach ensures that every aspect of dental health is taken care of with precision and care.
    </p>
    <h3>7. Affordable Pricing Without Compromise</h3>
    <p>
      Whistle provides its cutting-edge aligners and dental crowns at some of the most competitive prices in the market.
      The company’s commitment to affordability ensures that high-quality orthodontic care is accessible to everyone without sacrificing results or service quality.
    </p>
    <h3>Why Choose Whistle?</h3>
    <p>
      Whistle combines expertise, advanced technology, personalized care, and a commitment to excellence to revolutionize orthodontic care. 
      Whether you’re looking to correct alignment issues or restore your smile, Whistle delivers a brighter, more confident smile tailored to your needs.
    </p>
    <p>Choose Whistle - "Crafting Smiles, Inspiring Confidence."</p>
  `;

  const truncatedContent = fullContent.slice(0, 370); // Truncate to the first 1000 characters (adjust as needed)

  const toggleContent = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="whistle-content"  style={{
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

export default WhistleContent;
