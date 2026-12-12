import React, { useEffect, useRef } from "react";

// Continuously drifting "neural network" of points fixed behind the whole site.
// Nearby points link up; points near the cursor (or touch) link to it and get pulled in slightly.
const NetworkBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const colors = ["124, 58, 237", "59, 130, 246", "6, 182, 212", "168, 85, 247"];
        const pointer = { x: null, y: null };
        let width = 0;
        let height = 0;
        let points = [];
        let frameId = null;
        let visible = true;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = canvas.offsetWidth;
            height = canvas.offsetHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.round(Math.min(110, Math.max(35, (width * height) / 14000)));
            points = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 1.8 + 1.2,
                c: colors[Math.floor(Math.random() * colors.length)],
            }));
        };

        const linkDist = () => Math.min(150, Math.max(95, width / 11));

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            const maxD = linkDist();

            for (const p of points) {
                if (!reduceMotion) {
                    if (pointer.x !== null) {
                        const dx = pointer.x - p.x;
                        const dy = pointer.y - p.y;
                        const d = Math.hypot(dx, dy);
                        if (d < 180 && d > 1) {
                            p.vx += (dx / d) * 0.012;
                            p.vy += (dy / d) * 0.012;
                        }
                    }
                    const speed = Math.hypot(p.vx, p.vy);
                    if (speed > 0.9) {
                        p.vx *= 0.9 / speed;
                        p.vy *= 0.9 / speed;
                    }
                    p.vx *= 0.995;
                    p.vy *= 0.995;
                    if (speed < 0.12) {
                        p.vx += (Math.random() - 0.5) * 0.05;
                        p.vy += (Math.random() - 0.5) * 0.05;
                    }
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;
                    p.x = Math.max(0, Math.min(width, p.x));
                    p.y = Math.max(0, Math.min(height, p.y));
                }
            }

            for (let i = 0; i < points.length; i++) {
                const a = points[i];
                for (let j = i + 1; j < points.length; j++) {
                    const b = points[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < maxD) {
                        ctx.strokeStyle = `rgba(${a.c}, ${0.3 * (1 - d / maxD)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
                if (pointer.x !== null) {
                    const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
                    if (d < 190) {
                        ctx.strokeStyle = `rgba(${a.c}, ${0.5 * (1 - d / 190)})`;
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }
            }

            for (const p of points) {
                ctx.fillStyle = `rgba(${p.c}, 0.75)`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
        };

        const loop = () => {
            draw();
            frameId = visible && !document.hidden && !reduceMotion ? requestAnimationFrame(loop) : null;
        };
        const start = () => {
            if (frameId === null && !reduceMotion) frameId = requestAnimationFrame(loop);
        };

        const setPointer = (clientX, clientY) => {
            const rect = canvas.getBoundingClientRect();
            const x = clientX - rect.left;
            const y = clientY - rect.top;
            if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
                pointer.x = x;
                pointer.y = y;
            } else {
                pointer.x = null;
                pointer.y = null;
            }
        };
        const onMouseMove = (e) => setPointer(e.clientX, e.clientY);
        const onTouchMove = (e) => e.touches[0] && setPointer(e.touches[0].clientX, e.touches[0].clientY);
        const clearPointer = () => { pointer.x = null; pointer.y = null; };
        const onVisibility = () => { if (!document.hidden) start(); };

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start();
        });

        resize();
        draw();
        start();
        observer.observe(canvas);
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        window.addEventListener("touchend", clearPointer);
        document.addEventListener("mouseleave", clearPointer);
        document.addEventListener("visibilitychange", onVisibility);

        return () => {
            if (frameId !== null) cancelAnimationFrame(frameId);
            observer.disconnect();
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", clearPointer);
            document.removeEventListener("mouseleave", clearPointer);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, []);

    return <canvas ref={canvasRef} className="network-bg" aria-hidden="true" />;
};

export default NetworkBackground;
