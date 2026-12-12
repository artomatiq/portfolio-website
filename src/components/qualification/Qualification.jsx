import React, { useState } from 'react';
import './qualification.css';

const Qualification = () => {
    const [toggleState, setToggleState] = useState(1);

    const toggleTab = (index) => {
        setToggleState(index);
    }
    return (
        <section className="qualification section" id='qualification'>
            <h2 className="section__title">My Journey</h2>
            <span className="section__subtitle">{/*What I Bring*/}</span>

            <div className="qualification__container container">
                <div className="qualification__tabs">

                    <div
                        className={
                            toggleState === 1
                                ? 'qualification__button qualification__active button--flex'
                                : 'qualification__button button--flex'
                        }
                        onClick={() => toggleTab(1)}
                    >
                        <i className="uil uil-graduation-cap qualification__icon"></i>
                        Education
                    </div>

                    <div
                        className={
                            toggleState === 2
                                ? 'qualification__button qualification__active button--flex'
                                : 'qualification__button button--flex'
                        }
                        onClick={() => toggleTab(2)}
                    >
                        <i className="uil uil-briefcase-alt qualification__icon"></i>
                        Experience
                    </div>
                </div>

                <div className="qualification__sections">
                    <div 
                        className={
                            toggleState === 1 
                                ? 'qualification__content qualification__content-active' 
                                : 'qualification__content'
                        }
                    >
                        <div className="qualification__data">
                            <div className='qualification__left'>
                                <h3 className="qualification__title">Web Design</h3>
                                <span className="qualification__subtitle">
                                    sub one
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> 2021 - present
                                </div>
                            </div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div></div>
                        </div>

                        <div className="qualification__data">
                            <div></div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div className='qualification__right'>
                                <h3 className="qualification__title">Art Director</h3>
                                <span className="qualification__subtitle">
                                    sub two
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> 2021 - present
                                </div>
                                
                            </div>
                        </div>

                        <div className="qualification__data">

                            <div className='qualification__left'>
                                <h3 className="qualification__title">Web Development</h3>
                                <span className="qualification__subtitle">
                                    sub three
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> 2021 - present
                                </div>
                            </div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div></div>
                        </div>

                        <div className="qualification__data">
                            <div></div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div className='qualification__right'>
                                <h3 className="qualification__title">UX Expert</h3>
                                <span className="qualification__subtitle">
                                    sub four
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> 2021 - present
                                </div>
                            </div>
                        </div>
                    </div>

                    <div 
                        className={
                            toggleState === 2 
                                ? 'qualification__content qualification__content-active' 
                                : 'qualification__content'
                        }
                    >
                        <div className="qualification__data">
                            <div className='qualification__left'>
                                <h3 className="qualification__title">Web Developer</h3>
                                <span className="qualification__subtitle">
                                    Charlotte-Mecklenburg Schools
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Sep 2026 – Present
                                </div>
                            </div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div></div>
                        </div>

                        <div className="qualification__data">
                            <div></div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div className='qualification__right'>
                                <h3 className="qualification__title">Application Engineer</h3>
                                <span className="qualification__subtitle">
                                    Carolinas Courier Services
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Nov 2024 – Sep 2026
                                </div>
                            </div>
                        </div>

                        <div className="qualification__data">
                            <div className='qualification__left'>
                                <h3 className="qualification__title">Logistics Operations Manager</h3>
                                <span className="qualification__subtitle">
                                    Carolinas Courier Services
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Mar 2022 – Oct 2024
                                </div>
                            </div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div></div>
                        </div>

                        <div className="qualification__data">
                            <div></div>

                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>

                            <div className='qualification__right'>
                                <h3 className="qualification__title">Restaurant Tech Manager</h3>
                                <span className="qualification__subtitle">
                                    Ararat17 Restaurant
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Mar 2020 – Feb 2022
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section >
    );
}
export default Qualification;

