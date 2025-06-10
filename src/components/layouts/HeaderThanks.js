import { useState, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';
import { useConfig } from '../ConfigContext.js';

import BookingScanPopup from "../BookingScanPopup.js";
const Header = () => {

    const [isActive, setActive] = useState(false);
    const [isActiveSubMenu, setActiveSubMenu] = useState(false);
    const [isActiveSecondSubMenu, setActiveSecondSubMenu] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const { productTypeData, treatmentTypeData } = useConfig();
    const location = useLocation();

    useEffect(() => {      
        document.body.classList.remove('menu-open');

       


       

    }, []);


    


    const toggleClass = () => {

        if (window.innerWidth > 1200) {
            if (document.querySelector('.hdr_mn').classList.contains("active")) {
                document.querySelector('.hdr_mn').classList.remove('active');
                document.body.classList.remove('menu-open');
                document.querySelector('header .blackbg').classList.remove('active');
                document.querySelector('.mb_menu .close_menu').classList.remove('active');
            } else {
                document.querySelector('.hdr_mn').classList.add('active');
                document.body.classList.add('menu-open');
                document.querySelector('header .blackbg').classList.add('active');
                document.querySelector('.mb_menu .close_menu').classList.add('active');
            }
        } else {
            if (document.querySelector('.mb_menu').classList.contains("active")) {
                document.body.classList.remove('menu-open');
                document.querySelector('.mb_menu').classList.remove('active');
                document.querySelector('.mb_menu').style.display = 'none';
                document.querySelector('header .blackbg').classList.remove('active');
                document.querySelector('.mb_menu .close_menu').classList.remove('active');
            } else {
                document.body.classList.add('menu-open');
                document.querySelector('.mb_menu').classList.add('active');
                document.querySelector('.mb_menu').style.display = 'block';
                document.querySelector('header .blackbg').classList.add('active');
                document.querySelector('.mb_menu .close_menu').classList.add('active');
            }
        }


    }


    const handleSecondMenuClick = () => {
        setActiveSecondSubMenu(!isActiveSecondSubMenu);
    };

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const body = document.querySelector('body');
            if (scrollTop > 48) {
                body.classList.add('scroll');
            } else {
                body.classList.remove('scroll');
            }
        };

        window.addEventListener('scroll', handleScroll);



        return () => {
            window.removeEventListener('scroll', handleScroll);

        };
    }, []);

    useEffect(() => {
        (function (c, l, a, r, i, t, y) {
          c[a] =
            c[a] ||
            function () {
              (c[a].q = c[a].q || []).push(arguments);
            };
          t = l.createElement(r);
          t.async = 1;
          t.src = 'https://www.clarity.ms/tag/' + i;
          y = l.getElementsByTagName(r)[0];
          y.parentNode.insertBefore(t, y);
        })(window, document, 'clarity', 'script', 'i46otsi5xp');
    
    }, []);

    const handleMenuClick = () => {
        setActiveSubMenu(!isActiveSubMenu);
    };
    
    return (
        <>
            <header>
                <div className="container clearfix headthanks">
                    <Link to="/" className="lt"><img src="/images/logo.svg" alt="logo-img" fetchpriority="high" loading="lazy"/></Link>

                   
                    
                </div>

                <BookingScanPopup isOpen={isOpen} onClose={() => setIsOpen(false)} selectedProduct={0}/>

            </header>


        </>
    );
};

export default Header;