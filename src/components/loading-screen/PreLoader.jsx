import React, { useEffect, useRef, useState } from "react";
import './preloader.css'

// Preloader: dots float slowly, fly in to spell "artomatiq", hold, then fly back out
// and settle into a slow drift while the loader fades into the live network background.
const TEXT = "artomatiq";
const COLORS = ["124, 58, 237", "59, 130, 246", "6, 182, 212", "168, 85, 247"];
const FLOAT_END = 900;      // slow floating
const ASSEMBLE_END = 2300;  // fly in to the wordmark
const HOLD_END = 3000;      // hold with a shimmer
const SCATTER_DUR = 1100;   // fly back out, decelerating into a drift
const END = 4300;           // loader gone, live network continues

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t) => Math.max(0, Math.min(1, t));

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
            const dots = targets.map((t) => {
                const drift = 0.25 + Math.random() * 0.35;
                const da = Math.random() * Math.PI * 2;
                return {
                    sx: Math.random() * width,
                    sy: Math.random() * height,
                    ex: Math.random() * width,
                    ey: Math.random() * height,
                    tx: t.x,
                    ty: t.y,
                    fvx: Math.cos(da) * drift,
                    fvy: Math.sin(da) * drift,
                    delayIn: Math.random() * 400,
                    appearAt: Math.random() * 650, // staggered entrance during the float
                    delayOut: Math.random() * 200,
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
                const f = t / 16.67; // frames elapsed at 60fps, for drift distance
                ctx.clearRect(0, 0, width, height);
                let alpha = 0.85;
                if (t > HOLD_END + 500) alpha = 0.85 * (1 - clamp01((t - HOLD_END - 500) / (END - HOLD_END - 500)));
                if (t > HOLD_END + 200 && bgRef.current) {
                    bgRef.current.style.opacity = String(1 - clamp01((t - HOLD_END - 200) / (END - HOLD_END - 400)));
                }
                for (const d of dots) {
                    let x;
                    let y;
                    if (t <= FLOAT_END + d.delayIn) {
                        x = d.sx + d.fvx * f;
                        y = d.sy + d.fvy * f;
                    } else if (t <= ASSEMBLE_END) {
                        const t0 = FLOAT_END + d.delayIn;
                        const fx = d.sx + d.fvx * (t0 / 16.67);
                        const fy = d.sy + d.fvy * (t0 / 16.67);
                        const p = easeInOutCubic(clamp01((t - t0) / (ASSEMBLE_END - FLOAT_END - 400)));
                        x = fx + (d.tx - fx) * p;
                        y = fy + (d.ty - fy) * p;
                    } else if (t <= HOLD_END + d.delayOut) {
                        const s2 = (t - ASSEMBLE_END) / 1000;
                        x = d.tx + Math.sin(s2 * 6 + d.phase) * 0.6;
                        y = d.ty + Math.cos(s2 * 6 + d.phase) * 0.6;
                    } else {
                        const t0 = HOLD_END + d.delayOut;
                        const p = easeOutCubic(clamp01((t - t0) / SCATTER_DUR));
                        const after = Math.max(0, t - t0 - SCATTER_DUR) / 16.67;
                        x = d.tx + (d.ex - d.tx) * p + d.fvx * after;
                        y = d.ty + (d.ey - d.ty) * p + d.fvy * after;
                    }
                    // each dot fades in and grows from a pinpoint, like stars appearing
                    const ap = easeOutCubic(clamp01((t - d.appearAt) / 450));
                    if (ap <= 0) continue;
                    ctx.fillStyle = `rgba(${d.c}, ${alpha * ap})`;
                    ctx.beginPath();
                    ctx.arc(x, y, d.r * (0.15 + 0.85 * ap), 0, Math.PI * 2);
                    ctx.fill();
                }
                if (t < END) {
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
