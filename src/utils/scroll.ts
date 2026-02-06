import { animate } from "motion";

/**
 * Faz scroll suave até uma seção usando animação do Motion.
 * @param targetId - ID do elemento (ex: "inicio", "sobre")
 * @param onComplete - Callback opcional executado ao finalizar o scroll
 */
export function scrollToSection(targetId: string, onComplete?: () => void): void {
    const element = document.getElementById(targetId);
    if (!element) return;

    const startY = window.scrollY;
    const targetY = element.getBoundingClientRect().top + startY;

    animate(startY, targetY, {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        onUpdate: (value) => window.scrollTo(0, value),
        onComplete,
    });
}
