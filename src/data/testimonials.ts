export interface Testimonial {
    text: string;
    name?: string;
    role?: string;
}

export const testimonials: Testimonial[] = [
    {
        text: "Gostaria de agradecer a @debora.siillva que fez do impossível possível para a realização desse sonho. Não apenas em um relacionamento de cliente e corretora, mais de amigos!. Sou imensamente grato a @imobiliarianewpalace que deu todo apoio e suporte em todo processo do início ao fim!.",
        role: "Comprador",
    },
    {
        text: "Querida @debora.siillva, Quero expressar minha profunda gratidão por toda a ajuda e dedicação que você me ofereceu durante a compra do meu imóvel. Sei que não foi um processo fácil, mas com sua experiência, paciência e cuidado, tudo se tornou mais tranquilo e seguro. Você esteve ao meu lado em cada etapa, respondendo minhas dúvidas, orientando-me com clareza. Esse imóvel representa muito para mim, e saber que consegui alcançá-lo com sua ajuda torna essa conquista ainda mais especial. Muito obrigado por tudo!",
        name: "paulo_silva_885",
        role: "Comprador"
    },
];
