import gsap from "gsap";

export const animateLanding = () => {
    const timeline = gsap.timeline({
        defaults: {
            ease: "power3.out",
        },
    });

    timeline.from(".hero-reveal",{
        x: -500,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
    }).from(".hero-card",{
        x: 300,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.15,
    },
    "-=1" 
    );

    return timeline;
};