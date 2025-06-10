import React, { useEffect, useRef } from 'react';

const InfiniteCarousel = ({ items = [], scrollSpeed = 1 }) => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !contentRef.current) return;

    // Clone content once to allow seamless scrolling
    const container = containerRef.current;
    const content = contentRef.current;

    // Prevent duplicate clones on re-renders
    if (container.children.length < 2) {
      const clone = content.cloneNode(true);
      container.appendChild(clone);
    }

    let scroll = 0;
    const scrollWidth = content.scrollWidth;

    const animateScroll = () => {
      scroll += scrollSpeed;
      if (scroll >= scrollWidth) {
        scroll = 0;
      }
      container.scrollLeft = scroll;
      requestAnimationFrame(animateScroll);
    };

    const animationId = requestAnimationFrame(animateScroll);

    return () => cancelAnimationFrame(animationId);
  }, [scrollSpeed, items]);

  return (
    <div className="infinite-carousel-wrapper">
      <div className="carousel-scroll" ref={containerRef}>
        <div className="carousel-content" ref={contentRef}>
          {items.map((item, index) => (
            <div className="carousel-item" key={index}>
              <img src={item.url} alt={item.name} className="carousel-img" />
              <div className="carousel-label">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteCarousel;
