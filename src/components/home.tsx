// Homepage sections between the opening film and the contact form.
import "../styles/home.css";
import { BOOK_LABEL } from "./site";
import { Todo } from "./todo";

const MARK = "/assets/brand/vantaggio-simbolo.svg";

function BookButton() {
  return (
    <a className="vg-results__btn" href="#contatti">
      {BOOK_LABEL}
      <img src={MARK} alt="" width={22} height={20} />
    </a>
  );
}

export function Results() {
  return (
    <section className="vg-section vg-results" id="risultati">
      <div className="vg-wrap">
        <p className="vg-label">Risultati</p>
        <h2 className="vg-h2">
          Non ti chiediamo di fidarti. Guarda i <em>numeri</em>.
        </h2>

        <article className="vg-main-case">
          <header>
            <h3>B&amp;B Manager</h3>
            <p>Campagne Meta · Roma</p>
          </header>
          <dl className="vg-main-case__figures">
            <div>
              <dt>di pubblicità</dt>
              <dd>22.355 €</dd>
            </div>
            <div>
              <dt>contratti firmati</dt>
              <dd>21</dd>
            </div>
            <div className="vg-main-case__key">
              <dt>valore dei contratti</dt>
              <dd>143.850 €</dd>
            </div>
          </dl>
          <div className="vg-main-case__story">
            <section>
              <h4>Situazione iniziale</h4>
              <p>
                <Todo>com'era B&amp;B Manager prima di lavorare con noi, da dove arrivavano i clienti e cosa non funzionava</Todo>
              </p>
            </section>
            <section>
              <h4>Cosa abbiamo fatto</h4>
              <p>
                Campagne Meta per raccogliere contatti, divise tra persone già interessate e persone
                ancora da convincere.
              </p>
              <p>
                <Todo>periodo, contenuti usati, chi ha richiamato i contatti e come sono stati seguiti</Todo>
              </p>
            </section>
            <section>
              <h4>Risultato</h4>
              <p>
                1.223 contatti, 165 appuntamenti, 21 contratti firmati. Per ogni euro di pubblicità,
                6,4 € di valore dei contratti.
              </p>
            </section>
          </div>
        </article>

        <article className="vg-second-case">
          <header>
            <h3>Corso Barman Roma</h3>
            <p>Campagne Meta</p>
          </header>
          <p className="vg-case__figure">
            <strong>63</strong>
            <span>richieste di informazioni sul corso</span>
          </p>
          <div>
            <p>
              Con 140 € di pubblicità, 63 persone hanno lasciato i loro dati. Ogni richiesta è costata
              2,22 €.
            </p>
            <p>
              <Todo>quanti si sono iscritti</Todo>
            </p>
          </div>
        </article>

        <p className="vg-results__note">
          Sono i risultati di singoli clienti, non una promessa. Il valore dei contratti è fatturato, non
          guadagno, e non comprende il costo dell'agenzia. I tuoi numeri dipendono da mercato, offerta e
          trattative.
        </p>
        <div className="vg-results__cta">
          <p>Vediamo cosa si può fare per la tua azienda?</p>
          <BookButton />
        </div>
      </div>
    </section>
  );
}

const OFFER = [
  { name: "Contenuti", text: "Video e post che parlano dei problemi del tuo cliente ideale. Idea, script, riprese e montaggio." },
  { name: "Advertising", text: "Campagne a pagamento per arrivare alle persone giuste, con tracciamento e report." },
  { name: "Pagina", text: "Una pagina con un solo compito: farti lasciare un contatto da chi è interessato." },
  { name: "CRM", text: "Tutti i contatti in un posto solo. Sai sempre a che punto è ogni trattativa." },
  { name: "Follow-up", text: "Messaggi e promemoria per ricontattare chi non ha ancora deciso." },
];

const EXTRA = [
  { name: "Shooting foto e video", text: "Per prodotti, persone e spazi." },
  { name: "Grafiche, video e pagine 3D", text: "Per lanci e prodotti da far risaltare." },
  { name: "Influencer marketing", text: "Scelta dei creator e gestione delle collaborazioni." },
  { name: "E-commerce e TikTok Shop", text: "Negozi online, anche dentro i social." },
  { name: "Applicazioni su misura", text: "Strumenti digitali per il tuo modo di lavorare." },
  { name: "Brand identity", text: "Logo, colori, caratteri e tono di voce." },
  { name: "Ottimizzazione dei margini", text: "Analisi di costi, prezzi e margini." },
  { name: "Nuovi prodotti e servizi", text: "Dall'idea all'offerta da mettere sul mercato." },
];

export function Services() {
  return (
    <section className="vg-section vg-services" id="servizi">
      <div className="vg-wrap">
        <p className="vg-label">Cosa facciamo per te</p>
        <h2 className="vg-h2">
          Sistema acquisizione <em>clienti</em>
        </h2>
        <p className="vg-services__lead">
          Un'unica offerta, cinque parti che lavorano insieme. Tu non devi coordinare fornitori diversi.
        </p>
        <ul className="vg-offer">
          {OFFER.map((item) => (
            <li key={item.name}>
              <img src={MARK} alt="" width={22} height={20} />
              <strong>{item.name}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
        <details className="vg-fold vg-extra">
          <summary>Altri servizi su richiesta</summary>
          <ul>
            {EXTRA.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

const FIT_YES = [
  "Vendi servizi con contratti da alcune migliaia di euro.",
  "Hai già clienti soddisfatti e vuoi un modo più costante per trovarne altri.",
  "Tu o il tuo team potete richiamare i contatti e seguire le trattative.",
];
const FIT_NO = [
  "Cerchi follower e like. Noi guardiamo contatti, trattative e contratti.",
  "Vuoi risultati certi dal primo giorno. Servono prove, dati e correzioni.",
  "Non puoi investire in pubblicità. Il budget delle campagne è a parte rispetto al nostro lavoro.",
];

export function Fit() {
  return (
    <section className="vg-section vg-fit" id="per-chi">
      <div className="vg-wrap">
        <p className="vg-label">Per chi è e per chi non è</p>
        <h2 className="vg-h2">Meglio dirselo prima.</h2>
        <div className="vg-fit__grid">
          <article>
            <h3>È per te se</h3>
            <ul>
              {FIT_YES.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </article>
          <article className="vg-fit__no">
            <h3>Non è per te se</h3>
            <ul>
              {FIT_NO.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    name: "Consulenza",
    text: "Gratuita. Ci racconti cosa vendi, a chi e come trovi clienti oggi. Ti diciamo se possiamo aiutarti.",
  },
  {
    name: "Strategia",
    text: "Se decidi di lavorare con noi, compili un questionario. Prepariamo la strategia e la rivediamo insieme.",
  },
  {
    name: "Partenza",
    text: "Approvi il piano del mese e gli script. Registriamo i contenuti e accendiamo le campagne.",
  },
];

export function Method() {
  return (
    <section className="vg-section vg-method" id="metodo">
      <div className="vg-wrap">
        <p className="vg-label">Come si parte</p>
        <h2 className="vg-h2">Tre passi. Il primo è gratuito.</h2>
        <ol className="vg-steps vg-steps--three">
          {STEPS.map((step, index) => (
            <li key={step.name} style={{ marginTop: `${(STEPS.length - 1 - index) * 1.25}rem` }}>
              <span className="vg-steps__n">{index + 1}</span>
              <strong>{step.name}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
        <div className="vg-after">
          <h3>Cosa succede dopo l'invio del modulo</h3>
          <ul>
            <li>Riceviamo subito la tua richiesta.</li>
            <li>Ti richiamiamo noi, al numero che hai lasciato, per fare la consulenza.</li>
            <li>Alla fine decidi tu se andare avanti.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  {
    q: "Quanto costa?",
    a: (
      <>
        La consulenza è gratuita e non ci sono costi di avvio. Poi c'è un costo mensile, che dipende dal
        lavoro che serve. <Todo>cifra di partenza o fascia di prezzo, se vuoi mostrarla</Todo>
      </>
    ),
  },
  {
    q: "In quanto tempo si parte e quando si vedono i primi risultati?",
    a: (
      <>
        <Todo>giorni tra la firma e la prima campagna, e tempo realistico per i primi contatti</Todo> Non
        ti promettiamo una data per i risultati: dipendono da mercato, offerta e budget.
      </>
    ),
  },
  {
    q: "Quanto devo investire in pubblicità?",
    a: (
      <>
        Il budget pubblicitario è a parte rispetto al nostro costo mensile.{" "}
        <Todo>budget mensile minimo consigliato</Todo>
      </>
    ),
  },
  {
    q: "Quanto dura il contratto?",
    a: <Todo>durata minima, rinnovo e come si disdice</Todo>,
  },
  {
    q: "Cosa serve da parte mia?",
    a: "Gli accessi ai tuoi profili, le risposte al questionario e un po' di tempo ogni mese per approvare gli script e registrare i video. E qualcuno che parli con i contatti quando arrivano.",
  },
];

export function Faq() {
  return (
    <section className="vg-section vg-faq" id="domande">
      <div className="vg-wrap">
        <p className="vg-label">Domande frequenti</p>
        <h2 className="vg-h2">Quello che ci chiedono prima di iniziare.</h2>
        <div className="vg-faq__list">
          {FAQ.map((item, index) => (
            <details className="vg-fold" key={item.q} open={index === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
