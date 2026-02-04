export interface Testimonial {
    text: string;
    name?: string;
    role?: string;
}

export const testimonials: Testimonial[] = [
    {
        text: "Gostaria de agradecer à Imobiliária New Palace que fez do impossível possível para a realização desse sonho. Não apenas um atendimento profissional, mas uma verdadeira parceria! Sou imensamente grato a toda equipe que deu todo apoio e suporte em todo processo do início ao fim!",
        role: "Compradora"
    },
    {
        text: "Processo transparente e equipe muito profissional. Consegui o imóvel ideal no prazo que precisava.",
        name: "João Santos",
        role: "Comprador",
    },
    {
        text: "A New Palace tornou a burocracia mais simples. Super indico para quem está em busca da casa própria.",
        name: "Ana Oliveira",
        role: "Compradora",
    },
];
