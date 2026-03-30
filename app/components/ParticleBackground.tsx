'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const ParticleBackground = () => {
    const particlesRef = useRef<(HTMLDivElement | null)[]>([]);

    // 1. Move useGSAP to the top level (never wrap it in IF statements)
    useGSAP(() => {
        // 2. The window check goes INSIDE the hook
        if (typeof window === 'undefined') return;

        particlesRef.current.forEach((particle) => {
            if (!particle) return;

            // Use GPU-accelerated properties (x, y) instead of top/left for speed
            gsap.set(particle, {
                x: Math.random() * window.innerWidth,
                y: Math.random() * -window.innerHeight, 
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
                opacity: Math.random(),
            });

            gsap.to(particle, {
                y: window.innerHeight + 100,
                duration: Math.random() * 10 + 15,
                repeat: -1,
                ease: 'none',
                delay: Math.random() * 10,
            });
        });
    }, []); // Empty dependency array is fine here

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 100, // Changed to 1 so it stays behind your content
            pointerEvents: 'none',
            overflow: 'hidden'
        }}>
            {[...Array(150)].map((_, i) => (
                <div
                    key={i}
                    ref={(el) => { if (el) particlesRef.current[i] = el; }}
                    style={{
                        position: 'absolute',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        top: 0,
                        left: 0,
                    }}
                />
            ))}
        </div>
    );
};

export default ParticleBackground;