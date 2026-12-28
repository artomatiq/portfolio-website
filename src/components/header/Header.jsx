import React, { useEffect, useState } from 'react';
import './header.css';

const Header = () => {

    const [Toggle, showMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('home');

    // Scroll-aware bar + live section highlight (rAF-throttled, passive listener).
    useEffect(() => {
        const ids = ['home', 'portfolio', 'about', 'skills', 'qualification', 'contact'];
        let ticking = false;
        const update = () => {
            ticking = false;
            setScrolled(window.scrollY > 20);
            const line = window.innerHeight * 0.4;
            let current = 'home';
            let best = -Infinity;
            for (const id of ids) {
                const el = document.getElementById(id);
                if (!el) continue;
                const top = el.getBoundingClientRect().top;
                if (top <= line && top > best) {
                    best = top;
                    current = id;
                }
            }
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
            setActive(current);
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    const linkClass = (id) => (active === id ? 'nav__link active-link' : 'nav__link');

    // On phones the links live in a bottom sheet: close it once a section is picked.
    const closeMenu = () => showMenu(false);

    const scrollToTop = (e) => {
        if (e) {
            e.preventDefault();
        }
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        scrollToTop();

        const hiddenHeaderElements = document.querySelectorAll('.header-hidden');

        hiddenHeaderElements.forEach(element => {
            setTimeout(() => {
                element.classList.add('header-show');
            }, 3900);
        })

        const logo = document.querySelector('.nav__logo')
        const toggle = document.querySelector('.nav__toggle')

        setTimeout(() => {
            logo.classList.add('show');
            toggle.classList.add('show');
        }, 3900);

    }, []);

    return (
        <header className={scrolled ? "header header--scrolled" : "header"}>
            <nav className="nav">
                <a href="index.html" className="nav__logo hide">artomatiq</a>

                <div className={Toggle ? 'nav__menu show-menu' : 'nav__menu'}>
                    <ul className="nav__list grid">
                        <li className="nav__item header-hidden">
                            <a href="#home" className={linkClass('home')} onClick={(e) => { scrollToTop(e); closeMenu(); }}>
                                <i className="uil uil-estate nav__icon"></i>Home
                            </a>
                        </li>

                        <li className="nav__item header-hidden">
                            <a href="#portfolio" className={linkClass('portfolio')} onClick={closeMenu}>
                                <i className="uil uil-scenery nav__icon"></i>Projects
                            </a>
                        </li>

                        <li className="nav__item header-hidden">
                            <a href="#about" className={linkClass('about')} onClick={closeMenu}>
                                <i className="uil uil-user nav__icon"></i>About
                            </a>
                        </li>

                        <li className="nav__item header-hidden">
                            <a href="#skills" className={linkClass('skills')} onClick={closeMenu}>
                                <i className="uil uil-file-alt nav__icon"></i>Skills
                            </a>
                        </li>

                        <li className="nav__item header-hidden">
                            <a href="#qualification" className={linkClass('qualification')} onClick={closeMenu}>
                                <i className="uil uil-file-alt nav__icon"></i>My Journey
                            </a>
                        </li>

                        <li className="nav__item header-hidden">
                            <a href="#contact" className={linkClass('contact')} onClick={closeMenu}>
                                <i className="uil uil-message nav__icon"></i>Contact
                            </a>
                        </li>
                    </ul>

                    <i className='uil uil-times nav__close' onClick={() => showMenu(!Toggle)}></i>
                </div>

                <div className="nav__toggle hide" onClick={() => showMenu(!Toggle)}>
                    <i className='uil uil-apps apps-icon' ></i>
                </div>
            </nav>
        </header>
    );
}

export default Header;