import TitleSections from './TitleSections';
import video from '../assets/videos/videoApresentacao.mp4';
import '../../src/style/components/_titleSrction.scss';
import '../../src/style/components/_Abount.scss';

export default function Abount() {
    return (
        <section className="abount">
            <div className="abount-content">
                <div className="abount-col abount-col-text">
                    <TitleSections title="SOBRE NÓS" description="Realizamos sonhos e construímos legados desde 2023." />
                    <div className="abount-text">
                        <p>Fundada pelos sócios <span>Alexssander França</span> e <span>Jonathas Luz</span>, a New Palace nasceu com um propósito simples: transformar o sonho da casa própria em realidade de forma transparente e humana.</p>

                        <br />

                        <p>Em pouco tempo, nos destacamos com parcerias sólidas junto às principais construtoras do país, incluindo reconhecimento de excelência no programa Minha Casa Minha Vida.</p>
                    </div>
                </div>
                <div className="abount-col abount-col-video">
                    <div className="abount-video-container">
                        <video autoPlay muted loop playsInline controls>
                            <source src={video} type="video/mp4" />
                        </video>
                    </div>
                </div>
            </div>

            <hr className="abount-hr" />

            <div className="abount-stats">
                <p>
                    <span>500+</span>
                    Imóveis Vendidos
                </p>

                <p>
                    <span>1000+</span>
                    Clientes Satisfeitos
                </p>


                <p>
                    <span>8+</span>
                    Prêmios Recebidos
                </p>

                <p>
                    <span>90%</span>
                    Taxa de Satisfação de Clientes
                </p>
            </div>
        </section>
    )
}