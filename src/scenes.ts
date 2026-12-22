// The opening film: one continuous climb cut into five chapters. Every poster
// is the first frame of the clip beside it.
import type { JourneyChapter } from "./components/journey";

const media = (n: string) => ({
  clip: `/assets/world/scene-${n}.mp4`,
  mobileClip: `/assets/world/scene-${n}-phone.mp4`,
  mobilePoster: `/assets/world/scene-${n}-mobile-poster.jpg`,
  poster: `/assets/world/scene-${n}-poster.jpg`,
});

const WHY = "Perché finora non ha funzionato";

export const chapters: JourneyChapter[] = [
  {
    ...media("01"),
    id: "inizio",
    label: "Inizio",
    title: "Ti portiamo clienti, non like.",
    body: "Per aziende di servizi che vendono contratti da alcune migliaia di euro. Ti portiamo richieste e ti aiutiamo a trasformarle in contratti, con contenuti, pubblicità e follow⁠-⁠up.",
    action: { label: "Prenota la consulenza gratuita", href: "#contatti" },
    proof: {
      title: "Il risultato di B&B Manager",
      figures: [
        { value: "22.355 €", label: "di pubblicità" },
        { value: "21", label: "contratti" },
        { value: "143.850 €", label: "di valore" },
      ],
    },
    length: 2.2,
  },
  {
    ...media("02"),
    id: "perche",
    label: "Persone",
    align: "right",
    kicker: WHY,
    title: "Ti guardano le persone sbagliate.",
    body: "I tuoi contenuti fanno visualizzazioni, ma da chi non comprerà mai.",
    points: [
      { label: "Cosa succede", text: "Spendi tempo e soldi, e le richieste non arrivano." },
      { label: "Cosa facciamo noi", text: "Partiamo dal tuo cliente ideale, non dai trend. Contenuti e campagne parlano a lui." },
    ],
    length: 2.2,
  },
  {
    ...media("03"),
    id: "contatti-dimenticati",
    label: "Contatti",
    kicker: WHY,
    title: "I contatti vengono dimenticati.",
    body: "Qualcuno ti scrive, ma resta senza risposta per giorni.",
    points: [
      { label: "Cosa succede", text: "Nel frattempo sente un altro. E il contratto lo firma con lui." },
      { label: "Cosa facciamo noi", text: "Ogni contatto entra nel CRM e viene seguito finché non decide." },
    ],
    length: 2.2,
  },
  {
    ...media("04"),
    id: "numeri-non-guardati",
    label: "Numeri",
    align: "right",
    kicker: WHY,
    title: "Nessuno guarda i numeri.",
    body: "Paghi la pubblicità senza sapere cosa torna.",
    points: [
      { label: "Cosa succede", text: "Continui a spendere su quello che non funziona." },
      { label: "Cosa facciamo noi", text: "Misuriamo contatti, trattative e contratti. Su quelli decidiamo dove mettere il budget." },
    ],
    length: 2.2,
  },
  {
    ...media("05"),
    id: "vendite",
    label: "Vendite",
    title: "Contiamo i clienti, non i follower.",
    body: "Nei nostri report trovi contatti, trattative e vendite. Ecco i numeri di due clienti veri.",
    tags: ["Contatti", "Trattative", "Vendite"],
    length: 2.4,
  },
];
