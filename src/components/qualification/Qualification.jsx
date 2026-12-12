import React, { useState } from 'react';
import './qualification.css';

const Qualification = () => {
    const [toggleState, setToggleState] = useState(1);

    const toggleTab = (index) => {
        setToggleState(index);
    }
    return (
        <section className="qualification section" id='qualification'>
            <h2 className="section__title hide"><span className='hide'>My Journey</span></h2>
            <span className="section__subtitle">{/*What I Bring*/}</span>

            <div className="qualification__container container subsection hide">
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
                                <h3 className="qualification__title">Certified Machine Learning Specialist</h3>
                                <span className="qualification__subtitle">
                                    Amazon Web Services
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Oct '25 - Dec '25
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
                                <h3 className="qualification__title">Certified AI Practitioner</h3>
                                <span className="qualification__subtitle">
                                    Amazon Web Services
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> July '25 - Aug '25
                                </div>
                            </div>
                        </div>

                        <div className="qualification__data">
                            <div className='qualification__left'>
                                <h3 className="qualification__title">Certified Cloud Solutions Architect</h3>
                                <span className="qualification__subtitle">
                                    Amazon Web Services
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Feb '25 - Apr '25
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
                                <h3 className="qualification__title">Fullstack Web Developer</h3>
                                <span className="qualification__subtitle">
                                    Bloom Institute of Technology
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Apr '23 - Feb '24
                                </div>
                            </div>
                        </div>

                        <div className="qualification__data">
                            <div className='qualification__left'>
                                <h3 className="qualification__title">B.S. Neuroscience</h3>
                                <span className="qualification__subtitle">
                                    UCLA
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Sep '19 - Sep '21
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
                            <div></div>
                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>
                            <div className='qualification__right'>
                                <h3 className="qualification__title">Web Developer</h3>
                                <span className="qualification__subtitle">
                                    Charlotte-Mecklenburg Schools
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Sep '26 - present
                                </div>
                            </div>
                        </div>

                        <div className="qualification__data">
                            <div className='qualification__left'>
                                <h3 className="qualification__title">Application Engineer</h3>
                                <span className="qualification__subtitle">
                                    Carolinas Courier Services
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Nov '24 - Sep '26
                                </div>
                            </div>
                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>
                        </div>

                        <div className="qualification__data">
                            <div></div>
                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>
                            <div className='qualification__right'>
                                <h3 className="qualification__title">Logistics Operations Manager</h3>
                                <span className="qualification__subtitle">
                                    Carolinas Courier Services
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Mar '22 - Oct '24
                                </div>
                            </div>
                        </div>

                        <div className="qualification__data">
                            <div className='qualification__left'>
                                <h3 className="qualification__title">Restaurant Tech Manager</h3>
                                <span className="qualification__subtitle">
                                    Ararat 17
                                </span>
                                <div className="qualification__calendar">
                                    <i className="uil uil-calendar-alt"></i> Mar '20 - Feb '22
                                </div>
                            </div>
                            <div className='qualification__timeline'>
                                <span className="qualification__rounder"></span>
                                <span className="qualification__line"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}
export default Qualification;

