import TitleSections from './TitleSections';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { env } from '../config/env';
import '../style/components/_titleSection.scss';
import '../style/components/_Contacts.scss';

export default function Contacts() {
    const whatsappUrl = buildWhatsAppUrl(env.VITE_WHATSAPP_NUMBER);

    return (
        <section className="contacts" id="contato">
            <div className="contacts-content">
                <div className="contacts-info">
                    <TitleSections title="ENTRE EM CONTATO" description="Entre em contato pelo WhatsApp com um de nossos corretores."/>

                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <button>Chamar pelo WhatsApp</button>
                    </a>
                </div>

                <div className="contacts-map">
                    <div className='mapa-container'>
                        <iframe
                            src="https://maps.google.com/maps?cid=7710896963294249135&hl=pt-BR&z=16&output=embed"
                            width="100%"
                            height="100%"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Localização Carvalho Imóveis"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
