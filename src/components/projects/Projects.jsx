import React, { useEffect } from 'react';
import './projects.css';

import fourkitesImg from '../../assets/fourkites-dispatch-bot.webp'
import e2openImg from '../../assets/e2open-freight-bots.webp'
import schoolLinksImg from '../../assets/servicenow-school-links.webp'

import LazyVideo from './LazyVideo'
import tweetyBirdVid from '../../assets/trimmed.mp4'
import ccsWebsiteDemoVid from '../../assets/CCS_Website_Demo.mp4'


const Portfolio = () => {



    const handleTweetyClick = () => {
        window.open('https://tweety-bird.vercel.app/', '_blank');
    };

    const handleCcsWebsiteClick = () => {
        window.open('https://carolinascourier.com/', '_blank')
    }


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
                                loading="lazy"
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

                <div className='project-container fourkites'>
                    <div className="project-image">
                        <img className='project' src={fourkitesImg} alt='AI dispatch bot architecture diagram' draggable="false" loading="lazy" decoding="async" />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>AI Dispatch Bot</h2>
                        <p className='project-description tweety hide'>An email bot that removes a manual dispatch step for a trucking company. An admin forwards a load email, Amazon Bedrock (DeepSeek) extracts the load ID and driver, and the bot assigns the driver's phone as the tracking asset through the FourKites API, then replies with the result. Built on SES, S3, SQS and an EC2 worker with a static Elastic IP to meet FourKites' IP allowlist, all provisioned with Terraform.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/fourkites-driver-dispatcher" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                        </div>
                    </div>
                </div>

                <div className='project-container e2open'>
                    <div className="project-image">
                        <img className='project' src={e2openImg} alt='e2open freight bots architecture diagram' draggable="false" loading="lazy" decoding="async" />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>e2open Freight Bots</h2>
                        <p className='project-description tweety hide'>Two serverless bots that automate the mechanical side of freight bidding and tender acceptance. I reverse-engineered e2open's undocumented carrier portal from browser traffic and built a raw-HTTP Python client (no headless browser) shared by both SES → S3 → Lambda services. Amazon Bedrock verifies every email before any action, and no bid is placed without an explicit human &quot;yes&quot;.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/e2open-freight-bidder" className="project-button hide" rel="noreferrer" target="_blank">BIDDER   <i className="uil uil-github-alt"></i></a>
                            <a href="https://github.com/artomatiq/e2open-tender-accepter" className="project-button hide" rel="noreferrer" target="_blank">ACCEPTER   <i className="uil uil-github-alt"></i></a>
                        </div>
                    </div>
                </div>

                <div className='project-container school-links'>
                    <div className="project-image">
                        <img className='project' src={schoolLinksImg} alt='School links Chrome extension on a sample ticket' draggable="false" loading="lazy" decoding="async" />
                    </div>
                    <div className="project-info">
                        <h2 className='project-title hide'>ServiceNow School Links Extension</h2>
                        <p className='project-description tweety hide'>A Chrome extension built for a large school district's web team. Open a ServiceNow ticket, press Alt+Shift+F, and it reads the ticket's location, fuzzy-matches it to the right school, and lists that school's website admin links. Finding the right page goes from minutes to seconds, and the district web team has adopted it.</p>
                        <div className="project-buttons hide">
                            <a href="https://github.com/artomatiq/finalsite-school-links" className="project-button hide" rel="noreferrer" target="_blank">CODE   <i className="uil uil-github-alt"></i></a>
                        </div>
                    </div>
                </div>

                <div className='project-container ccs-website'>
                    <div className="project-image">
                        {/* <video className='project hide' id='ccs-website' src={ccsWebsiteDemoVid} draggable="false" loop autoPlay muted playsInline onClick={handleCcsWebsiteClick} /> */}
                        <LazyVideo className='project' id='ccs-website' src={ccsWebsiteDemoVid} onClick={handleCcsWebsiteClick} />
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

                <div className='project-container tweety'>
                    <div className="project-image">
                        {/* <video className='project hide' id='tweety-bird' src={tweetyBirdVid} draggable="false" loop autoPlay muted playsInline onClick={handleTweetyClick} /> */}
                        <LazyVideo className='project' id='tweety-bird' src={tweetyBirdVid} onClick={handleTweetyClick} />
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
            </div>


        </section>
    );
}
export default Portfolio;