import React, { useEffect, useRef } from 'react';

// Muted looping demo video that only downloads when it nears the viewport,
// plays while visible, and pauses when scrolled away.
const LazyVideo = ({ src, className, id, onClick }) => {
    const ref = useRef(null);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                if (!video.getAttribute('src')) video.setAttribute('src', src);
                const playing = video.play();
                if (playing && playing.catch) playing.catch(() => {});
            } else {
                video.pause();
            }
        }, { rootMargin: '300px 0px' });
        observer.observe(video);
        return () => observer.disconnect();
    }, [src]);

    return (
        <video
            ref={ref}
            className={className}
            id={id}
            draggable="false"
            loop
            muted
            playsInline
            preload="none"
            onClick={onClick}
        />
    );
};

export default LazyVideo;
