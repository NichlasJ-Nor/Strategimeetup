# Sprint Strategiplattform — Prosjektbrief

Du skal hjelpe meg med å bygge en plattform for Sprint Consulting. Denne filen inneholder all kontekst du trenger for å komme i gang. Les den i sin helhet før du foreslår noe.

---

## 1. Om Sprint Consulting

Sprint Consulting er et norsk konsulentselskap med fokus på strategi og organisasjon. De jobber innen tre hovedområder:

- **Strategi & Analyse** — strategiutvikling og strategisk innsikt
- **Strategirealisering** — å gjøre strategi om til faktisk handling
- **Mennesker & Organisasjon (M&O)** — kultur, lederatferd, organisasjonsdesign

Sentralt for hele virksomheten er begrepet **strategirealisering** — at strategier ikke feiler i utforming, men i gjennomføring.

Jeg jobber selv i Sprint i Strategi & Operasjoner-praksisen.

---

## 2. Hva plattformen skal bli

**Langsiktig visjon:** En privat, kundevendt plattform der Sprint kan samle og levere innhold til sine viktigste kunder over tid. Plattformen skal støtte:

- **Strategiarenaer** — kuraterte forum med fire samlinger over ett år, der toppledere fra ulike selskaper møtes for å diskutere strategiproblemet. Første arena (2026–27) er det vi starter med. Vi forventer at det blir flere årganger over tid.
- **Metodeområder** — strukturert faglig innhold per metode Sprint jobber med. Dette skal vokse over tid og bli en ressursbank for kunder.
- **Video** — opptak fra sesjoner, faglige videoer, intervjuer. Krever ekte storage og kanskje begrenset tilgang.
- **Brukerstyring** — administratorer (Sprint), deltakere (kunder med tilgang til spesifikt innhold), og kanskje gjester.

**Kortsiktig mål:** Få Strategiarena 2026–27 live som første "arena" i plattformen, slik at første samling i september 2026 har et fungerende deltakerverktøy.

---

## 3. Nåværende status

Vi har bygget en enkel statisk HTML-side for Strategiarena 2026–27 som ligger live på `strategiarenaen.netlify.app`. Den er passordbeskyttet (passord: `strategi2026`).

Den HTML-filen ligger i prosjektmappen (`reference/sprint_strategiarena.html`) og er **referanse for visuell design, innhold og funksjonalitet** for Strategiarena-delen av plattformen. Les den først for å forstå hva som er bygget. Det inkluderer:

- Hero med animerte bakgrunnsblobs i Sprint-paletten
- Sticky navigasjon med fire sesjoner + Deltakere-fane + "Meld deg på"-knapp
- Per sesjon: status, tittel, ingress, innledere, forberedelse, program (timeline), sidebar med praktisk info og påmeldte
- Deltakerside med selskaper og personkort
- Påmeldingsmodal med multi-sesjon-valg
- Passordgate (klientsidekontroll, SHA-256-hash)
- Google Apps Script-backend for å sende påmelding til Sheet + automatisk bekreftelses-e-post

Det fiktive innholdet (navn, datoer, bedrifter, programdetaljer) er plassholdere som skal erstattes når dataene faktisk foreligger.

---

## 4. Teknisk anbefaling for plattformen

Bygg plattformen som:

- **Vite + React + TypeScript** — standard moderne stack, fungerer godt med Lovable
- **Tailwind CSS** — Sprint sine designtokens settes opp i `tailwind.config.js`
- **shadcn/ui** — for grunnleggende UI-komponenter (knapper, modals, skjema, etc.)
- **React Router** — for ruting mellom arenaer, metodeområder, etc.
- **Supabase** — for database, autentisering, fil-storage (video kommer), og row-level security
- **Vercel eller Netlify** for deploy fra GitHub

Lovable bruker denne stacken som standard, så prosjektet blir kompatibelt fra dag én.

---

## 5. Designsystem (Sprint-brand)

### Farger
```
--ink: #1a2a2a            (primær tekst, mørk)
--ink-2: #3d5555          (sekundær tekst)
--ink-3: #6b8888           (tertiær tekst, labels)
--mint: #F0FFFF            (lys bakgrunn på mørk teal)
--teal: #293D3D            (Sprint mørk teal, hero/nav)
--teal-deep: #182525       (enda mørkere teal)
--green: #52EBB0           (Sprint signaturgrønn, accent)
--green-deep: #0F6E56      (mørk grønn for tekst på lys bg)
--green-pale: #d6f6ea     (lys grønn for badges)
--pale: #eef5f4            (lys bg)
--white: #ffffff
```

### Typografi
- **Headlines:** DM Serif Display (serif, elegant, kan bruke kursiv for fremheving — f.eks. "Strategien som *faktisk skjer*")
- **Brødtekst og UI:** DM Sans (sans-serif, vekt 300/400/500)
- Brytefonten gir Sprint et premium, redaksjonelt uttrykk — viktig at det opprettholdes

### Visuelle prinsipper
- **Myke, organiske former.** Hero bruker animerte gradient-blobs, ikke harde geometriske mønstre
- **Generøst luft og hierarki.** Aldri tett pakket
- **Avrundede hjørner gjennomgående.** 12–22px radius på kort, knapper
- **Subtile skygger** for dybde — ikke tunge
- **Grønn brukt sparsomt** som accent, aldri som dominerende farge
- **Premium-følelse.** Sprint posisjonerer seg som faglig tungvekter — designet skal reflektere det. Aldri startup-aktig eller "moro"
- **Ingen emoji som UI-elementer** — bruk konsistente line icons (Lucide React fungerer godt)

### Tone of voice (norsk)
- Direkte, men ikke kort eller skarp
- Faglig selvbevisst uten å være pompøs
- Bruker setninger som "Hvorfor feiler så mange strategier — ikke i utforming, men i realiseringen?"
- Unngå anti-syntese-konstruksjoner ("ikke X, men Y" brukt overdrevet)
- Unngå AI-aktig språk og generiske buzzwords

---

## 6. Foreslått informasjonsarkitektur

Forslag — diskuter med meg før dere bygger:

```
/                          → Forside (hva er plattformen, hvilke arenaer/metoder)
/arena/strategiarena-2026  → Strategiarena 2026-27 (det vi har i dag)
/arena/strategiarena-2027  → Senere årganger
/metode/strategiproblemet  → Metodeområde
/metode/realisering        → Metodeområde
/video                     → Videobibliotek
/admin                     → Administrasjon (kun for Sprint)
/login                     → Innlogging
```

Strategiarena-undersider per arena:
```
/arena/.../oversikt
/arena/.../sesjoner/1
/arena/.../sesjoner/2
/arena/.../deltakere
/arena/.../meld-deg-pa
```

---

## 7. Brukerroller

Tre nivåer å designe for fra start (selv om vi ikke implementerer alle med en gang):

- **Administrator (Sprint-ansatt)** — kan redigere alt innhold, se påmeldinger, laste opp video
- **Deltaker (kunde)** — har tilgang til spesifikke arenaer og metoder de er invitert til
- **Gjest** — kan se forside og generelt innhold, men ikke private arenaer

Bruk Supabase RLS (row-level security) for å håndtere dette.

---

## 8. Konkret startoppgave

Når du har lest dette og HTML-referansen, foreslår jeg vi starter slik:

1. **Bekreft at du har forstått brief og referansefil**, og still oppfølgingsspørsmål om noe er uklart
2. **Sett opp Vite + React + TS + Tailwind + shadcn/ui** med Sprint sine designtokens i Tailwind-config
3. **Bygg Strategiarena-siden om til React-komponenter** med samme visuelle uttrykk som referansefilen
4. **Sett opp Supabase** med tabeller for: arenas, sessions, participants, registrations
5. **Migrer påmeldingsskjemaet** fra Google Apps Script til Supabase
6. **Sett opp ekte autentisering** (Supabase Auth) som erstatter den enkle passordgaten

Ikke gjør alt på én gang. Foreslå en logisk rekkefølge basert på hva som gir mest verdi raskest.

---

## 9. Slik vil jeg jobbe med deg

- **Spør før du gjør store endringer.** Hvis du står overfor flere valg, presenter dem for meg
- **Liten commit, hyppig commit.** En commit per logisk endring, klare commit-meldinger på norsk
- **Hold designet konsistent.** Hvis du foreslår noe som bryter med det visuelle prinsippene over, forklar hvorfor
- **Tenk på Lovable.** Komponenter bør være rene og tydelige, slik at Lovable enkelt kan jobbe i samme repo

---

## 10. Spørsmål du sannsynligvis bør stille meg

For å hjelpe meg å starte raskt — spør gjerne om disse første:

- Hvilken Supabase-konto skal vi bruke, eller skal du opprette en ny?
- Skal vi deploye til Vercel eller Netlify? (Strategiarena-siden ligger på Netlify nå)
- Vil jeg ha admin-grensesnitt allerede nå, eller kan vi vente?
- Skal de fiktive deltakerne i referansefilen erstattes med ekte data nå, eller venter vi?
- Hvor mye av visuelt språk fra HTML-referansen skal jeg bevare 1:1, og hvor mye kan jeg forbedre?

---

## 11. Mappestruktur jeg foreslår

```
/
├── src/
│   ├── components/        # Gjenbrukbare UI-komponenter
│   ├── pages/             # Sider (routes)
│   ├── lib/               # Hjelpere, Supabase-klient
│   ├── styles/            # Globale styles, Tailwind
│   └── App.tsx
├── public/
├── reference/
│   └── sprint_strategiarena.html   # ← Den eksisterende HTML-filen
├── google_apps_script.gs           # ← Apps Script-koden (referanse)
├── PROJECT_BRIEF.md                # ← Denne filen
└── README.md
```

Når du leser denne filen for første gang, start med å åpne `reference/sprint_strategiarena.html` og bla gjennom den. Det er den raskeste måten å forstå hva vi har og hva som skal bygges videre.
