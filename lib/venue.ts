/**
 * Venue Hire — 2027 Rate Card
 * ---------------------------
 * Source of truth for /groups/events (venue section).
 * Mirrors "Víkingaheimar verðskrá" pages 2–4 (Meetings & Packages,
 * Spaces & Hire, Terms & Conditions). Update here when the rate card changes.
 *
 * Every visible string is bilingual: { en, is }. Prices live once, unlocalised.
 */

export type Lang = "en" | "is";
export type T = { en: string; is: string };

/** Pick the string for the active language. */
export const tr = (s: T, lang: Lang) => s[lang];

export type PriceRow = {
  name: T;
  detail?: T;
  /** ISK, VAT included. null = "On request". */
  price: number | null;
};

export type PriceGroup = {
  id: string;
  title: T;
  note: T;
  unit: T;
  rows: PriceRow[];
};

export type VenueSpace = {
  id: string;
  name: string;
  epithet: T;
  description: T;
  /** landscape: render at 16:10 instead of the default portrait 4:5. */
  image?: { src: string; alt: T; landscape?: boolean };
  specs: { value: string; label: T }[];
  hire: PriceRow[];
};

export const RATE_YEAR = "2027";

export const spaces: VenueSpace[] = [
  {
    id: "vinland",
    name: "Vínland",
    epithet: { en: "The exhibition hall", is: "Sýningarsalurinn" },
    description: {
      en: "The hall that holds Íslendingur — the 22.5-metre ship that sailed to Vínland in 2000 — exclusively yours, for dinners, receptions and launches. Guests gather alongside her, and can walk aboard.",
      is: "Salurinn sem hýsir Íslending — 22,5 metra skipið sem sigldi til Vínlands árið 2000 — út af fyrir ykkur, fyrir kvöldverði, móttökur og kynningar. Gestir safnast saman við skipið og geta gengið um borð.",
    },
    image: {
      src: "/events/venue/long-table-sunset.jpeg",
      alt: {
        en: "Long candlelit tables set beneath the hull of Íslendingur at sunset",
        is: "Langborð undir kili Íslendings við sólsetur",
      },
    },
    specs: [
      { value: "140", label: { en: "Seated guests", is: "Gestir í sæti" } },
      { value: "22.5 m", label: { en: "Viking ship overhead", is: "Víkingaskip yfir borðum" } },
      { value: "4–6 h", label: { en: "Evening hire", is: "Kvöldleiga" } },
    ],
    hire: [
      {
        name: { en: "Private evening hire", is: "Einkaleiga að kvöldi" },
        detail: {
          en: "4–6 hours after the museum closes. The hall and the exhibition exclusively yours. Seats 140.",
          is: "4–6 klukkustundir eftir lokun safnsins. Salurinn og sýningin alfarið ykkar. Sæti fyrir 140.",
        },
        price: 250000,
      },
      {
        name: { en: "Daytime exclusive closure", is: "Lokun safnsins að degi til" },
        detail: {
          en: "The museum closed to the public during opening hours. Priced on the date.",
          is: "Safnið lokað almenningi á opnunartíma. Verð fer eftir dagsetningu.",
        },
        price: null,
      },
    ],
  },
  {
    id: "logberg",
    name: "Lögberg",
    epithet: { en: "The meeting room", is: "Fundarsalurinn" },
    description: {
      en: "A dedicated conference room opening off Vínland, for meetings, presentations, training days and launches. Ceiling projector, screen, sound system and acoustic ceiling. Refreshments can be served in the room.",
      is: "Sérstakur fundarsalur inn af Vínlandi, fyrir fundi, kynningar, námskeið og vörukynningar. Skjávarpi í lofti, sýningartjald, hljóðkerfi og hljóðvistarloft. Veitingar má bera fram í salnum.",
    },
    image: {
      src: "/events/venue/logberg-meeting.jpeg",
      alt: {
        en: "A full meeting in Lögberg, presenter at the projector screen and guests seated at tables",
        is: "Fullsetinn fundur í Lögbergi, fyrirlesari við sýningartjaldið og gestir við borð",
      },
      landscape: true,
    },
    specs: [
      { value: "75 m²", label: { en: "Floor area", is: "Gólfflötur" } },
      { value: "60", label: { en: "Theatre-style", is: "Í bíóuppröðun" } },
      { value: "35", label: { en: "At tables", is: "Við borð" } },
    ],
    hire: [
      {
        name: { en: "Half day", is: "Hálfur dagur" },
        detail: {
          en: "Up to 4 hours. Projector, screen and sound system included.",
          is: "Allt að 4 klukkustundir. Skjávarpi, tjald og hljóðkerfi innifalið.",
        },
        price: 80000,
      },
      {
        name: { en: "Full day", is: "Heill dagur" },
        detail: {
          en: "Up to 8 hours. Same room and equipment.",
          is: "Allt að 8 klukkustundir. Sami salur og búnaður.",
        },
        price: 110000,
      },
    ],
  },
];

export const priceGroups: PriceGroup[] = [
  {
    id: "packages",
    title: { en: "Packages", is: "Pakkar" },
    note: {
      en: "Refreshments and museum admission combined, in one rate.",
      is: "Veitingar og aðgangur að safninu saman, á einu verði.",
    },
    unit: { en: "Per adult", is: "Á fullorðinn" },
    rows: [
      {
        name: { en: "Welcome Moment", is: "Velkomin stund" },
        detail: {
          en: "One glass of prosecco, wine or beer, fruit and sandwiches always including vegetarian, and full museum admission with access on board Íslendingur. Built for arrival-day groups.",
          is: "Eitt glas af prosecco, víni eða bjór, ávextir og snittur, alltaf með grænmetisvalkosti, og fullur aðgangur að safninu, einnig um borð í Íslending. Hugsað fyrir hópa á komudegi.",
        },
        price: 5500,
      },
      {
        name: { en: "Breakfast + admission", is: "Morgunverður + aðgangur" },
        detail: { en: "Buffet in the hall, beside the ship.", is: "Hlaðborð í salnum, við skipið." },
        price: 4500,
      },
      {
        name: { en: "Meat Soup + admission", is: "Kjötsúpa + aðgangur" },
        detail: { en: "Traditional Icelandic lamb soup, served with bread.", is: "Hefðbundin íslensk kjötsúpa, borin fram með brauði." },
        price: 4700,
      },
      {
        name: { en: "Thor + admission", is: "Þór + aðgangur" },
        detail: { en: "Harðfiskur with butter and a cold Viking beer.", is: "Harðfiskur með smjöri og kaldur Víking bjór." },
        price: 5000,
      },
    ],
  },
  {
    id: "meetings",
    title: { en: "Meetings & Receptions", is: "Fundir og móttökur" },
    note: {
      en: "For meetings in Lögberg and receptions in Vínland. Minimum 10 pax.",
      is: "Fyrir fundi í Lögbergi og móttökur í Vínlandi. Lágmark 10 manns.",
    },
    unit: { en: "Per person", is: "Á mann" },
    rows: [
      {
        name: { en: "Coffee, tea and water", is: "Kaffi, te og vatn" },
        detail: {
          en: "Served in Lögberg or in the hall, replenished throughout.",
          is: "Borið fram í Lögbergi eða í salnum, fyllt á allan tímann.",
        },
        price: 590,
      },
      { name: { en: "Soft drinks", is: "Gosdrykkir" }, price: 790 },
      {
        name: { en: "Savoury sandwiches", is: "Smurðar samlokur" },
        detail: {
          en: "Four pieces per person, vegetarian included as standard.",
          is: "Fjórir bitar á mann, grænmetisvalkostur alltaf innifalinn.",
        },
        price: 2500,
      },
      {
        name: { en: "One glass", is: "Eitt glas" },
        detail: { en: "Prosecco, wine or beer.", is: "Prosecco, vín eða bjór." },
        price: 1490,
      },
    ],
  },
];

export const occasions: { title: T; body: T }[] = [
  {
    title: { en: "Private dinners", is: "Einkakvöldverðir" },
    body: {
      en: "Long candlelit tables laid beneath the hull of Íslendingur, the museum closed and the evening yours alone.",
      is: "Langborð undir kili Íslendings, safnið lokað og kvöldið ykkar eitt.",
    },
  },
  {
    title: { en: "Receptions & launches", is: "Móttökur og kynningar" },
    body: {
      en: "Drinks and canapés in the hall, guests free to wander the exhibition and climb aboard the ship.",
      is: "Drykkir og smáréttir í salnum, gestum frjálst að skoða safnið og ganga um borð í skipið.",
    },
  },
  {
    title: { en: "Meetings & training days", is: "Fundir og námskeið" },
    body: {
      en: "Lögberg for the work, Vínland for the coffee break — a day out of the office.",
      is: "Lögberg fyrir vinnuna, Vínland fyrir kaffipásuna — dagur utan skrifstofunnar.",
    },
  },
  {
    title: { en: "Arrival-day groups", is: "Hópar á komudegi" },
    body: {
      en: "A great place to start the day — small bites, dinner or coffee, on your first or last day in Iceland.",
      is: "Frábært að byrja daginn hér í smáréttum, kvöldverð eða kaffi — fyrsti eða síðasti dagurinn á Íslandi.",
    },
  },
];

export const practical: { label: T; value: T }[] = [
  {
    label: { en: "Location", is: "Staðsetning" },
    value: {
      en: "Víkingabraut 1, 260 Reykjanesbær. Eleven minutes from Keflavík International Airport, about 45 minutes from Reykjavík.",
      is: "Víkingabraut 1, 260 Reykjanesbær. Ellefu mínútur frá Keflavíkurflugvelli, um 45 mínútur frá Reykjavík.",
    },
  },
  {
    label: { en: "Access", is: "Aðgengi" },
    value: {
      en: "Level entrance from the street, step-free throughout, elevator, wheelchair available on site. Five restrooms.",
      is: "Inngangur í götuhæð, þrepalaust alls staðar, lyfta og hjólastóll á staðnum. Fimm salerni.",
    },
  },
  {
    label: { en: "Parking", is: "Bílastæði" },
    value: {
      en: "Coach and car parking directly at the entrance.",
      is: "Rútu- og bílastæði beint við innganginn.",
    },
  },
  {
    label: { en: "Hours", is: "Opnunartími" },
    value: {
      // Previous text (before Christmas closure, 2026-12-22):
      // en: "Open daily. 09:00–17:00 in summer, 10:00–16:00 in winter. Opening outside those hours for pre-booked groups is by arrangement, at no additional charge.",
      // is: "Opið alla daga. 09:00–17:00 á sumrin, 10:00–16:00 á veturna. Opnun utan þess tíma fyrir fyrirfram bókaða hópa eftir samkomulagi, án aukagjalds.",
      en: "Open daily, except 24–26 December, 31 December and 1 January. 09:00–17:00 in summer, 10:00–16:00 in winter. Opening outside those hours for pre-booked groups is by arrangement, at no additional charge.",
      is: "Opið alla daga nema 24.–26. desember, 31. desember og 1. janúar. 09:00–17:00 á sumrin, 10:00–16:00 á veturna. Opnun utan þess tíma fyrir fyrirfram bókaða hópa eftir samkomulagi, án aukagjalds.",
    },
  },
];

export const admissionIncludes: T[] = [
  {
    en: "Full access to the museum, including Íslendingur and the Viking-age exhibition, and access on board the ship herself.",
    is: "Fullur aðgangur að safninu, þar á meðal Íslendingi og víkingaaldarsýningunni, og aðgangur um borð í skipið sjálft.",
  },
  {
    en: "Viking costumes and the photo booth on the upper floor, free to all guests.",
    is: "Víkingabúningar og myndabás á efri hæð, frítt fyrir alla gesti.",
  },
  {
    en: "Your own licensed guide is welcome to conduct the visit at no additional charge. Víkingaheimar does not provide museum-guided visits.",
    is: "Ykkar eigin leiðsögumaður er velkominn að leiða heimsóknina án aukagjalds. Víkingaheimar bjóða ekki upp á leiðsögn um safnið.",
  },
  {
    en: "Toilets, luggage storage, WiFi, and coach parking at the entrance.",
    is: "Salerni, farangursgeymsla, þráðlaust net og rútustæði við innganginn.",
  },
];

export const generalConditions: T[] = [
  {
    en: "All rates are NET, in ISK, and include VAT. No commission applies. There are no guide fees, no reservation fees and no administrative fees.",
    is: "Öll verð eru NETTÓ, í ISK, og með virðisaukaskatti. Engin þóknun. Engin leiðsögugjöld, bókunargjöld eða umsýslugjöld.",
  },
  {
    en: "Refreshment prices do not include museum admission. Admission is charged separately at the applicable rate.",
    is: "Verð á veitingum innifelur ekki aðgang að safninu. Aðgangur er innheimtur sérstaklega samkvæmt gildandi verði.",
  },
  {
    en: "Minimum 10 pax for refreshment services. There is no minimum group size for admission only.",
    is: "Lágmark 10 manns fyrir veitingar. Engin lágmarksstærð hóps fyrir aðgang eingöngu.",
  },
  {
    en: "Breakfast is served until 10:30. For later arrivals, let us know in advance and we will do our best to accommodate — or offer meat soup with bread as an alternative.",
    is: "Morgunverður er borinn fram til 10:30. Ef hópurinn kemur síðar, látið okkur vita fyrirfram og við gerum okkar besta — eða bjóðum kjötsúpu með brauði í staðinn.",
  },
  {
    en: "Complimentary places: one tour escort and one driver free with every group, admission and refreshments included. Additional escorts are charged at the group rate.",
    is: "Frípláss: einn fararstjóri og einn bílstjóri frítt með hverjum hópi, aðgangur og veitingar innifalin. Aukafararstjórar greiða hópverð.",
  },
  {
    en: "School groups: all accompanying teachers are free of charge, with no cap.",
    is: "Skólahópar: allir kennarar sem fylgja hópnum fá frítt, án hámarks.",
  },
  {
    en: "Venue hire covers the hall, tables and seating, sound for background music and announcements, and museum admission for the group where the museum is closed to the public.",
    is: "Salarleiga innifelur salinn, borð og stóla, hljóðkerfi fyrir bakgrunnstónlist og tilkynningar, og aðgang að safninu fyrir hópinn þegar safnið er lokað almenningi.",
  },
  {
    en: "Groups dining in the hall during normal opening hours pay no venue hire.",
    is: "Hópar sem borða í salnum á venjulegum opnunartíma greiða enga salarleigu.",
  },
  {
    en: "Meeting room: we will agree a set-up window with you in advance, and we ask that the presenter's laptop is tested with the projector before guests arrive.",
    is: "Fundarsalur: við semjum um uppsetningartíma fyrirfram og biðjum um að fartölva framsögumanns sé prófuð við skjávarpann áður en gestir mæta.",
  },
  {
    en: "Final passenger numbers are required no later than 48 hours before arrival. Numbers confirmed at that point are the numbers invoiced.",
    is: "Endanlegur fjöldi þarf að berast eigi síðar en 48 klukkustundum fyrir komu. Sá fjöldi sem þá er staðfestur er sá fjöldi sem reikningsfærður er.",
  },
];

export const cancellation: { label: T; value: T }[] = [
  {
    label: { en: "Groups up to 50 guests", is: "Hópar allt að 50 manns" },
    value: { en: "No charge more than 48 hours before arrival.", is: "Ekkert gjald ef afbókað er meira en 48 klst. fyrir komu." },
  },
  {
    label: { en: "Groups of 51 guests or more", is: "Hópar 51 manns eða fleiri" },
    value: { en: "No charge more than 7 days before arrival.", is: "Ekkert gjald ef afbókað er meira en 7 dögum fyrir komu." },
  },
  {
    label: { en: "Private venue hire", is: "Einkaleiga á sal" },
    value: { en: "No charge more than 14 days before the event.", is: "Ekkert gjald ef afbókað er meira en 14 dögum fyrir viðburð." },
  },
  {
    label: { en: "Inside those windows", is: "Innan þeirra tímamarka" },
    value: {
      en: "50% of confirmed refreshments and venue hire. 100% for a no-show.",
      is: "50% af staðfestum veitingum og salarleigu. 100% ef hópurinn mætir ekki.",
    },
  },
  {
    label: { en: "Museum admission", is: "Aðgangur að safninu" },
    value: {
      en: "Never charged in any cancellation scenario, including a no-show.",
      is: "Aldrei innheimtur við afbókun, jafnvel þótt hópurinn mæti ekki.",
    },
  },
];

export const paymentTerms: T[] = [
  {
    en: "Payment: the first booking is paid in advance. Thereafter we invoice after the visit, NET30, by bank transfer.",
    is: "Greiðsla: fyrsta bókun er greidd fyrirfram. Eftir það sendum við reikning eftir heimsókn, 30 daga greiðslufrestur, með millifærslu.",
  },
  {
    en: "A booking is not confirmed until Víkingaheimar has sent written confirmation by email.",
    is: "Bókun er ekki staðfest fyrr en Víkingaheimar hafa sent skriflega staðfestingu í tölvupósti.",
  },
  {
    en: "Rates are valid for the period stated and include VAT. They are subject to any official change in tax rates.",
    is: "Verð gilda fyrir tilgreint tímabil og eru með virðisaukaskatti. Þau geta breyst ef opinberar skattabreytingar verða.",
  },
  {
    en: "2026 rates are available on request for bookings arriving before 31.12.2026.",
    is: "Verð fyrir 2026 fást sé þess óskað, fyrir bókanir með komu fyrir 31.12.2026.",
  },
  {
    en: "Bookings and enquiries to info@vikingworld.is with date, arrival time, pax and services required.",
    is: "Bókanir og fyrirspurnir á info@vikingworld.is með dagsetningu, komutíma, fjölda og óskaðri þjónustu.",
  },
];

/** The hero film. Poster is its own first frame, so nothing jumps on load. */
export const heroFilm = {
  src: "/events/venue/dinner-under-hull.mp4",
  poster: "/events/venue/dinner-under-hull-poster.jpeg",
};

/** Side-by-side film strip directly under the hero. */
export const films: { src: string; caption: T }[] = [
  {
    src: "/events/venue/christmas-buffet.mp4",
    caption: { en: "Christmas buffet, served in a rowing boat", is: "Jólahlaðborð, borið fram í árabát" },
  },
  {
    // Was the hero until Dec 2026 — balcony walk-through of the hall.
    src: "/events/venue/venue-1.mp4",
    caption: { en: "The hall from the balcony", is: "Salurinn séður af svölunum" },
  },
];

/**
 * Photos, spread through the page in two bands of one 4-column row each.
 * band 1 sits between Occasions and Spaces, band 2 between Spaces and Prices.
 * A wide tile spans two columns, so each band must total 4 cells
 * (wide + 1 + 1) to fill its row on desktop and pack cleanly on mobile.
 */
export const gallery: { src: string; alt: T; band: 1 | 2; wide?: boolean }[] = [
  {
    src: "/events/venue/hall-wide-night.jpeg",
    alt: { en: "The hall at night seen from the balcony, sail lit in blue above a reception", is: "Salurinn að kvöldi séður af svölunum, seglið lýst bláu yfir móttöku" },
    band: 1,
    wide: true,
  },
  {
    src: "/events/venue/christmas-dinner-balcony.jpeg",
    alt: { en: "A Christmas dinner beneath Íslendingur, guests at the buffet boat and long tables", is: "Jólakvöldverður undir Íslendingi, gestir við hlaðborðsbátinn og langborðin" },
    band: 1,
  },
  {
    src: "/events/venue/reception-balcony.jpeg",
    alt: { en: "Guests mingling around a buffet served in a wooden rowing boat", is: "Gestir við hlaðborð sem borið er fram í árabát" },
    band: 1,
  },
  {
    src: "/events/venue/christmas-hall-wide.jpeg",
    alt: { en: "The full hall during a Christmas party, Christmas tree, buffet and candlelit tables under the ship", is: "Salurinn fullur í jólaboði, jólatré, hlaðborð og kertaljósaborð undir skipinu" },
    band: 2,
    wide: true,
  },
  {
    src: "/events/venue/christmas-table-set.jpeg",
    alt: { en: "Long tables set for a Christmas dinner along the hull, the hall lit red and green", is: "Langborð dekkuð fyrir jólakvöldverð meðfram skipinu, salurinn lýstur rauðu og grænu" },
    band: 2,
  },
  {
    src: "/events/venue/sail-night-reception.jpeg",
    alt: { en: "Íslendingur's sail lit from below during an evening reception", is: "Segl Íslendings lýst neðan frá í kvöldmóttöku" },
    band: 2,
  },
  // Same angle down the long table as christmas-table-set — kept out to avoid repeats.
  // long-table-night.jpeg was the hero poster until the hero switched to dinner-under-hull.
  // {
  //   src: "/events/venue/long-table-night.jpeg",
  //   alt: { en: "Candlelit long table beneath the hull of Íslendingur at night", is: "Langborð í kertaljósi undir kili Íslendings að kvöldi" },
  // },
  // {
  //   src: "/events/venue/hall-long-table-dusk.jpeg",
  //   alt: { en: "The exhibition hall at dusk with tables laid along the ship", is: "Sýningarsalurinn í ljósaskiptunum, borð lögð meðfram skipinu" },
  // },
];

/** Fixed interface copy for the venue page. */
export const ui = {
  heroEyebrow: { en: "Private hire · Vínland & Lögberg", is: "Salarleiga · Vínland og Lögberg" },
  heroLine1: { en: "Dine beneath a ship", is: "Kvöldverður undir skipi" },
  heroLine2: { en: "that ", is: "sem " },
  heroEm: { en: "crossed the Atlantic", is: "sigldi yfir Atlantshafið" },
  heroLead: {
    en: "Dinners, receptions, launches and meetings in the hall built around Íslendingur — the Viking ship replica that sailed from Iceland to North America in 2000.",
    is: "Kvöldverðir, móttökur, kynningar og fundir í salnum sem byggður er utan um Íslending — eftirlíkingu víkingaskips sem sigldi frá Íslandi til Norður-Ameríku árið 2000.",
  },
  planEvent: { en: "Plan your event", is: "Skipuleggja viðburð" },
  seePrices: { en: `See ${RATE_YEAR} prices`, is: `Sjá verð ${RATE_YEAR}` },
  statSeated: { en: "Seated guests", is: "Gestir í sæti" },
  statAirport: { en: "From Keflavík Airport", is: "Frá Keflavíkurflugvelli" },
  statShip: { en: "Ship in the hall", is: "Skip í salnum" },
  statFees: { en: "Hidden fees", is: "Falin gjöld" },
  statFeesValue: { en: "None", is: "Engin" },
  occasionsLabel: { en: "Occasions", is: "Tilefni" },
  occasionsHead: { en: "One hall, ", is: "Einn salur, " },
  occasionsEm: { en: "many gatherings", is: "ótal tilefni" },
  spacesLabel: { en: "The spaces", is: "Rýmin" },
  spacesHead: { en: "Two rooms, ", is: "Tveir salir, " },
  spacesEm: { en: "one saga", is: "ein saga" },
  galleryLabel: { en: "The hall during events", is: "Salurinn á viðburðum" },
  rateLabel: { en: `Rate card ${RATE_YEAR}`, is: `Verðskrá ${RATE_YEAR}` },
  pricesHead: { en: "Clear prices, ", is: "Skýr verð, " },
  pricesEm: { en: "no surprises", is: "engar óvæntar uppákomur" },
  priceIntro: {
    en: "Valid 01.01.2027 – 31.12.2027. All rates net, in ISK, and inclusive of VAT. No commission, no guide fees, no reservation or administrative fees.",
    is: "Gildir 01.01.2027 – 31.12.2027. Öll verð nettó, í ISK og með virðisaukaskatti. Engin þóknun, engin leiðsögu-, bókunar- eða umsýslugjöld.",
  },
  venueHire: { en: "Venue hire", is: "Salarleiga" },
  venueHireNote: {
    en: "Covers the space, tables and seating, sound for music and announcements, and museum admission when the museum is closed to the public.",
    is: "Innifelur rýmið, borð og stóla, hljóðkerfi fyrir tónlist og tilkynningar, og aðgang að safninu þegar það er lokað almenningi.",
  },
  practicalLabel: { en: "Practical", is: "Hagnýtt" },
  termsLabel: { en: `Terms & conditions · ${RATE_YEAR}`, is: `Skilmálar · ${RATE_YEAR}` },
  termsAdmission: { en: "What admission includes", is: "Hvað aðgangur innifelur" },
  termsGeneral: { en: "General conditions", is: "Almennir skilmálar" },
  termsCancel: { en: "Cancellation", is: "Afbókanir" },
  termsPayment: { en: "Payment, booking and validity", is: "Greiðsla, bókun og gildistími" },
  ctaHead: { en: "Bring your guests ", is: "Bjóðið gestunum " },
  ctaEm: { en: "aboard", is: "um borð" },
  ctaCopy: {
    en: "Tell us the date, arrival time, number of guests and what you have in mind. We reply with written confirmation by email.",
    is: "Segið okkur dagsetningu, komutíma, fjölda gesta og hvað þið hafið í huga. Við svörum með skriflegri staðfestingu í tölvupósti.",
  },
  sendEnquiry: { en: "Send an enquiry", is: "Senda fyrirspurn" },
  onRequest: { en: "On request", is: "Eftir samkomulagi" },
} satisfies Record<string, T>;

/** 350000 → "350.000 kr" (Icelandic grouping, matches the rate card). */
export function formatISK(n: number | null, lang: Lang = "en"): string {
  if (n === null) return ui.onRequest[lang];
  return `${n.toLocaleString("de-DE")} kr`;
}
