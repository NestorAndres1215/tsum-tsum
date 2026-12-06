import { useEffect, useRef } from "react";
import gsap from "gsap";

import "./Finale.scss";

function Finale() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .fromTo(
          titleRef.current,
          {
            opacity: 0,
            scale: 0.5,
            y: 40,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
            ease: "elastic.out(1, 0.6)",
          },
        )
        .fromTo(
          messageRef.current,
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
          },
          "-=0.3",
        );

      gsap.to(".finale__heart", {
        scale: 1.3,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <main className="finale" ref={containerRef}>
      <div className="finale__content">
        <div className="finale__hearts">
          <span className="finale__heart">♥</span>
          <span className="finale__heart">♥</span>
          <span className="finale__heart">♥</span>
        </div>

        <h1 className="finale__title" ref={titleRef}>
          TE AMO
          <span>MI AMOR</span>
        </h1>

        <p className="finale__message" ref={messageRef}>
          Cada uno guarda un pedacito de todo lo que siento por ti.
          <br />
          <strong>Y todos juntos tienen algo que decirte: te amo. ♥</strong>
        </p>
      </div>
    </main>
  );
}

export default Finale;
