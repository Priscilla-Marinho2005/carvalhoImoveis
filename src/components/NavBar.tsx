import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import logo from "/logo.jpeg"
import "../style/components/_navBar.scss"

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isPastHero, setIsPastHero] = useState(false)

    useEffect(() => {
        const hero = document.querySelector(".hero")
        if (!hero) return
        const observer = new IntersectionObserver(
            ([entry]) => setIsPastHero(!entry.isIntersecting),
            { threshold: 0 }
        )
        observer.observe(hero)
        return () => observer.disconnect()
    }, [])

    const closeMenu = () => setIsMenuOpen(false)
    const toggleMenu = () => setIsMenuOpen((prev) => !prev)

    return (
        <>
            <header className={`navbar ${isPastHero ? "navbar--scrolled" : ""}`}>
                <nav className="navbar-desktop" aria-label="Menu principal">
                    <div className="logo-container">
                        <img id="logo" src={logo} alt="Logo New Palace" title="New Palace" />
                        <span>
                            <span id="logo-new">New</span> Palace
                        </span>
                    </div>
                    <ul className="menu">
                        <li><a href="#">Início</a></li>
                        <li><a href="#">Sobre Nós</a></li>
                        <li><a href="#">Depoimentos</a></li>
                        <li><a href="#">Empreendimentos</a></li>
                    </ul>
                    <a href="#" className="navbar-cta">Fale Conosco</a>
                </nav>

                {/* Hamburger: visível apenas em telas menores */}
                <button
                    type="button"
                    className="menu-toggle"
                    onClick={toggleMenu}
                    aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                >
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={isMenuOpen ? "close" : "open"}
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                            transition={{ duration: 0.2 }}
                            className="menu-toggle-icon"
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </motion.span>
                    </AnimatePresence>
                </button>
            </header>

            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            key="menu-overlay"
                            className="menu-overlay"
                            onClick={closeMenu}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            aria-hidden="true"
                        />
                        <motion.div
                            key="menu-drawer"
                            className="menu-drawer"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
                        >
                            <button
                                type="button"
                                className="menu-drawer-close"
                                onClick={closeMenu}
                                aria-label="Fechar menu"
                            >
                                <X size={28} />
                            </button>

                            <ul className="menu">
                                <li><a href="#" onClick={closeMenu}>Início</a></li>
                                <li><a href="#" onClick={closeMenu}>Sobre Nós</a></li>
                                <li><a href="#" onClick={closeMenu}>Depoimentos</a></li>
                                <li><a href="#" onClick={closeMenu}>Empreendimentos</a></li>
                            </ul>

                            <div className="menu-drawer-cta">
                                <a href="#" onClick={closeMenu}>Fale Conosco</a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
