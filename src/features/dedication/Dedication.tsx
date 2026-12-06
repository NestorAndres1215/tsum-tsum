import { useEffect, useRef } from "react";
import gsap from "gsap";

import type { TsumTsum } from "../../models/tsumTsum.model";
import Button from "../../components/common/Button/Button";

import "./Dedication.scss";

interface DedicationProps {
  character: TsumTsum;
  onBack: () => void;
}

function Dedication({ character, onBack }: DedicationProps) {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .fromTo(
          imageRef.current,
          {
            opacity: 0,
            scale: 0.5,
            y: 50,
            rotation: -10,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotation: 0,
            duration: 1,
            ease: "back.out(1.7)",
          },
        )
        .fromTo(
          contentRef.current,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.3",
        );

      gsap.to(imageRef.current, {
        y: -12,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });
    }, containerRef);

    return () => context.revert();
  }, [character.id]);

  return (
    <main className="dedication" ref={containerRef}>
      <div className="dedication__decoration dedication__decoration--one">
        ♥
      </div>

      <div className="dedication__decoration dedication__decoration--two">
        ✨
      </div>

      <section className="dedication__content">
        <img
          ref={imageRef}
          className="dedication__image"
          src={character.image}
          alt={character.name}
        />

        <div ref={contentRef} className="dedication__message">
          <span className="dedication__subtitle">
            Un mensajito especial para ti
          </span>

          <h1 className="dedication__title">{character.name}</h1>

          <p className="dedication__text">{character.dedication}</p>

          <Button onClick={onBack}>Volver a la colección</Button>
        </div>
      </section>
    </main>
  );
}

export default Dedication;
