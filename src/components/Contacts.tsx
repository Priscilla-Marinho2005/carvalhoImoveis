import TitleSections from './TitleSections';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { env } from '../config/env';
import '../style/components/_Contacts.scss';

export default function Contacts() {
    const whatsappUrl = buildWhatsAppUrl(env.VITE_WHATSAPP_NUMBER);

    return (
        <section className="contacts" id="contato">
            <div className="contacts-content">
                <div className="contacts-left">
                    <TitleSections title="ENTRE EM CONTATO" description="Entre em contato pelo WhatsApp com um de nossos corretores."/>
                    
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <button>Chamar pelo WhatsApp</button>
                    </a>
                </div>

                <div className="contacts-right">
                    <div className='mapa-container'>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15802.674900739825!2d-34.95568!3d-8.03305!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab1b0015fb5a7d%3A0xf957cd9dff44567f!2simobili%C3%A1ria%20NEW%20PALACE!5e0!3m2!1spt-BR!2sbr!4v1770388704681!5m2!1spt-BR!2sbr"
                            width="100%"
                            height="100%"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Localização Imobiliária New Palace"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}