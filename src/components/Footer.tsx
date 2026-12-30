import { useNavigate } from 'react-router-dom';
import '../style/components/_Footer.scss';
import { MapPin, Phone, Instagram } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { env } from '../config/env';
import logo from '/logoSemFundo.png';
import logoZone from '../assets/logoZoneBranca.png';
import { scrollToSection } from '../utils/scroll';

function useHandleNavClick() {
    const navigate = useNavigate();

    return (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            scrollToSection(sectionId);
            return;
        }
        navigate("/");
        setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
                scrollToSection(sectionId);
            } else {
                window.location.href = `/#${sectionId}`;
            }
        }, 120);
    };
}

export default function Footer() {
    const whatsappUrl = buildWhatsAppUrl(env.VITE_WHATSAPP_NUMBER);
    const handleNavClick = useHandleNavClick();

    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-column footer-brand">
                    <a href="#inicio" className="footer-logo" onClick={(e) => handleNavClick(e, "inicio")}>
                        <img src={logo} alt="Logo Carvalho Imóveis" title="Logo Carvalho Imóveis" />
                        <div className="footer-logo-text">
                            <span className="footer-logo-name">Carvalho Imóveis</span>
                            <span className="footer-logo-tagline">IMOBILIÁRIA</span>
                        </div>
                    </a>
                    <p className="footer-description">
                        Imobiliária em Camaragibe. Acompanhamos você na compra do imóvel, com atendimento próximo e transparente.
                    </p>
                    <div className="footer-social">
                        <a href="https://www.instagram.com/carvalhooimoveis_/" aria-label="Instagram"><Instagram size={18} /></a>
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Phone size={18} /></a>
                    </div>
                </div>

                <div className="footer-column footer-links">
                    <h4>Links Rápidos</h4>
                    <ul>
                        <li><a href="#inicio" onClick={(e) => handleNavClick(e, "inicio")}>Início</a></li>
                        <li><a href="#sobre" onClick={(e) => handleNavClick(e, "sobre")}>Sobre</a></li>
                        <li><a href="#depoimentos" onClick={(e) => handleNavClick(e, "depoimentos")}>Depoimentos</a></li>
                        <li><a href="#empreendimentos" onClick={(e) => handleNavClick(e, "empreendimentos")}>Empreendimentos</a></li>
                    </ul>
                </div>

                <div className="footer-column footer-contact">
                    <h4>Contato</h4>
                    <ul>
                        <li>
                            <MapPin size={18} className="footer-icon" aria-hidden />
                            <span>Av. Dr. Belmino Correia, 2147 - Sala 09<br />Camaragibe - PE, 54762-303</span>
                        </li>
                        <li>
                            <Phone size={18} className="footer-icon" aria-hidden />
                            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">+55 (81) 8145-7031</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Carvalho Imóveis. CRECI 17129-J. Todos os direitos reservados.</p>
                <a
                    className="footer-credit"
                    href="https://www.zoneconnection.com.br"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <span>Criado por</span>
                    <img src={logoZone} alt="" />
                    <span>Zone Connection</span>
                </a>
            </div>
        </footer>
    );
}
