
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

import Button from '../../components/common/Button/Button';
import './Welcome.scss';

interface WelcomeProps {
  onContinue: () => void;
}

function Welcome({ onContinue }: WelcomeProps) {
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
            y: 80,
            scale: 0.6,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'back.out(1.7)',
          },
        )
        .fromTo(
          titleRef.current,
          {
            opacity: 0,
            y: 25,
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
            duration: 0.7,
          },
          '-=0.3',
        )
        .fromTo(
          buttonRef.current,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.2',
        );

      gsap.to(characterRef.current, {
        y: -12,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2,
      });
    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <main className="welcome" ref={containerRef}>
      <div className="welcome__decoration welcome__decoration--one">
        ♥
      </div>

      <div className="welcome__decoration welcome__decoration--two">
        ♥
      </div>

      <div className="welcome__decoration welcome__decoration--three">
        ✨
      </div>

      <section className="welcome__content">

        <h1 className="welcome__title" ref={titleRef}>
          ¡Hola, MI AMOR!
        </h1>

        <p className="welcome__message" ref={messageRef}>
          Preparé algo muy especial para ti.
          <br />
          ¿Quieres descubrirlo?
        </p>

        <div className="welcome__button" ref={buttonRef}>
          <Button onClick={onContinue}>
            Comenzar
          </Button>
        </div>
      </section>
    </main>
  );
}

export default Welcome;
