import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { LEGAL } from "../legal";
import "../styles/site.css";
import { Todo } from "./todo";

const LOGO = "/assets/brand/vantaggio-strategy-logo-negativo.svg";
const MARK = "/assets/brand/vantaggio-simbolo.svg";
/** The one action the site asks for: same words everywhere. */
export const BOOK_LABEL = "Prenota la consulenza gratuita";
export const WHATSAPP_URL =
  "https://wa.me/393453921128?text=" +
  encodeURIComponent("Ciao, ho visto il sito di Vantaggio Strategy e vorrei più clienti per la mia attività.");

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="1.8" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      <path strokeWidth="2.4" d="M9 8.4c-.2 3.4 3.2 6.8 6.6 6.6" />
    </svg>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="vg-wa-float" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Scrivici su WhatsApp">
      <WhatsAppIcon />
    </a>
  );
}

/** `home`: the menu button waits until the first screen, which has its own, is gone. */
export function SiteNav({ solid = false, home = false }: { solid?: boolean; home?: boolean }) {
  const [first, setFirst] = useState(home);

  useEffect(() => {
    if (!home) {
      return;
    }
    const check = () => setFirst(window.scrollY < window.innerHeight * 1.4);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [home]);

  return (
    <header className={solid ? "vg-nav vg-nav--solid" : "vg-nav"}>
      <a className="vg-nav__logo" href="/#inizio" aria-label="Vantaggio Strategy, torna all'inizio">
        <img src={LOGO} alt="Vantaggio Strategy" width={190} height={34} />
      </a>
      <nav className="vg-nav__links" aria-label="Sezioni del sito">
        <a href="/#risultati">Risultati</a>
        <a className="vg-nav__key" href="/#funnel">
          La scatola
        </a>
        <a href="/#servizi">Servizi</a>
        <a href="/#metodo">Come si parte</a>
        <a href="/#domande">Domande</a>
      </nav>
      <a className="vg-nav__cta" href="/#contatti" data-away={first ? "true" : undefined} aria-label={BOOK_LABEL}>
        Prenota<span> la consulenza</span>
      </a>
    </header>
  );
}

const BUDGETS = ["meno di 500 €", "500-1.500 €", "oltre 1.500 €", "non lo so"];

type Status = "idle" | "sending" | "done" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const text = (key: string) => String(values.get(key) ?? "");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          company: text("company"),
          phone: text("phone"),
          budget: text("budget"),
          message: text("message"),
          consent: true,
          website: text("website"),
        }),
      });
      const result = (await response.json()) as { ok?: boolean };
      if (response.ok && result.ok) {
        form.reset();
        setStatus("done");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="vg-section vg-contact" id="contatti">
      <div className="vg-wrap vg-contact__grid">
        <div className="vg-contact__intro">
          <p className="vg-label">Contatti</p>
          <h2 className="vg-h2">Prenota la consulenza gratuita.</h2>
          <p className="vg-lead">
            Lasciaci i tuoi dati e ti richiamiamo noi. Guardiamo insieme come trovi clienti oggi e cosa
            si può migliorare.
          </p>
          <a className="vg-wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Scrivici su WhatsApp
          </a>
          <p className="vg-contact__alt">Preferisci scrivere? Ci trovi anche lì.</p>
          <img className="vg-contact__mark" src={MARK} alt="" width={160} height={146} />
        </div>

        {status === "done" ? (
          <div className="vg-form vg-form--done" role="status">
            <h3>Richiesta inviata.</h3>
            <p>Grazie. Ti richiamiamo noi, al numero che hai lasciato.</p>
            <button className="vg-ghost" type="button" onClick={() => setStatus("idle")}>
              Invia un'altra richiesta
            </button>
          </div>
        ) : (
          <form className="vg-form" onSubmit={onSubmit}>
            <div className="vg-field">
              <label htmlFor="vg-name">Nome</label>
              <input id="vg-name" name="name" required minLength={2} maxLength={120} autoComplete="name" />
            </div>
            <div className="vg-field">
              <label htmlFor="vg-phone">Telefono</label>
              <input id="vg-phone" name="phone" type="tel" required minLength={6} maxLength={40} autoComplete="tel" inputMode="tel" />
            </div>
            <div className="vg-field vg-field--wide">
              <label htmlFor="vg-company">La tua attività</label>
              <input id="vg-company" name="company" required minLength={2} maxLength={160} autoComplete="organization" placeholder="Es. studio di architettura a Roma" />
            </div>
            <div className="vg-field vg-field--wide">
              <label htmlFor="vg-budget">Budget pubblicitario mensile</label>
              <select id="vg-budget" name="budget" required defaultValue="">
                <option value="" disabled>
                  Scegli una fascia
                </option>
                {BUDGETS.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </div>
            <div className="vg-field vg-field--wide">
              <label htmlFor="vg-message">Cosa vorresti ottenere (facoltativo)</label>
              <textarea id="vg-message" name="message" maxLength={4000} rows={3} />
            </div>
            <div className="vg-hp" aria-hidden="true">
              <label htmlFor="vg-website">Sito web</label>
              <input id="vg-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <label className="vg-consent vg-field--wide">
              <input name="consent" type="checkbox" required />
              <span>
                Acconsento al trattamento dei miei dati per essere ricontattato.{" "}
                {LEGAL.privacyUrl ? (
                  <a href={LEGAL.privacyUrl}>Leggi l'informativa privacy</a>
                ) : (
                  <Todo>link all'informativa privacy</Todo>
                )}
              </span>
            </label>
            {status === "error" ? (
              <p className="vg-error vg-field--wide" role="alert">
                Invio non riuscito. Controlla i campi e riprova tra poco.
              </p>
            ) : null}
            <button className="vg-send vg-field--wide" type="submit" disabled={status === "sending"}>
              <span>{status === "sending" ? "Invio in corso" : BOOK_LABEL}</span>
              <img src={MARK} alt="" width={16} height={15} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="vg-footer">
      <div className="vg-wrap vg-footer__row">
        <img src={LOGO} alt="Vantaggio Strategy" width={170} height={31} />
        <p>Un vantaggio alla volta.</p>
        <p>Acquisizione clienti e vendite · Roma</p>
      </div>
      <div className="vg-wrap vg-footer__legal">
        {LEGAL.privacyUrl ? <a href={LEGAL.privacyUrl}>Privacy</a> : <Todo>pagina privacy</Todo>}
        {LEGAL.cookieUrl ? <a href={LEGAL.cookieUrl}>Cookie</a> : <Todo>pagina cookie</Todo>}
        {LEGAL.vat ? <span>P. IVA {LEGAL.vat}</span> : <Todo>partita IVA</Todo>}
      </div>
    </footer>
  );
}
