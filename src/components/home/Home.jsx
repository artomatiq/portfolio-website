import React, {useEffect} from "react";
import './home.css';
import Social from "./Social";
import Data from "./Data";
import ScrollDown from "./ScrollDown";


const Home = () => {

    useEffect(() => {
        const profilePic = document.querySelector(".home__img");

        const timer = setTimeout(() => {
            profilePic.classList.add("show");
        }, 3700);

        // Photo tilts gently toward the cursor (desktop); it also floats continuously via CSS.
        const tilt = document.querySelector(".home__img-tilt");
        let targetX = 0, targetY = 0, curX = 0, curY = 0, raf = null;
        const onMove = (e) => {
            const r = tilt.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            targetY = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2))) * 10;
            targetX = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2))) * -10;
            if (!raf) raf = requestAnimationFrame(step);
        };
        const step = () => {
            curX += (targetX - curX) * 0.08;
            curY += (targetY - curY) * 0.08;
            tilt.style.transform = `perspective(900px) rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
            raf = Math.abs(targetX - curX) + Math.abs(targetY - curY) > 0.05 ? requestAnimationFrame(step) : null;
        };
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduceMotion) window.addEventListener("mousemove", onMove);

        return () => {
            clearTimeout(timer);
            window.removeEventListener("mousemove", onMove);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <section className="home section" id="home">
            <Social />

            <div className="home__container">
                <div className="home__img-float">
                    <div className="home__img-tilt">
                        <div className="home__img hide" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/img/profile.webp)` }}>
                            {/* <img src={profilePic} alt="profile pic"/> */}
                        </div>
                    </div>
                </div>
                <Data />
            </div>

            <ScrollDown />
        </section>
    );
}
export default Home;