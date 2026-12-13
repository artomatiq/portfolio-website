import React, { useEffect, useRef, useState } from "react";
import './preloader.css'

// Preloader: scattered dots fly together to spell "artomatiq", hold, then burst
// outward while the loader fades, handing off to the live network background.
const TEXT = "artomatiq";
const COLORS = ["124, 58, 237", "59, 130, 246", "6, 182, 212", "168, 85, 247"];
const ASSEMBLE_END = 1500;
const HOLD_END = 2100;
const BURST_END = 3000;

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const PreLoader = () => {
    const canvasRef = useRef(null);
    const bgRef = useRef(null);
    const [done, setDone] = useState(false);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        let frameId = null;
        let cancelled = false;
        let finishTimer = null;

        const finish = () => {
            document.body.style.overflow = 'auto';
            setDone(true);
        };

        const buildTargets = () => {
            const fontSize = Math.min(150, (width * 0.9) / (TEXT.length * 0.62));
            const off = document.createElement("canvas");
            off.width = width;
            off.height = height;
            const octx = off.getContext("2d");
            octx.fillStyle = "#000";
            octx.textAlign = "center";
            octx.textBaseline = "middle";
            octx.font = `700 ${fontSize}px "Space Mono", ui-monospace, Menlo, monospace`;
            octx.fillText(TEXT, width / 2, height / 2);
            const gap = Math.max(4, Math.round(fontSize / 24));
            const data = octx.getImageData(0, 0, width, height).data;
            let targets = [];
            for (let y = 0; y < height; y += gap) {
                for (let x = 0; x < width; x += gap) {
                    if (data[(y * width + x) * 4 + 3] > 128) targets.push({ x, y });
                }
            }
            const MAX = 1100;
            if (targets.length > MAX) {
                targets = targets.sort(() => Math.random() - 0.5).slice(0, MAX);
            }
            return { targets, dotR: Math.max(1.2, gap * 0.38) };
        };

        const run = () => {
            if (cancelled) return;
            const { targets, dotR } = buildTargets();
            const cx = width / 2;
            const cy = height / 2;
            const dots = targets.map((t) => {
                const angle = Math.random() * Math.PI * 2;
                const radius = Math.max(width, height) * (0.45 + Math.random() * 0.4);
                const bx = t.x - cx + (Math.random() - 0.5) * 40;
                const by = t.y - cy + (Math.random() - 0.5) * 40;
                const bl = Math.hypot(bx, by) || 1;
                const burst = 6 + Math.random() * 10;
                return {
                    sx: cx + Math.cos(angle) * radius,
                    sy: cy + Math.sin(angle) * radius,
                    tx: t.x,
                    ty: t.y,
                    delay: Math.random() * 450,
                    vx: (bx / bl) * burst,
                    vy: (by / bl) * burst,
                    r: dotR * (0.8 + Math.random() * 0.5),
                    c: COLORS[Math.floor(Math.random() * COLORS.length)],
                    phase: Math.random() * Math.PI * 2,
                };
            });

            if (reduceMotion) {
                for (const d of dots) {
                    ctx.fillStyle = `rgba(${d.c}, 0.9)`;
                    ctx.beginPath();
                    ctx.arc(d.tx, d.ty, d.r, 0, Math.PI * 2);
                    ctx.fill();
                }
                finishTimer = setTimeout(finish, 900);
                return;
            }

            const start = performance.now();
            const frame = (now) => {
                const t = now - start;
                ctx.clearRect(0, 0, width, height);
                let alpha = 0.9;
                if (t > HOLD_END) {
                    const k = Math.min(1, (t - HOLD_END) / (BURST_END - HOLD_END));
                    alpha = 0.9 * (1 - k);
                    if (bgRef.current) bgRef.current.style.opacity = String(Math.max(0, 1 - k * 1.3));
                }
                for (const d of dots) {
                    let x;
                    let y;
                    if (t <= ASSEMBLE_END) {
                        const p = easeOutCubic(Math.max(0, Math.min(1, (t - d.delay) / (ASSEMBLE_END - 450))));
                        x = d.sx + (d.tx - d.sx) * p;
                        y = d.sy + (d.ty - d.sy) * p;
                    } else if (t <= HOLD_END) {
                        const s = (t - ASSEMBLE_END) / 1000;
                        x = d.tx + Math.sin(s * 6 + d.phase) * 0.6;
                        y = d.ty + Math.cos(s * 6 + d.phase) * 0.6;
                    } else {
                        const s = (t - HOLD_END) / 16.67;
                        const travel = s * (1 + s * 0.04);
                        x = d.tx + d.vx * travel;
                        y = d.ty + d.vy * travel;
                    }
                    ctx.fillStyle = `rgba(${d.c}, ${alpha})`;
                    ctx.beginPath();
                    ctx.arc(x, y, d.r, 0, Math.PI * 2);
                    ctx.fill();
                }
                if (t < BURST_END) {
                    frameId = requestAnimationFrame(frame);
                } else {
                    finish();
                }
            };
            frameId = requestAnimationFrame(frame);
        };

        // Wait briefly for the Space Mono font so the dots trace the right letterforms.
        const fontReady = document.fonts && document.fonts.load
            ? document.fonts.load('700 100px "Space Mono"')
            : Promise.resolve();
        Promise.race([fontReady, new Promise((r) => setTimeout(r, 700))]).then(run, run);

        return () => {
            cancelled = true;
            if (frameId) cancelAnimationFrame(frameId);
            if (finishTimer) clearTimeout(finishTimer);
            document.body.style.overflow = 'auto';
        };
    }, []);

    if (done) return null;

    return (
        <div className="preloader" aria-hidden="true">
            <div className="preloader__bg" ref={bgRef} />
            <canvas ref={canvasRef} className="preloader__canvas" />
        </div>
    );
}

export default PreLoader
