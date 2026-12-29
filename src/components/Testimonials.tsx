import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import TitleSections from "./TitleSections";
import { testimonials } from "../data/testimonials";
import "../style/components/_Testimonials.scss";

const slideVariants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 60 : -60,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction > 0 ? -60 : 60,
        opacity: 0,
    }),
};

function GoogleStars({ size = 18 }: { size?: number }) {
    return (
        <span className="testimonials-stars" aria-hidden>
            {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={size} fill="currentColor" />
            ))}
        </span>
    );
}

function GoogleIcon() {
    return (
        <svg
            className="testimonials-google-icon"
            viewBox="0 0 24 24"
            width="48"
            height="48"
            aria-hidden
        >
            <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.48a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.53-5.17 3.53-8.88z"
            />
            <path
                fill="#34A853"
                d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3.01c-1.08.72-2.47 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24z"
            />
            <path
                fill="#FBBC05"
                d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4-3.11z"
            />
            <path
                fill="#EA4335"
                d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.27 6.61l4 3.11C6.22 6.86 8.87 4.75 12 4.75z"
            />
        </svg>
    );
}

export default function Testimonials() {
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState(0);

    const previous = useCallback(() => {
        setDirection(-1);
        setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
    }, []);

    const next = useCallback(() => {
        setDirection(1);
        setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));
    }, []);

    const goTo = useCallback((index: number) => {
        setDirection(index > active ? 1 : -1);
        setActive(index);
    }, [active]);

    const testimonial = testimonials[active];

    return (
        <section className="testimonials" id="depoimentos">
            <div className="testimonials-content">
                <div className="testimonials-col testimonials-col-title">
                    <TitleSections
                        title="DEPOIMENTOS"
                        description="O que nossos clientes dizem sobre a Carvalho Imóveis."
                    />
                    <div className="testimonials-google" aria-label="Nota 5,0 no Google">
                        <GoogleIcon />
                        <div className="testimonials-google-info">
                            <p className="testimonials-google-score">5,0</p>
                            <GoogleStars size={22} />
                            <p className="testimonials-google-label">Avaliação no Google</p>
                        </div>
                    </div>
                </div>
                <div className="testimonials-col testimonials-col-card">
                    <div className="testimonials-card">
                        <div className="testimonials-card-slider">
                            <AnimatePresence mode="wait" initial={false} custom={direction}>
                                <m.div
                                    key={active}
                                    custom={direction}
                                    variants={slideVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{
                                        x: { type: "tween", duration: 0.35, ease: "easeOut" },
                                        opacity: { duration: 0.25 },
                                    }}
                                    className="testimonials-card-inner"
                                >
                                    <div className="testimonials-card-rating">
                                        <GoogleStars />
                                        <span>5,0 no Google</span>
                                    </div>
                                    <div className="testimonials-card-quote-area">
                                        <p className="testimonials-card-text">"{testimonial.text}"</p>
                                        <Quote className="testimonials-card-icon-quote" size={80} aria-hidden />
                                    </div>
                                    <div className="testimonials-card-footer">
                                        <div className="testimonials-card-author">
                                            {testimonial.name && (
                                                <strong className="testimonials-card-name">{testimonial.name}</strong>
                                            )}
                                            {testimonial.role && (
                                                <span className="testimonials-card-role">{testimonial.role}</span>
                                            )}
                                            <a
                                                href={testimonial.googleUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="testimonials-card-google-link"
                                            >
                                                Ver avaliação no Google
                                            </a>
                                        </div>
                                        <div className="testimonials-card-nav">
                                            <button
                                                type="button"
                                                className="testimonials-card-btn"
                                                onClick={previous}
                                                aria-label="Depoimento anterior"
                                            >
                                                <ChevronLeft size={24} />
                                            </button>
                                            <button
                                                type="button"
                                                className="testimonials-card-btn"
                                                onClick={next}
                                                aria-label="Próximo depoimento"
                                            >
                                                <ChevronRight size={24} />
                                            </button>
                                        </div>
                                    </div>
                                </m.div>
                            </AnimatePresence>
                        </div>
                        <div className="testimonials-card-dots">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    className={`testimonials-card-dot ${i === active ? "active" : ""}`}
                                    onClick={() => goTo(i)}
                                    aria-label={`Ir ao depoimento ${i + 1}`}
                                    aria-current={i === active ? "true" : undefined}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
