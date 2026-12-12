import React, { useEffect } from 'react';
import './projects.css';

import ccsExpeditedImg from '../../assets/ccs-expedited.png'
import activityImg from '../../assets/activity-brainstorm.png'

import tweetyBirdVid from '../../assets/trimmed.mp4'
import ccsWebsiteDemoVid from '../../assets/CCS_Website_Demo.mp4'
import friendslistVid from '../../assets/auth-friendslist.mp4'


const Portfolio = () => {



    const handleTweetyClick = () => {
        window.open('https://tweety-bird.vercel.app/', '_blank');
    };

    const handleCcsWebsiteClick = () => {
        window.open('https://carolinascourier.com/', '_blank')
    }

    const handleCcsClick = () => {
        window.open('https://ccs-expedited.vercel.app/', '_blank');
    };

    useEffect(() => {

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // const project = entry.target.querySelector('.project');
                const title = entry.target.querySelector('.project-title');
                const description = entry.target.querySelector('.project-description');
                const buttons = entry.target.querySelector('.project-buttons');
                if (entry.isIntersecting) {
                    // project.classList.add('show')
                    title.classList.add('show')
                    description.classList.add('show')
                    buttons.classList.add('show')
                } else {
                    // project.classList.remove('show')
                    title.classList.remove('show')
                    description.classList.remove('show')
                    buttons.classList.remove('show')
                }
            })
        }, { threshold: 0.20 })

        const projectContainers = document.querySelectorAll('.project-container')

        projectContainers.forEach(container => {
            observer.observe(container)
        });

        return () => {
            projectContainers.forEach(container => {
                observer.unobserve(container);
            });
            observer.disconnect();
        };

    }, []);


    return (
        <section className="portfolio section" id='portfolio'>
            <h2 className="section__title hide"><span className='hide'>My Projects</span></h2>

            <div id='projects'>
                <div className='project-container ccs-ticket'>
                    <div className="project-image">
                        <div className="smartphone-frame">
                            <iframe
                                src="https://www.youtube.com/embed/vhvBROyRnOw?autoplay=1&mute=1&loop=1&playlist=vhvBROyRnOw&controls=0&rel=0"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                                title="CCS Ticket Platform Demo"
                            />
                            <div className="smartphone-screen-overlay" />
                        </div>
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>AWS Event-Driven Logistics Ticket Processor</h2>
                        <p className='project-description ccs-ticket hide'>An AWS-based logistics and ticket-processing platform built for a real trucking operation to digitize paper load tickets and automate invoice workflows. Uses OCR-based document scanning via OpenCV and Amazon Textract, event-driven AWS infrastructure, Google Sheets and Apps Script integrations, and real-time operational dashboards for ticket validation, invoice generation, bookkeeping, and driver management.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/ccs-ticket-backend" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                            <a href="https://carolinascourier.com/ticket/login" className="project-button hide" rel="noreferrer" target="_blank">VISIT   <i className="uil uil-external-link-alt"></i></a>
                        </div>
                    </div>
                </div>

                <div className='project-container tweety'>
                    <div className="project-image">
                        {/* <video className='project hide' id='tweety-bird' src={tweetyBirdVid} draggable="false" loop autoPlay muted playsInline onClick={handleTweetyClick} /> */}
                        <video className='project' id='tweety-bird' src={tweetyBirdVid} draggable="false" loop autoPlay muted playsInline onClick={handleTweetyClick} />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>Tweety Bird: The X-Scape</h2>
                        <p className='project-description tweety hide'>A Twitter vs Elon Musk's X rivalry themed clone of the popular game Flappy Bird—developed using HTML, CSS and JavaScript.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/tweetie-bird" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                            <a href="https://tweety-bird.vercel.app/" className="project-button hide" rel="noreferrer" target="_blank">TRY IT   <i className="uil uil-play"></i></a>
                        </div>
                    </div>
                </div>

                <div className='project-container ccs-website'>
                    <div className="project-image">
                        {/* <video className='project hide' id='ccs-website' src={ccsWebsiteDemoVid} draggable="false" loop autoPlay muted playsInline onClick={handleCcsWebsiteClick} /> */}
                        <video className='project' id='ccs-website' src={ccsWebsiteDemoVid} draggable="false" loop autoPlay muted playsInline onClick={handleCcsWebsiteClick} />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>Courier Business Website</h2>
                        <p className='project-description tweety hide'>A website for a real local courier business with a fully responsive, modern design optimized for seamless user experience across mobile, tablet, and desktop devices. Features animations, a contact form, and a dynamic quote request form with scheduling validation and address autocomplete powered by the Google Maps API.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/ccs-website" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                            <a href="https://carolinascourier.com/" className="project-button hide" rel="noreferrer" target="_blank">TRY IT   <i className="uil uil-play"></i></a>
                        </div>
                    </div>
                </div>

                <div className='project-container ccs-expedited'>
                    <div className="project-image">
                        {/* <img className='project hide' src={ccsExpeditedImg} alt='project snapshot' draggable="false" onClick={handleCcsClick} /> */}
                        <img className='project' src={ccsExpeditedImg} alt='project snapshot' draggable="false" onClick={handleCcsClick} />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>
                            Courier Admin Dash
                            <p>still in development...</p>
                        </h2>
                        <p className='project-description ccs-expedited hide'>An admin panel for Carolina's Courier Services. The frontend is built with HTML, CSS, JavaScript and React. On the backend, we have Node, Express and MySQL. The driver version of the app implements clock-in functionality, generating time logs in a MySQL database, which the admin then uses to track real-time activity and generate reports. The admin can also assign hourly rates to drivers and easily manage accounts payable.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/ccs-expedited" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                            <a href="https://ccs-expedited.vercel.app/" className="project-button hide" rel="noreferrer" target="_blank">TRY IT   <i className="uil uil-eye"></i></a>
                        </div>
                    </div>
                </div>

                <div className='project-container friendslist'>
                    <div className="project-image">
                        {/* <video className='project hide' id='tweetyBird' src={friendslistVid} draggable="false" loop autoPlay muted playsInline /> */}
                        <video className='project' id='tweetyBird' src={friendslistVid} draggable="false" loop autoPlay muted playsInline />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>Auth Friendslist</h2>
                        <p className='project-description friendslist hide'>Features client authorization using localStorage and CRUD functional operations. After logging in, a user is able to fetch a list of friends from the server and add custom friends using a form. For testing of the routes, HTTPie was used.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/web-module-project-client-auth" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                            {/* <a href="#" className="project-button hide" rel="noreferrer" target="_blank">DEMO   <i className="uil uil-eye"></i></a> */}
                        </div>
                    </div>
                </div>

                <div className='project-container activity'>
                    <div className="project-image">
                        {/* <img className='project hide' src={activityImg} alt='project snapshot' draggable="false" /> */}
                        <img className='project' src={activityImg} alt='project snapshot' draggable="false" />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>Activity API</h2>
                        <p className='project-description activity hide'>A single-page React application made using Redux for generating random activities from an API based on the number of participants, activity type, and price. Middleware are used for creating asynchronous action creators and implementing conditional rendering of multiple interdependent components.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/web-module-project-async-redux" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                            {/* <a href="#" className="project-button hide" rel="noreferrer" target="_blank">DEMO   <i className="uil uil-eye"></i></a> */}
                        </div>
                    </div>
                </div>
            </div>


        </section>
    );
}
export default Portfolio;