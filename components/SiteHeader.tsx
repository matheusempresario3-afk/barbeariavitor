"use client";

import { Instagram, Menu, X } from "lucide-react";
import { useState } from "react";
import { navigationLinks, siteConfig } from "@/lib/siteConfig";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a aria-label="Ir para o início" className="brand" href="#inicio">
          <span className="brand__mark">VG</span>
          <span>{siteConfig.name}</span>
        </a>

        <nav aria-label="Navegação principal" className="desktop-nav">
          {navigationLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          <a
            aria-label="Abrir Instagram do Vitor Gomes Barbeiro"
            className="nav-icon-link"
            href={siteConfig.instagram.url}
            rel="noreferrer"
            target="_blank"
          >
            <Instagram aria-hidden="true" size={18} />
            <span>Instagram</span>
          </a>
        </nav>

        <WhatsAppLink className="header-cta desktop-cta">
          Agendar horário
        </WhatsAppLink>

        <button
          aria-expanded={isOpen}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          className="mobile-menu-button"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>

      <div className={`mobile-panel ${isOpen ? "is-open" : ""}`}>
        <nav aria-label="Navegação móvel">
          {navigationLinks.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.instagram.url}
            onClick={closeMenu}
            rel="noreferrer"
            target="_blank"
          >
            Instagram
          </a>
          <WhatsAppLink className="header-cta mobile-cta">
            Agendar horário
          </WhatsAppLink>
        </nav>
      </div>
    </header>
  );
}
