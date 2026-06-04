import type { SessionData, Participant, Company } from "./types"

export const sessions: SessionData[] = [
  {
    id: "s1",
    number: 1,
    total: 4,
    status: "open",
    title: "Strategiproblemet",
    ingress:
      "Hvorfor feiler så mange strategier — ikke i utforming, men i realiseringen? Vi setter rammen for arenaen og utforsker hva som faktisk skiller selskaper som beveger seg fra de som bare planlegger å gjøre det.",
    date: "September 2026",
    time: "09.00 – 13.00",
    location: "Oslo sentrum",
    capacity: 20,
    registeredCount: 20,
    speakers: [
      { initials: "MH", name: "Marius Henriksen", role: "Partner · Sprint Consulting", contribution: "Faglig overbygg og ramme", avatarClass: "av-a" },
      { initials: "KL", name: "Kristin Larsen", role: "Konserndirektør strategi · DNB", contribution: "Kundeinnlegg", avatarClass: "av-b" },
    ],
    preparation:
      "Tenk gjennom én strategi i egen virksomhet som ikke ble realisert slik dere ønsket. Hva tror du var den egentlige årsaken? Ta gjerne med en kort refleksjon — vi bruker den i gruppediskusjonen.",
    program: [
      { time: "09.00", type: "Åpning", title: "Velkommen og introduksjon til arenaen", description: "Sprint setter rammen. Hva er dette, hvem er her, og hva ønsker vi å bygge sammen over fire samlinger." },
      { time: "09.20", type: "Faglig innlegg · Sprint", title: "Strategigapet — hva 70 prosjekter faktisk viser", description: "Sprint presenterer innsikt fra et bredt casegrunnlag. Hva er det egentlige problemet, og hvor i prosessen oppstår det?" },
      { time: "10.00", type: "Kaffe", isBreak: true, title: "Pause" },
      { time: "10.15", type: "Kundeinnlegg · DNB", title: "«Vi hadde en god strategi — og likevel»", description: "Kristin Larsen deler en åpen case fra eget selskap. Hva gikk galt, hva lærte vi, og hva ville vi gjort annerledes." },
      { time: "10.45", type: "Gruppediskusjon", title: "Hva er strategiproblemet i din virksomhet?", description: "Tre grupper. To spørsmål. Hva er det egentlige problemet — og hva er symptomene vi bruker tid på i stedet?" },
      { time: "11.15", type: "Lunsj", isBreak: true, title: "Felles lunsj", description: "Uformell samtale. Sesjonens tema holder seg gjerne i luften." },
      { time: "12.00", type: "Paneldebatt", title: "Tre perspektiver på strategiproblemet", description: "Tre deltakere i panel med ordstyrer fra Sprint. Åpen dialog med salen. Hva er problemet — og hvem eier det?" },
      { time: "12.40", type: "Oppsummering", title: "Hva tar vi med — og hva er sesjon 2?", description: "Felles oppsummering. En setning fra hver. Temaet for neste samling presenteres." },
      { time: "13.00", type: "Avslutning", isBreak: true, title: "Uformell mingel" },
    ],
  },
  {
    id: "s2",
    number: 2,
    total: 4,
    status: "open",
    title: "Strategisk styring og system",
    ingress:
      "Hvordan bygger man et styringssystem som faktisk hjelper organisasjonen å prioritere og bevege seg — uten å drukne i prosess? Vi ser på hva som skiller styringsmodeller som frigjør fra de som bare fyller agendaen.",
    date: "November 2026",
    time: "09.00 – 13.00",
    location: "Oslo sentrum",
    capacity: 20,
    registeredCount: 14,
    speakers: [
      { initials: "MH", name: "Marius Henriksen", role: "Partner · Sprint Consulting", contribution: "Faglig overbygg", avatarClass: "av-a" },
      { initials: "TO", name: "Thomas Olsen", role: "CFO · Eidsiva Energi", contribution: "Kundeinnlegg", avatarClass: "av-c" },
    ],
    preparation:
      "Ha en grov oversikt over eget styringssystem klar — hvilke møter, måltall og rapporteringsrytmer dere faktisk styrer etter. Vi bruker dette i verkstedet, så det trenger ikke være pent, bare ærlig.",
    program: [
      { time: "09.00", type: "Åpning", title: "Tilbakeblikk og rød tråd fra sesjon 1", description: "Sprint oppsummerer sentrale tema fra sist. Hva har deltakerne tatt med hjem — og hva har endret seg?" },
      { time: "09.20", type: "Faglig innlegg · Sprint", title: "Hva skiller et styringssystem som faktisk virker?", description: "OKR, balansert målekort, porteføljestyring. Hva fungerer, hva er myter — og hva avhenger av kontekst?" },
      { time: "10.00", type: "Kaffe", isBreak: true, title: "Pause" },
      { time: "10.15", type: "Kundeinnlegg · Eidsiva", title: "Å bygge styringssystem fra bunnen", description: "Thomas Olsen deler prosessen bak nytt styringssystem. Hva tok lengst tid — og hva var enklere enn forventet?" },
      { time: "10.45", type: "Verksted", title: "Kartlegg ditt eget styringssystem", description: "Deltakerne jobber i par. Hva er de tre beslutningene som faktisk styrer retningen i din organisasjon?" },
      { time: "11.15", type: "Lunsj", isBreak: true, title: "Felles lunsj" },
      { time: "12.00", type: "Plenumsdialog", title: "Hva er det vanskeligste å endre?", description: "Erfaringer fra verkstedet deles. Hva er strukturproblem — og hva er kulturproblem?" },
      { time: "12.40", type: "Oppsummering", title: "Hva tar vi med — og hva er sesjon 3?", description: "Felles oppsummering og blikk fremover." },
      { time: "13.00", type: "Avslutning", isBreak: true, title: "Uformell mingel" },
    ],
  },
  {
    id: "s3",
    number: 3,
    total: 4,
    status: "open",
    title: "Lederskap og strategirealisering",
    ingress:
      "Strategier realiseres — eller ikke — gjennom lederatferd. Hva kjennetegner ledere som faktisk får det til å skje, og hva er de vanligste fellene? Vi utforsker koblingen mellom lederskap, prioritering og gjennomføringskraft.",
    date: "Februar 2027",
    time: "09.00 – 13.00",
    location: "Oslo sentrum",
    capacity: 20,
    registeredCount: 8,
    speakers: [
      { initials: "MH", name: "Marius Henriksen", role: "Partner · Sprint Consulting", contribution: "Faglig overbygg", avatarClass: "av-a" },
      { initials: "AH", name: "Anne Haugen", role: "Konsernsjef · Gjensidige", contribution: "Kundeinnlegg", avatarClass: "av-e" },
    ],
    preparation:
      "Tenk på en situasjon der du som leder enten skapte eller hindret fremdrift på en strategisk prioritering. Vær klar til å dele én konkret situasjon — anonymisert om nødvendig.",
    program: [
      { time: "09.00", type: "Åpning", title: "Rød tråd og refleksjon fra sesjon 2", description: "Hva har endret seg siden sist — i tenkning eller praksis?" },
      { time: "09.20", type: "Faglig innlegg · Sprint", title: "Lederatferd som realiserer og lederatferd som hemmer", description: "Hva sier forskningen — og hva ser vi i praksis?" },
      { time: "10.00", type: "Kaffe", isBreak: true, title: "Pause" },
      { time: "10.15", type: "Kundeinnlegg · Gjensidige", title: "Å lede en transformasjon under press", description: "Anne Haugen deler erfaringer fra strategisk endringsarbeid. Hva krevde det av henne som leder?" },
      { time: "10.45", type: "Gruppearbeid", title: "Hva er min lederatferd i møte med strategisk motstand?", description: "Strukturert case-gjennomgang i grupper. Hva ville du gjort annerledes?" },
      { time: "11.15", type: "Lunsj", isBreak: true, title: "Felles lunsj" },
      { time: "12.00", type: "Plenumsdialog", title: "Lederfellen — når strategi blir administrasjon", description: "Åpen samtale om hverdagen mellom strategi og drift." },
      { time: "12.40", type: "Oppsummering", title: "Hva tar vi med — og hva er sesjon 4?", description: "Avsluttende refleksjon og blikk mot siste samling." },
      { time: "13.00", type: "Avslutning", isBreak: true, title: "Uformell mingel" },
    ],
  },
  {
    id: "s4",
    number: 4,
    total: 4,
    status: "open",
    title: "Fra arena til handling",
    ingress:
      "Siste samling handler om å ta arenaen hjem. Hva har du faktisk lært, hva endrer du — og hvordan holder du deg til det? Vi avslutter med konkrete forpliktelser og en felles oppsummering av hva arenaen har gitt.",
    date: "April 2027",
    time: "09.00 – 13.00",
    location: "Oslo sentrum",
    capacity: 20,
    registeredCount: 6,
    speakers: [
      { initials: "MH", name: "Marius Henriksen", role: "Partner · Sprint Consulting", contribution: "Faglig overbygg og avslutning", avatarClass: "av-a" },
    ],
    preparation:
      "Forbered tre konkrete ting du vil gjøre annerledes etter arenaen. Vær spesifikk — ikke mål, men handlinger. Vi bruker dette i den avsluttende sesjonen.",
    program: [
      { time: "09.00", type: "Åpning", title: "Arenaen i helhet — hva har vi bygget?", description: "Sprint oppsummerer alle fire sesjoner og det som har bundet dem sammen." },
      { time: "09.30", type: "Individuell refleksjon", title: "Hva tar du med hjem?", description: "Stille tid for individuell oppsummering og prioritering." },
      { time: "10.00", type: "Kaffe", isBreak: true, title: "Pause" },
      { time: "10.15", type: "Deling i grupper", title: "Tre ting jeg endrer", description: "Deltakerne deler sine forpliktelser i små grupper. Gruppen hjelper til å gjøre dem konkrete og holdbare." },
      { time: "11.00", type: "Plenum", title: "Forpliktelser og neste steg", description: "Et utvalg forpliktelser deles i plenum. Sprint kommenterer og utfordrer der det er rom for det." },
      { time: "11.30", type: "Lunsj", isBreak: true, title: "Felles avslutningslunsj" },
      { time: "12.30", type: "Avslutning · Sprint", title: "Takk og veien videre", description: "Hva er neste mulighet for å fortsette arbeidet — og hva er Sprint sitt tilbud fremover." },
      { time: "13.00", type: "Avslutning", isBreak: true, title: "Mingel og avskjed" },
    ],
  },
]

export const participants: Participant[] = [
  { name: "Kristin Larsen", title: "Konserndirektør strategi", company: "DNB", initials: "KL", avatarClass: "av-b", bio: "20 år i finanssektoren, de siste fem som ansvarlig for strategiarbeidet i DNB-konsernet." },
  { name: "Thomas Olsen", title: "CFO", company: "Eidsiva Energi", initials: "TO", avatarClass: "av-c", bio: "Leder økonomi og strategi i ett av Norges største regionale energiselskap." },
  { name: "Anne Haugen", title: "Konsernsjef", company: "Gjensidige", initials: "AH", avatarClass: "av-e", bio: "Leder Gjensidiges norske virksomhet. Erfaren transformasjonsleder." },
  { name: "Erik Sandvik", title: "CEO", company: "Kongsberg Gruppen", initials: "ES", avatarClass: "av-d", bio: "Leder ett av Norges mest internasjonalt orienterte industrikonsern." },
  { name: "Maria Berg", title: "Direktør strategi og M&A", company: "Equinor", initials: "MB", avatarClass: "av-f", bio: "Ansvarlig for strategisk porteføljearbeid i Equinor." },
  { name: "Lars Knutsen", title: "Konserndirektør", company: "Telenor", initials: "LK", avatarClass: "av-g", bio: "Leder forretningsutvikling og strategisk transformasjon i Telenor Norge." },
  { name: "Hanne Dahl", title: "CEO", company: "Storebrand", initials: "HD", avatarClass: "av-h", bio: "Leder Storebrands kapitalforvaltningsvirksomhet." },
  { name: "Per Lindqvist", title: "Strategidirektør", company: "Norsk Hydro", initials: "PL", avatarClass: "av-a", bio: "20 år i Hydro, de siste ti med strategiansvar på konsernnivå." },
]

export const companies: Company[] = [
  { name: "DNB", sector: "Finans", initials: "DNB" },
  { name: "Eidsiva Energi", sector: "Energi", initials: "EI" },
  { name: "Gjensidige", sector: "Forsikring", initials: "GJ" },
  { name: "Kongsberg Gruppen", sector: "Industri", initials: "KG" },
  { name: "Equinor", sector: "Energi", initials: "EQ" },
  { name: "Telenor", sector: "Telekom", initials: "TN" },
  { name: "Storebrand", sector: "Finans", initials: "SB" },
  { name: "Norsk Hydro", sector: "Industri", initials: "NH" },
]
