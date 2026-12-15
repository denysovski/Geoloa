// Geoloa: obsah webu. Fiktivní firma pro portfolio, data o stavu vod ČR jsou reálná a citovaná.

export const site = {
  name: 'Geoloa',
  tagline: 'Hydrogeologie a ochrana vod',
  email: 'ahoj@geoloa.cz',
  phone: '+420 515 900 120',
  emergency: '+420 515 900 199',
  address: ['Studničná 18', '602 00 Brno'],
  lab: ['Laboratoř Geoloa', 'Pramenná 4, Brno'],
}

export const nav = [
  { href: '', label: 'Úvod' },
  { href: 'o-nas/', label: 'O nás' },
  { href: 'novinky/', label: 'Novinky' },
  { href: 'kontakt/', label: 'Kontakt' },
]

export const heroFacts = [
  { value: '1 240', label: 'vzorků vody ročně' },
  { value: '86', label: 'monitorovacích vrtů' },
  { value: '11', label: 'krajů s projekty' },
  { value: '24 h', label: 'reakce na havárii' },
]

export const goals = [
  { title: 'Čisté zdroje pitné vody', text: 'Hlídáme studny, prameny a vrty, ze kterých pijí obce i domácnosti.' },
  { title: 'Méně dusičnanů a pesticidů', text: 'S farmáři hledáme hospodaření, které vodu v krajině chrání.' },
  { title: 'Otevřená data pro obce', text: 'Výsledky měření dáváme starostům v přehledné mapě, ne v šuplíku.' },
]

// Reálná data se zdroji
export const facts = [
  {
    value: '82,4 %',
    label: 'vzorků podzemní vody překročilo limit alespoň jednoho ukazatele',
    source: 'Modrá zpráva MZe a MŽP, data za rok 2020',
    href: 'https://www.estav.cz/cz/10064.kvalita-podzemnich-vod-se-loni-zlepsila-limity-prekracuje-82-4-procenta-vzorku',
  },
  {
    value: '493 z 525',
    label: 'sledovaných profilů povrchových vod obsahovalo pesticidy',
    source: 'Státní podniky Povodí, data za rok 2020',
    href: 'https://www.estav.cz/cz/10064.kvalita-podzemnich-vod-se-loni-zlepsila-limity-prekracuje-82-4-procenta-vzorku',
  },
  {
    value: '727',
    label: 'objektů, ve kterých ČHMÚ sleduje kvalitu podzemních vod',
    source: 'Ročenka ČHMÚ 2025',
    href: 'https://info.chmi.cz/rocniShrnuti/Rocenka_2025.pdf',
  },
]

export const services = [
  {
    id: 'pruzkum',
    title: 'Hydrogeologický průzkum',
    text: 'Zjistíme, kolik vody v území je, odkud přitéká a jak je zranitelná. Podklady pro studny, odběry i stavby.',
    items: ['Průzkumné a monitorovací vrty', 'Čerpací zkoušky', 'Posudky k povolení odběru', 'Ochranná pásma zdrojů'],
    img: 'alpine',
    tone: 'paper',
    page: {
      lead: 'Než se začne vrtat nebo stavět, potřebujete vědět, co je pod zemí. Zjistíme, kolik vody v území je, jak rychle se doplňuje a co ji ohrožuje.',
      img: 'alpine',
      steps: [
        ['Rešerše a obhlídka', 'Projdeme geologické mapy, archivní vrty a data ČHMÚ. Pak se podíváme přímo na místo.'],
        ['Průzkumný vrt', 'Navrhneme hloubku a umístění vrtu a dohlížíme na jeho provedení i vystrojení.'],
        ['Čerpací zkouška', 'Několik dní čerpáme a měříme hladinu. Tak zjistíme skutečnou vydatnost zdroje.'],
        ['Posudek', 'Sepíšeme hydrogeologický posudek, který obstojí na vodoprávním úřadě.'],
      ],
      get: ['Hydrogeologický posudek k povolení odběru', 'Návrh ochranných pásem zdroje', 'Doporučení pro údržbu vrtu', 'Podklady pro dotační žádost'],
      faq: [
        { q: 'Jak dlouho průzkum trvá?', a: 'U běžného zdroje pro obec počítejte se třemi až sedmi měsíci od rešerše po posudek. Nejdéle trvá povolování vrtu.' },
        { q: 'Potřebuji posudek i pro domácí studnu?', a: 'Pro nový odběr podzemní vody ano, vodoprávní úřad ho obvykle vyžaduje. Rádi poradíme, jaký rozsah stačí.' },
        { q: 'Co když vrt vodu nenajde?', a: 'Riziko snižujeme rešerší a geofyzikou předem. Pokud je vydatnost nízká, navrhneme jiné místo nebo jiný zdroj.' },
      ],
    },
    widget: { label: 'Vydatnost nového vrtu', value: '2,1', unit: 'l/s', p: 70 },
  },
  {
    id: 'monitoring',
    title: 'Monitoring kvality vod',
    text: 'Vzorkujeme, měříme a vyhodnocujeme. Výsledky z laboratoře i online sond máte v jednom přehledu.',
    items: ['Vzorkování podzemních a povrchových vod', 'Laboratorní rozbory', 'Online sondy s alarmem', 'Roční zprávy pro úřady'],
    img: 'forestwater',
    tone: 'ink',
    page: {
      lead: 'Pravidelně vzorkujeme podzemní i povrchové vody, rozbory děláme ve vlastní laboratoři a online sondy hlásí změny hned, jak nastanou.',
      img: 'forestwater',
      steps: [
        ['Plán monitoringu', 'Navrhneme místa, četnost a ukazatele tak, aby odpovídaly riziku i požadavkům úřadu.'],
        ['Vzorkování', 'Odběry provádí náš terénní tým podle norem, se záznamem o každém vzorku.'],
        ['Laboratoř', 'Rozbory od základních ukazatelů po pesticidy a jejich metabolity.'],
        ['Přehled a zprávy', 'Výsledky vidíte online a jednou ročně dostanete zprávu pro úřady.'],
      ],
      get: ['Online přehled všech měření', 'Upozornění při překročení limitu', 'Roční zprávu pro vodoprávní úřad', 'Doporučení, co s výsledky dělat'],
      faq: [
        { q: 'Jak často vzorkujete?', a: 'Nejčastěji čtvrtletně. U rizikových míst doplníme online sondu, která měří nepřetržitě.' },
        { q: 'Co když výsledek překročí limit?', a: 'Ozveme se ještě ten den, doporučíme kontrolní odběr a navrhneme další postup.' },
        { q: 'Můžete převzít stávající monitoring?', a: 'Ano. Navážeme na dosavadní data, aby šlo sledovat dlouhodobé trendy.' },
      ],
    },
    widget: { label: 'Online sondy v provozu', value: '40', unit: 'ks', p: 84 },
  },
  {
    id: 'sanace',
    title: 'Sanace a ochrana zdrojů',
    text: 'Když je voda znečištěná, navrhneme a řídíme nápravu. Od analýzy rizika po kontrolní monitoring.',
    items: ['Analýza rizika', 'Návrh a dozor sanace', 'Havarijní plány', 'Ekologické audity areálů'],
    img: 'cattle',
    tone: 'deep',
    page: {
      lead: 'Když se do vody dostane znečištění, rozhoduje čas i správný postup. Zhodnotíme riziko, navrhneme nápravu a dohlédneme na ni až do posledního měření.',
      img: 'cattle',
      steps: [
        ['Průzkum znečištění', 'Zjistíme, co se kam dostalo, v jakém množství a kudy se šíří.'],
        ['Analýza rizika', 'Posoudíme, koho a co znečištění ohrožuje, a navrhneme cílové hodnoty sanace.'],
        ['Sanace', 'Navrhneme vhodnou technologii a dohlížíme na její provoz.'],
        ['Kontrolní monitoring', 'Po sanaci měříme dál, aby bylo jisté, že se znečištění nevrací.'],
      ],
      get: ['Analýzu rizika podle metodiky MŽP', 'Projekt sanace a technický dozor', 'Havarijní plán areálu', 'Závěrečnou zprávu pro úřady'],
      faq: [
        { q: 'Co dělat hned po havárii?', a: 'Zastavit únik, zavolat hasiče a nahlásit to vodoprávnímu úřadu. Pak volejte nás, pomůžeme s dalšími kroky.' },
        { q: 'Jak dlouho sanace trvá?', a: 'Od několika týdnů u menších úniků po roky u starých ekologických zátěží. Odhad dáme po průzkumu.' },
        { q: 'Kdo sanaci platí?', a: 'Obvykle ten, kdo znečištění způsobil. U starých zátěží lze často využít dotace, s žádostí pomůžeme.' },
      ],
    },
    widget: { label: 'Pokles znečištění po sanaci', value: '−76', unit: '%', p: 76 },
  },
  {
    id: 'data',
    title: 'Data, mapy a modely',
    text: 'Z naměřených hodnot stavíme modely proudění a mapy, kterým rozumí i zastupitelstvo.',
    items: ['GIS a mapové portály', 'Modely proudění podzemní vody', 'Scénáře sucha', 'Otevřená data pro obce'],
    img: 'valleyroad',
    tone: 'blue',
    page: {
      lead: 'Naměřené hodnoty proměníme v mapy a modely, které ukážou, odkud voda přitéká, kam teče a co se s ní stane v suchém roce.',
      img: 'valleyroad',
      steps: [
        ['Sběr dat', 'Spojíme vlastní měření s daty ČHMÚ, geologickými mapami a archivy.'],
        ['Model proudění', 'Sestavíme model podzemní vody a ověříme ho na skutečných měřeních.'],
        ['Scénáře', 'Spočítáme, co udělá sucho, nový odběr nebo změna hospodaření.'],
        ['Mapy pro lidi', 'Výsledky převedeme do map, kterým rozumí zastupitelstvo i veřejnost.'],
      ],
      get: ['Mapový portál pro obec nebo vodárnu', 'Model proudění podzemní vody', 'Scénáře sucha a odběrů', 'Otevřená data ve standardních formátech'],
      faq: [
        { q: 'Potřebujeme vlastní GIS?', a: 'Ne. Mapy dostanete jako webový portál, který funguje v prohlížeči.' },
        { q: 'Jak přesný je model?', a: 'Tak přesný, jak dobrá jsou data. Model vždy ověřujeme na měřeních a nejistoty uvádíme otevřeně.' },
        { q: 'Komu data patří?', a: 'Vám. Na přání je zveřejníme jako otevřená data.' },
      ],
    },
    widget: { label: 'Zmapované území', value: '1 820', unit: 'km²', p: 58 },
  },
]

export const team = [
  { id: 'jan', name: 'Jan Kalina', role: 'Zakladatel, hydrogeolog', bubble: 'Navrtal přes 300 vrtů. Nejhlubší měl 212 metrů.', lead: true , bio: 'Hydrogeologii vystudoval na Masarykově univerzitě a dvacet let vrtá po celé republice. Geoloa založil, aby obce měly k vodě data, ne dohady.', focus: ['Hydrogeologické průzkumy', 'Posudky k odběru vody', 'Strategie a partnerství'], mail: 'jan.kalina@geoloa.cz' },
  { id: 'klara', name: 'Klára Veselá', role: 'Vedoucí laboratoře', bubble: 'Ručí za každý výsledek, který od nás odejde.', lead: true , bio: 'Analytická chemička, která laboratoř Geoloa postavila od prvního přístroje. Hlídá metodiky, kalibrace i termíny.', focus: ['Rozbory pitné a podzemní vody', 'Pesticidy a jejich metabolity', 'Kontrola kvality'], mail: 'klara.vesela@geoloa.cz' },
  { id: 'tomas', name: 'Tomáš Dvořák', role: 'Projektový manažer', bubble: 'Drží termíny, rozpočty i dobrou náladu na stavbě.' , bio: 'Vede projekty od první schůzky po předání zprávy. Pomáhá obcím s rozpočtem i harmonogramem.', focus: ['Řízení zakázek', 'Komunikace s obcemi', 'Rozpočty a termíny'], mail: 'tomas.dvorak@geoloa.cz' },
  { id: 'ondrej', name: 'Ondřej Malý', role: 'Terénní technik', bubble: 'Zná každou studnu na Vysočině jménem.' , bio: 'V terénu je čtyři dny v týdnu. Odebírá vzorky, osazuje sondy a ví, kde se na Vysočině dá zaparkovat u každé studny.', focus: ['Vzorkování', 'Osazování online sond', 'Čerpací zkoušky'], mail: 'ondrej.maly@geoloa.cz' },
  { id: 'eliska', name: 'Eliška Horká', role: 'Specialistka GIS', bubble: 'Z tabulek dělá mapy, kterým rozumí každý.' , bio: 'Kartografka a GIS specialistka. Z výsledků měření skládá mapy, kterým rozumí zastupitelstvo i hasiči.', focus: ['GIS a mapové portály', 'Ochranná pásma', 'Vizualizace dat'], mail: 'eliska.horka@geoloa.cz' },
  { id: 'matej', name: 'Matěj Novák', role: 'Datový analytik', bubble: 'Píše modely proudění a hlídá alarmy sond.' , bio: 'Programuje modely proudění podzemní vody a systém, který hlídá alarmy online sond.', focus: ['Modely proudění', 'Datová infrastruktura', 'Scénáře sucha'], mail: 'matej.novak@geoloa.cz' },
  { id: 'tereza', name: 'Tereza Šimková', role: 'Dotace a granty', bubble: 'Ví, která výzva se na váš projekt hodí.' , bio: 'Zná dotační výzvy zpaměti. Pomáhá obcím připravit žádosti a hlídá, aby projekt splnil všechny podmínky.', focus: ['OPŽP a NPŽP', 'TA ČR', 'Monitorovací zprávy'], mail: 'tereza.simkova@geoloa.cz' },
  { id: 'veronika', name: 'Veronika Říhová', role: 'Komunikace a sbírka', bubble: 'Stará se o sbírku Pramen a o vztahy s obcemi.' , bio: 'Stará se o veřejnou sbírku Pramen, komunikaci s dárci a o to, aby se výsledky měření dostaly k lidem.', focus: ['Sbírka Pramen', 'Komunikace a média', 'Vzdělávání ve školách'], mail: 'veronika.rihova@geoloa.cz' },
]

export const partners = [
  { title: 'Obce a mikroregiony', text: 'Zdroje pitné vody, ochranná pásma, mapy pro zastupitelstvo.', count: '48 obcí' },
  { title: 'Vodárenské společnosti', text: 'Monitoring jímacích území a včasné varování před znečištěním.', count: '6 vodáren' },
  { title: 'Zemědělské podniky', text: 'Hospodaření, které šetří vodu i půdu. Měření dusičnanů na polích.', count: '21 farem' },
  { title: 'Univerzity a výzkum', text: 'Společné projekty, studentské praxe a otevřená data pro vědu.', count: '4 fakulty' },
]

export const cases = [
  { title: 'Nový zdroj vody pro obec na Vysočině', meta: 'Průzkum, vrt, povolení', text: 'Po dvou suchých letech obec potřebovala nový zdroj. Za sedm měsíců měla vrt s vydatností 2,1 l/s a čistou vodou.', img: 'bluelake', short: 'Zdroj pro obec', kpi: { label: 'Vydatnost vrtu', value: '2,1', unit: 'l/s', segs: 4 } },
  { title: 'Dusičnany v povodí Jihlavy', meta: 'Monitoring, data', text: 'Síť 14 vrtů ukázala, odkud dusík přitéká. Tři farmy podle toho změnily hnojení u potoka.', img: 'cattle', short: 'Dusičnany v povodí', kpi: { label: 'Monitorovací vrty', value: '14', unit: 'ks', segs: 3 } },
  { title: 'Mokřad místo meliorace', meta: 'Revitalizace, měření', text: 'Rozebrali jsme starou drenáž a vznikl mokřad. Voda z pole teď odtéká pomaleji a čistší.', img: 'tlake2', short: 'Mokřad', kpi: { label: 'Plocha mokřadu', value: '1,4', unit: 'ha', segs: 5 } },
  { title: 'Havárie nafty u potoka', meta: 'Krizová reakce, sanace', text: 'Na místě jsme byli do čtyř hodin. Norné stěny a sanační vrt zastavily únik dřív, než dorazil k prameništi.', img: 'forestwater', short: 'Havárie nafty', kpi: { label: 'Na místě do', value: '4', unit: 'h', segs: 2 } },
]

export const grants = [
  { program: 'OP Životní prostředí 2021 až 2027', project: 'Monitoring mělkých vrtů v povodí Jihlavy', amount: '4,8 mil. Kč', years: '2024 až 2026', state: 'Běží',
    by: 'Ministerstvo životního prostředí a Státní fond životního prostředí ČR, spolufinancováno Evropskou unií',
    text: 'Budujeme síť 14 monitorovacích vrtů v zemědělské krajině kolem Jihlavy. Měříme hladinu, dusičnany a pesticidy, abychom zjistili, odkud znečištění přitéká a které úpravy hospodaření pomáhají nejvíc.',
    outputs: ['14 nových monitorovacích vrtů', 'Čtvrtletní rozbory a otevřená data', 'Doporučení pro 12 zemědělských podniků'], imgs: ['cattle', 'valleyroad'] },
  { program: 'TA ČR, Prostředí pro život 2', project: 'Síť online sond pro včasné varování', amount: '7,2 mil. Kč', years: '2023 až 2026', state: 'Běží',
    by: 'Technologická agentura České republiky, program Prostředí pro život 2',
    text: 'Vyvíjíme síť online sond, která každých 15 minut měří hladinu, teplotu a vodivost v jímacím území. Při náhlé změně pošle upozornění vodárně i našemu technikovi.',
    outputs: ['40 sond v provozu', 'Systém upozornění pro vodárny', 'Software s otevřeným kódem pro obce'], imgs: ['forestwater', 'tlake1'] },
  { program: 'Národní program Životní prostředí', project: 'Revitalizace mokřadu u Telče', amount: '1,9 mil. Kč', years: '2025', state: 'Dokončeno',
    by: 'Státní fond životního prostředí ČR, Národní program Životní prostředí',
    text: 'S obcí a vlastníkem pozemku jsme přerušili starou meliorační drenáž a obnovili mokřad o ploše 1,4 hektaru. Voda z pole teď odtéká pomaleji a čistší.',
    outputs: ['Mokřad o ploše 1,4 ha', 'Tři roky měření na přítoku a výtoku', 'Naučná tabule pro veřejnost'], imgs: ['tlake2', 'bluelake'] },
  { program: 'Jihomoravský kraj, Fond Voda', project: 'Studánky a prameny pro školy', amount: '0,6 mil. Kč', years: '2024', state: 'Dokončeno',
    by: 'Jihomoravský kraj, dotační program na podporu vodního hospodářství',
    text: 'Se základními školami jsme obnovili pět studánek a vybavili třídy sadami na rozbor vody. Děti teď kvalitu vody měří samy a výsledky zveřejňují.',
    outputs: ['5 obnovených studánek', '5 školních sad na rozbor vody', 'Výukové listy pro učitele'], imgs: ['road', 'rockpeople'] },
]

export const fund = {
  name: 'Pramen',
  raised: 1384600,
  goal: 1500000,
  donors: 2318,
  since: 'květen 2026',
  ends: '2027-06-03',
  quote: { name: 'Lucie, dárkyně z Jihlavy', text: 'Studánku u nás v obci jsme znali jen jako zarostlou díru. Teď z ní zase teče čistá voda a děti k ní chodí s učitelkou měřit.' },
  funded: [
    { value: '12', label: 'obnovených studánek a pramenů' },
    { value: '5', label: 'školních sad na rozbor vody' },
    { value: '38', label: 'rozborů studní pro rodiny zdarma' },
  ],
  next: 'Aktuálně vybíráme na projekt Online sonda u pramene na Zelené Hoře.',
}

export const faq = [
  { q: 'Jak dlouho trvá hydrogeologický průzkum?', a: 'Běžný průzkum pro studnu nebo vsakování zvládneme za 3 až 6 týdnů. Větší území s vrty a čerpacími zkouškami trvá 2 až 4 měsíce. Termín vždy řekneme předem.' },
  { q: 'Kolik stojí rozbor vody ze studny?', a: 'Základní rozbor pro pitnou vodu začíná na 2 400 Kč. Rozšířený rozbor s pesticidy a kovy připravíme na míru podle toho, co je v okolí studny.' },
  { q: 'Pracujete i pro domácnosti?', a: 'Ano. Děláme rozbory studní, posudky pro nové vrty i vsakování dešťové vody. Rodinám s nízkým příjmem hradí rozbor sbírka Pramen.' },
  { q: 'Pomůžete nám s dotací?', a: 'Ano. Najdeme vhodnou výzvu, připravíme odbornou část žádosti a po schválení projekt odborně vedeme až do závěrečné zprávy.' },
  { q: 'Co dělat, když najdu znečištění ve vodě nebo u potoka?', a: 'Volejte naši havarijní linku nebo hasiče na 150. Nesahejte na látku a vyfoťte místo. Pak vyplňte hlášení v kontaktním formuláři, ozveme se do hodiny.' },
  { q: 'Jsou vaše výsledky použitelné pro úřady?', a: 'Ano. Laboratoř pracuje podle akreditovaných postupů a posudky podepisuje hydrogeolog s odbornou způsobilostí.' },
  { q: 'Jak funguje sbírka Pramen?', a: 'Sbírka běží v kolech, aktuální kolo končí v červnu 2027. Každý příspěvek jde na konkrétní pramen, studánku nebo rozbor a výsledky zveřejňujeme v novinkách.' },
]

export const intents = [
  { id: 'projekt', title: 'Nový projekt', text: 'Průzkum, monitoring nebo sanace', icon: 'drop' },
  { id: 'schuzka', title: 'Obchodní schůzka', text: 'Online nebo u nás v Brně', icon: 'calendar' },
  { id: 'spoluprace', title: 'Spolupráce', text: 'Partnerství a dlouhodobé projekty', icon: 'person' },
  { id: 'problem', title: 'Nahlásit problém', text: 'Znečištění vody nebo havárie', icon: 'alert' },
  { id: 'prace', title: 'Práce u nás', text: 'Pozice, stáže a praxe', icon: 'briefcase' },
  { id: 'sbirka', title: 'Podpořit sbírku', text: 'Příspěvek nebo firemní dar', icon: 'heart' },
]

export const jobs = [
  { title: 'Hydrogeolog / hydrogeoložka', place: 'Brno, plný úvazek' },
  { title: 'Terénní technik', place: 'Vysočina, plný úvazek' },
  { title: 'Stáž v laboratoři', place: 'Brno, pro studenty' },
]

export const timeline = [
  { year: '2016', title: 'Kancelář na dva stoly', text: 'Jan Kalina zakládá Geoloa v Brně jako dvoučlennou kancelář pro posudky studní. Prvními klienty jsou majitelé domů, kterým vyschla studna.', img: 'rockpeople', cap: 'První vzorek jsme odebírali v gumákách po kolena. Ty gumáky máme dodnes.' },
  { year: '2018', title: 'První obecní zdroj', text: 'Pro obec na Vysočině hledáme nový zdroj pitné vody. Od průzkumného vrtu po ochranná pásma, poprvé celý projekt od začátku do konce.' },
  { year: '2019', title: 'Vlastní laboratoř', text: 'Otevíráme laboratoř na Pramenné ulici v Brně a stavíme první monitorovací síť pro regionální vodárnu.', img: 'tlake1', cap: 'Laboratoř zabrala bývalou prádelnu. První rozbor trval celý den.' },
  { year: '2021', title: 'Sondy, které hlásí samy', text: 'Instalujeme první online sondy. Změnu hladiny nebo vodivosti vidíme během minut, ne až po dalším odběru.' },
  { year: '2023', title: 'Blíž k terénu', text: 'Otevíráme terénní základny v Jihlavě a Olomouci. Tým roste na dvanáct lidí a do terénu to máme kratší.', img: 'forestwater', cap: 'Z Jihlavy jsme u většiny zdrojů na Vysočině do hodiny.' },
  { year: '2024', title: 'Povodí Jihlavy', text: 'Začíná monitoring mělkých vrtů v zemědělské krajině kolem Jihlavy, podpořený z Operačního programu Životní prostředí.' },
  { year: '2025', title: 'Mokřad u Telče', text: 'Dokončujeme revitalizaci mokřadu, který zadrží vodu v krajině a zároveň ji přirozeně čistí.', img: 'tlake2', cap: 'Mokřad zadrží přes dva miliony litrů vody. Vrátily se do něj žáby.' },
  { year: '2026', title: 'Sbírka Pramen', text: 'Spouštíme veřejnou sbírku na obnovu studánek. Pracujeme v 11 krajích a s 48 obcemi, tým má 19 lidí.' },
]

export const values = [
  {
    title: 'Měříme, než radíme', text: 'Doporučení stavíme na datech z terénu, ne na odhadu.',
    intro: 'Každý projekt začíná měřením. Teprve když víme, co ve vodě skutečně je a odkud to přitéká, navrhujeme řešení.',
    steps: [
      ['Plán odběru', 'Podle rizika vybereme místa, četnost a ukazatele. Nic navíc, nic chybějícího.'],
      ['Odběr v terénu', 'Vzorky odebírá náš technik podle norem, chlazené a se záznamem o každém kroku.'],
      ['Laboratoř', 'Rozbory od základních ukazatelů po pesticidy a jejich rozkladné produkty.'],
      ['Kontrola kvality', 'Slepé vzorky a duplikáty ověří, že výsledek odpovídá skutečnosti.'],
      ['Doporučení', 'Až s daty v ruce navrhneme opatření a řekneme, co přinese.'],
    ],
    imgs: ['rockpeople', 'forestwater'],
  },
  {
    title: 'Mluvíme srozumitelně', text: 'Výsledky vysvětlíme tak, aby podle nich mohl rozhodnout každý.',
    intro: 'Tabulka plná čísel nikomu nepomůže. Výsledky převádíme do podoby, se kterou může pracovat starosta, farmář i majitel studny.',
    steps: [
      ['Shrnutí na jedné stránce', 'Co jsme zjistili, co to znamená a co doporučujeme. Bez zkratek.'],
      ['Mapa místo tabulky', 'Výsledky ukážeme v mapě, kde je hned vidět, kde je problém.'],
      ['Schůzka na místě', 'Výsledky vysvětlíme osobně, klidně na zasedání zastupitelstva.'],
      ['Otevřená data', 'Na přání data zveřejníme, aby je mohli využít i další.'],
    ],
    imgs: ['valleyroad', 'cattle'],
  },
  {
    title: 'Voda nemá hranice', text: 'Spojujeme obce, farmy a vodárny, protože sdílí jedno povodí.',
    intro: 'Co se stane na poli nad obcí, skončí ve studni pod ní. Proto řešíme celé povodí a k jednomu stolu posadíme všechny, kdo ho sdílí.',
    steps: [
      ['Mapa povodí', 'Zjistíme, odkud voda přitéká a kdo všechno ji ovlivňuje.'],
      ['Jeden stůl', 'Pozveme obce, zemědělce i vodárnu a hledáme řešení, které dává smysl všem.'],
      ['Společný plán', 'Dohodneme opatření, termíny a kdo za co odpovídá.'],
      ['Sdílený monitoring', 'Všichni vidí stejná data, takže je jasné, jestli opatření fungují.'],
    ],
    imgs: ['tlake2', 'alpine'],
  },
]

export const articles = [
  {
    slug: 'pesticidy-v-povrchovych-vodach',
    cat: 'Výzkum',
    date: '2026-12-02',
    title: 'Pesticidy najdeme téměř v každém potoce',
    excerpt: 'V 493 z 525 sledovaných profilů povrchových vod se našly pesticidy nebo jejich metabolity. Co to číslo znamená a co s ním dělat.',
    img: 'forestwater',
    read: 5,
    body: [
      'Státní podniky Povodí sledují pesticidy a jejich metabolity ve stovkách profilů na řekách a potocích. Podle Modré zprávy za rok 2020 je našly v 493 z 525 měřených profilů, tedy v 93,9 %.',
      'Nález ještě neznamená překročený limit. Ukazuje ale, jak široce se látky z ošetřování polí dostávají do vody. Nejčastěji jde o metabolity, tedy produkty rozkladu, které jsou stabilnější než původní látka.',
      'Hydrologická ročenka ČHMÚ za rok 2024 uvádí, že v povrchových vodách byly nejčastěji překročeny limity pro živiny, ukazatele organického znečištění, polyaromatické uhlovodíky a některé pesticidy.',
      'Pomáhají ochranné pásy podél vodotečí, šetrnější aplikace přípravků a lepší zadržování vody v krajině. V povodí Jihlavy proto s farmáři měříme, kde je zatížení největší, a opatření cílíme tam.',
    ],
    sources: [
      { title: 'Estav.cz, Kvalita podzemních vod se loni zlepšila (Modrá zpráva, data 2020)', href: 'https://www.estav.cz/cz/10064.kvalita-podzemnich-vod-se-loni-zlepsila-limity-prekracuje-82-4-procenta-vzorku' },
      { title: 'ČHMÚ, Hydrologická ročenka České republiky 2024, tisková zpráva', href: 'https://intranet.chmi.cz/files/portal/docs/tiskove_zpravy/2025/TZ_HR_2024.pdf' },
    ],
  },
  {
    slug: 'podzemni-vody-nad-limitem',
    cat: 'Výzkum',
    date: '2026-11-28',
    title: 'Proč čtyři z pěti vzorků podzemní vody překročí limit',
    excerpt: '82,4 % vzorků podzemní vody překročilo limit alespoň jednoho ukazatele. U mělkých vrtů je to ještě víc.',
    img: 'tlake3',
    read: 5,
    body: [
      'Podle Modré zprávy za rok 2020 překročilo limit alespoň jednoho ukazatele 82,4 % vzorků podzemní vody. U mělkých vrtů to bylo dokonce 95,5 % případů.',
      'Limity překračovaly hlavně pesticidy a jejich metabolity, dále anorganické látky jako amonné ionty, dusičnany a fosforečnany, organické látky a kovy. ČHMÚ i v ročence za rok 2024 uvádí, že v podzemních vodách nejčastěji nachází látky ze zemědělské výroby.',
      'Mělké vrty a studny jsou nejzranitelnější, protože voda k nim dorazí z povrchu nejrychleji. Proto doporučujeme majitelům studní rozbor aspoň jednou ročně.',
      'Podzemní voda se obměňuje pomalu, takže zlepšení se projeví až po letech. O to důležitější je chránit zdroje už dnes.',
    ],
    sources: [
      { title: 'Estav.cz, Kvalita podzemních vod se loni zlepšila, limity překračuje 82,4 % vzorků', href: 'https://www.estav.cz/cz/10064.kvalita-podzemnich-vod-se-loni-zlepsila-limity-prekracuje-82-4-procenta-vzorku' },
      { title: 'ČHMÚ, Hydrologická ročenka České republiky 2024, tisková zpráva', href: 'https://intranet.chmi.cz/files/portal/docs/tiskove_zpravy/2025/TZ_HR_2024.pdf' },
      { title: 'MZe a MŽP, Zpráva o stavu vodního hospodářství ČR v roce 2025', href: 'https://mze.gov.cz/public/portal/mze/-a101078---D_DURVof/modra-zprava-2025' },
    ],
  },
  {
    slug: 'jak-stat-sleduje-podzemni-vody',
    cat: 'Výzkum',
    date: '2026-11-20',
    title: 'Jak stát sleduje kvalitu podzemních vod',
    excerpt: 'ČHMÚ měří kvalitu podzemních vod v 727 objektech. Vysvětlujeme, jak síť funguje a kde ji doplňují obce a firmy.',
    img: 'valleyroad',
    read: 4,
    body: [
      'Český hydrometeorologický ústav podle své ročenky za rok 2025 sleduje kvalitu podzemních vod v 727 objektech monitorování. Jde o vrty a prameny po celé republice s ručním i automatickým programem.',
      'Státní síť ukazuje celkový obraz. Pro konkrétní obec nebo jímací území je ale často příliš řídká. Proto si vodárny a obce zřizují vlastní monitorovací vrty a online sondy.',
      'Data z obou zdrojů se dobře doplňují. Státní síť ukazuje dlouhodobý vývoj, lokální měření zachytí změnu přímo tam, kde lidé vodu pijí.',
    ],
    sources: [
      { title: 'ČHMÚ, Ročenka 2025', href: 'https://info.chmi.cz/rocniShrnuti/Rocenka_2025.pdf' },
      { title: 'MZe, Informační zpráva o hydrologické situaci za listopad 2025', href: 'https://mze.gov.cz/public/portal/mze/-a86568---f28_mUOX/informacni-zprava-o-hydrologicke-situaci-za-listopad-2025' },
    ],
  },
  {
    slug: 'pesticidy-v-podzemni-vode',
    cat: 'Výzkum',
    date: '2025-11-24',
    title: 'Proč pesticidy v podzemní vodě nezmizí přes noc',
    excerpt: 'Látky zakázané před lety nacházíme ve vrtech dodnes. Vysvětlujeme, proč to tak je a co s tím jde dělat.',
    img: 'cattle',
    read: 6,
    body: [
      'Podle ČHMÚ patří pesticidy a dusíkaté látky mezi nejčastější znečištění podzemních vod v Česku. Často nejde o samotné účinné látky, ale o jejich metabolity, tedy produkty rozkladu.',
      'Podzemní voda se obměňuje pomalu. V mělkých kolektorech jde o roky, v hlubších o desítky let. Co se do půdy dostalo dřív, k nám teprve přitéká.',
      'V povodí Jihlavy proto měříme ve 14 vrtech čtyřikrát ročně. Z výsledků skládáme mapu, kde je zatížení největší, a s farmáři ladíme ochranné pásy u vodotečí.',
      'Majitelům studní radíme jednoduše. Nechte si udělat rozbor aspoň jednou ročně, a když voda změní chuť nebo barvu, tak hned.',
    ],
    sources: [{ title: 'ČHMÚ, Hydrologická ročenka České republiky 2024, tisková zpráva', href: 'https://intranet.chmi.cz/files/portal/docs/tiskove_zpravy/2025/TZ_HR_2024.pdf' }],
  },
  {
    slug: 'mokrad-misto-meliorace',
    cat: 'Projekty',
    date: '2025-10-30',
    title: 'Mokřad místo meliorace po prvním roce měření',
    excerpt: 'Rozebrali jsme starou drenáž u Telče. Po roce víme, kolik vody krajina zadrží a jak se změnila její kvalita.',
    img: 'tlake2',
    read: 5,
    body: [
      'Meliorace odváděly vodu z polí co nejrychleji. Dnes, v době sucha, by se nám ta voda hodila. U Telče jsme proto s obcí a vlastníkem pozemku drenáž přerušili a vznikl mokřad o ploše 1,4 hektaru.',
      'Za první rok mokřad zachytil většinu jarních srážek a odtok z pole se zpomalil. Koncentrace dusičnanů na výtoku byla v průměru nižší než na přítoku.',
      'Projekt podpořil Národní program Životní prostředí. Měření pokračuje další dva roky a data zveřejňujeme v mapě pro obec.',
    ],
  },
  {
    slug: 'sit-online-sond',
    cat: 'Technologie',
    date: '2024-09-18',
    title: 'Spustili jsme síť 40 online sond',
    excerpt: 'Sondy měří hladinu, teplotu a vodivost každých 15 minut. Když se něco změní, víme to dřív než vodárna.',
    img: 'bluelake',
    read: 4,
    body: [
      'Ruční vzorkování ukáže stav vody jednou za čas. Online sonda ho ukazuje pořád. Ve spolupráci s vodárnou jsme osadili 40 sond v jímacím území a jeho okolí.',
      'Každá sonda posílá data do našeho systému. Při náhlém skoku vodivosti nebo poklesu hladiny přijde upozornění technikovi i vodárně.',
      'Projekt financuje TA ČR z programu Prostředí pro život 2. Software chystáme zveřejnit jako otevřený, aby ho mohly používat i další obce.',
    ],
  },
  {
    slug: 'je-vase-studna-v-poradku',
    cat: 'Rady',
    date: '2024-08-27',
    title: 'Jak poznat, že je vaše studna v pořádku',
    excerpt: 'Čirá voda ještě neznamená čistou vodu. Pět kroků, které by měl znát každý majitel studny.',
    img: 'road',
    read: 4,
    body: [
      'Nechte si udělat rozbor aspoň jednou za rok, ideálně na jaře. Základní rozbor odhalí bakterie, dusičnany, železo i tvrdost.',
      'Hlídejte okolí studny. Žumpa, hnojiště nebo parkování aut by neměly být blíž než pár desítek metrů.',
      'Po povodni nebo dlouhém suchu vodu nepijte, dokud ji nezkontrolujete. Změna chuti, zápachu nebo barvy je vždy důvod k rozboru.',
      'Studnu udržujte zakrytou a s neporušeným zhlavím. Do studny nemá co padat listí ani zatékat voda z povrchu.',
    ],
  },
  {
    slug: 'pramen-dvanacta-studanka',
    cat: 'Sbírka',
    date: '2026-07-15',
    title: 'Sbírka Pramen obnovila dvanáctou studánku',
    excerpt: 'Studánka pod Javořicí znovu teče. Díky dárcům má nové zhlaví, odtok a tabulku s výsledky rozboru.',
    img: 'rockpeople',
    read: 3,
    body: [
      'Studánka byla léta zanesená a voda v ní stála. Dobrovolníci z obce ji vyčistili, my jsme udělali rozbor a navrhli nové zhlaví s odtokem.',
      'Výsledky rozboru visí přímo u studánky. Kvalitu budeme kontrolovat dvakrát ročně a zveřejníme ji vždy tady v novinkách.',
      'Díky 2 318 dárcům jsme zatím obnovili dvanáct studánek a pramenů.',
    ],
  },
  {
    slug: 'sucho-a-melke-vrty',
    cat: 'Výzkum',
    date: '2025-06-09',
    title: 'Co letošní sucho ukázalo v mělkých vrtech',
    excerpt: 'Hladiny mělkých podzemních vod se regionálně liší. Ukazujeme, kde jsou studny nejvíc ohrožené.',
    img: 'valleyhero',
    read: 5,
    body: [
      'Podle ČHMÚ byla hladina mělkých podzemních vod v roce 2025 celkově mírně podnormální, se znatelnými rozdíly mezi regiony.',
      'V našich vrtech na Vysočině jsme letos viděli rychlejší pokles po suchém jaru. Obce, které mají jediný mělký zdroj, by měly myslet na záložní řešení.',
      'Pomáháme s hledáním nových zdrojů i se zadržováním vody v krajině, aby se zásoby stihly doplnit.',
    ],
    sources: [{ title: 'ČTK, České noviny, Zpráva o stavu vodního hospodářství', href: 'https://www.ceskenoviny.cz/zpravy/2908882' }],
  },
  {
    slug: 'fosfor-a-sinice',
    cat: 'Výzkum',
    date: '2025-05-21',
    title: 'Odkud se bere fosfor a jak ho zadržet před sinicemi',
    excerpt: 'Sinice v rybnících nejsou jen letní nepříjemnost. Jejich příčinou je hlavně fosfor z krajiny i z odpadních vod.',
    img: 'tlake1',
    read: 5,
    body: [
      'Ministerstvo zdravotnictví uvádí, že se sinice v našich vodách vyskytují hlavně kvůli vysokým koncentracím fosforu.',
      'Fosfor se do vody dostává z erodované půdy, z hnojení i z nedostatečně čištěných odpadních vod. Část se ukládá v sedimentech rybníků a uvolňuje se v teple.',
      'Pomáhají ochranné pásy, záchytné mokřady a lepší čištění odpadních vod v malých obcích. Pro obce navrhujeme kombinaci, která se vejde do rozpočtu.',
    ],
    sources: [{ title: 'Ministerstvo zdravotnictví, Zpráva o kvalitě vody ke koupání za sezonu 2025', href: 'https://mzd.gov.cz/?p=217409' }],
  },
  {
    slug: 'nove-metody-laboratore',
    cat: 'Firma',
    date: '2024-11-12',
    title: 'Laboratoř rozšiřuje rozbory o nové metody',
    excerpt: 'Nově měříme i vybrané metabolity pesticidů. Výsledky dostanete do pěti pracovních dnů.',
    img: 'cow',
    read: 3,
    body: [
      'Rozšířili jsme laboratoř o další přístroj a metody pro stanovení vybraných metabolitů pesticidů ve vodě.',
      'Pro obce a vodárny to znamená kratší čekání a méně předávání vzorků mezi laboratořemi. Výsledky jsou do pěti pracovních dnů.',
      'Ceník rozborů vám pošleme na vyžádání přes kontaktní formulář.',
    ],
  },
]
articles.sort((a, b) => b.date.localeCompare(a.date))

export const photoCredits = [
  { name: 'Aneta Vobořilová', user: 'anetvob', what: 'Krajina, jezera a pastviny (úvodní fotka a většina webu)' },
  { name: 'Erik Fabian', user: 'fabianerik', what: 'Tyrkysová horská jezera' },
  { name: 'Deetouch Media', user: 'deetouch', what: 'Údolí se silnicí' },
  { name: 'Bohdan Tar', user: 'bttar', what: 'Portrét (Jan Kalina)' },
  { name: 'Beatriz Cattel', user: 'bicattel', what: 'Portrét (Klára Veselá)' },
  { name: 'Mostafa KordZangeneh', user: 'mossikz', what: 'Portrét (Tomáš Dvořák)' },
  { name: 'Samuel Yongbo Kwon', user: 'samuelyongbo', what: 'Portrét (Ondřej Malý)' },
  { name: 'Daria Trofimova', user: 'da161', what: 'Portrét (Eliška Horká)' },
  { name: 'Elena Golubeva', user: 'elenagolubeva', what: 'Portrét (Matěj Novák)' },
  { name: 'Vitaliy Shevchenko', user: 'vitaliyshev89', what: 'Portrét (Tereza Šimková)' },
  { name: 'Ionela Mat', user: 'ionelaaaaa', what: 'Portrét (Veronika Říhová)' },
  { name: 'Portraits of Modern Dairy', user: 'portraitsofmoderndairy', what: 'Rodina na farmě (karta v úvodu)' },
  { name: 'Kalen Emsley', user: 'kalenemsley', what: 'Zasněžené hory nad údolím (O nás)' },
  { name: 'dan carlson', user: 'dan_carl5on', what: 'Kapky na listu (služba Průzkum)' },
  { name: 'Portraits of Modern Dairy', user: 'portraitsofmoderndairy', what: 'Rodina na farmě (karta v úvodu)' },
  { name: 'Evgeny Bauder', user: 'evgeny19780103', what: 'Portrét dárkyně ve sbírce' },
  { name: 'kids&me Germany', user: 'kidsandme', what: 'Ikona dárce' },
  { name: 'Mustafa akın', user: 'msaimakin', what: 'Ikona dárce' },
  { name: 'Sierra Keat', user: 'keatsi9', what: 'Ikona dárce' },
  { name: 'Haberdoedas', user: 'haberdoedas', what: 'Ikona dárce' },
  { name: 'Zdeněk Macháček', user: 'zmachacek', what: 'Ikona dárce' },
]

// ukázkové dary do sbírky Pramen (koncept, smyšlené)
export const donations = [
  ['Lucie Nováková', 500, '2026-12-12', 'Studánka u nás v obci znovu teče. Děkujeme!'],
  ['Petr Dvořák', 1000, '2026-12-11', ''],
  ['Rodina Králových', 2000, '2026-12-10', 'Na rozbor studny pro někoho, kdo si ho nemůže dovolit.'],
  ['Anonymní dárce', 300, '2026-12-10', ''],
  ['Jana Svobodová', 250, '2026-12-09', 'Malý příspěvek, ale od srdce.'],
  ['ZŠ Telč, třída 7. B', 1500, '2026-12-08', 'Vybrali jsme na jarmarku. Těšíme se na laboratoř!'],
  ['Martin Černý', 5000, '2026-12-07', 'Za čistou vodu pro děti.'],
  ['Eva Procházková', 200, '2026-12-06', ''],
  ['Tomáš Kučera', 750, '2026-12-05', 'Pramen pod Zelenou Horou si to zaslouží.'],
  ['Hasiči Polná', 3000, '2026-12-04', 'Voda je život, držíme palce.'],
  ['Kateřina Veselá', 400, '2026-12-03', ''],
  ['Jiří Horák', 1200, '2026-12-02', 'Pravidelně, každý měsíc.'],
  ['Anonymní dárce', 100, '2026-12-01', 'Víc teď nedám, ale fandím vám.'],
  ['Pekárna U Mlýna', 10000, '2026-11-29', 'Bez dobré vody není dobrý chleba.'],
  ['Markéta Pokorná', 600, '2026-11-28', ''],
  ['Ondřej Beneš', 350, '2026-11-27', 'Děkuji, že to děláte.'],
  ['Spolek Vysočina žije', 4000, '2026-11-25', 'Na obnovu studánek v našem kraji.'],
  ['Barbora Marková', 150, '2026-11-24', ''],
  ['Lukáš Fiala', 2500, '2026-11-22', 'K narozeninám místo dárků.'],
  ['Zdeňka Růžičková', 500, '2026-11-20', 'Pamatuji, jak jsme z té studánky pili jako děti.'],
  ['Anonymní dárce', 1000, '2026-11-18', ''],
  ['Vojtěch Šimek', 800, '2026-11-16', 'Hodně štěstí s online sondou.'],
  ['Farma Pod Lesem', 6000, '2026-11-14', 'Chceme vědět, co ve vodě je. Rádi pomůžeme.'],
  ['Alena Doležalová', 300, '2026-11-12', ''],
  ['David Kříž', 1500, '2026-11-10', 'Za celou rodinu.'],
  ['Hana Zemanová', 200, '2026-11-08', 'Studánky jsou poklad.'],
  ['Skautský oddíl Prameny', 2200, '2026-11-05', 'Vybrali jsme na táboře. Ahoj!'],
  ['Pavel Holub', 450, '2026-11-03', ''],
  ['Simona Kolářová', 900, '2026-10-30', 'Ať voda teče čistá i našim vnukům.'],
  ['Obec Zelená Hora', 15000, '2026-10-28', 'Děkujeme za pomoc s naším pramenem.'],
]
