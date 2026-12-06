
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

import Button from '../../components/common/Button/Button';
import './Introduction.scss';

interface IntroductionProps {
  onContinue: () => void;
}

function Introduction({ onContinue }: IntroductionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const characterRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .fromTo(
          characterRef.current,
          {
            opacity: 0,
            scale: 0.5,
            rotation: -15,
            y: 50,
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 1,
            ease: 'back.out(1.7)',
          },
        )
        .fromTo(
          titleRef.current,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.3',
        )
        .fromTo(
          messageRef.current,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          '-=0.2',
        )
        .fromTo(
          buttonRef.current,
          {
            opacity: 0,
            scale: 0.8,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.5)',
          },
          '-=0.2',
        );

      gsap.to(characterRef.current, {
        y: -10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2,
      });
    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <main className="introduction" ref={containerRef}>
      <div className="introduction__sparkle introduction__sparkle--one">
        ✨
      </div>

      <div className="introduction__sparkle introduction__sparkle--two">
        ♥
      </div>

      <section className="introduction__content">


        <h1
          ref={titleRef}
          className="introduction__title"
        >
          ¡Tengo algo para ti!
        </h1>

        <p
          ref={messageRef}
          className="introduction__message"
        >
          Preparé una pequeña colección de personitas
          muy especiales.

          <br />

          Cada una tiene algo que quiero contarte...
        </p>

        <div
          ref={buttonRef}
          className="introduction__button"
        >
          <Button onClick={onContinue}>
            ¡Quiero descubrirlo!
          </Button>
        </div>
      </section>
    </main>
  );
}

export default Introduction;
