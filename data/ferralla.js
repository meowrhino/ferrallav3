/*
  FERRALLA · dades del taller
  ----------------------------------------------------------------
  Aquest és l'únic fitxer que cal tocar per actualitzar la web.

  sessions  · l'agenda. Les que ja han passat surten soles a l'arxiu.
  eines     · la biblioteca d'eines (préstec).
  manuals   · fitxes de reparació pas a pas.

  Per afegir qualsevol cosa: copia un bloc { ... }, enganxa'l a la llista
  i canvia'n els valors. L'ordre no importa: la web ho ordena.

  color: oxid | groc | blau | verd | acer | fosc
  glyph: el text gran de la portada (una mida, un voltatge, una referència…)
  img:   opcional. Ruta a una foto (p. ex. "img/bicis.jpg").
  estat (eines): disponible | prestec | taller   (taller = només es fa servir al local)
*/
window.FERRALLA = {
  taller: {
    nom: "Ferralla",
    correu: "hola@ferralla.cat",
    // 0 = diumenge … 6 = dissabte
    horari: {
      4: ["17:00", "21:00"],
      5: ["17:00", "21:00"],
      6: ["10:00", "14:00"]
    }
  },

  sessions: [
    /* ---- ja fetes (surten a l'arxiu) ---- */
    {
      id: "bicis-llums",
      data: "2026-10-08", hora: "18:30", durada: "2 h",
      titol: "Bicis: llums i dinamo",
      cicle: "Bici", color: "groc", glyph: "6 V",
      nivell: "Inicial", places: 8, preu: "Gratuït",
      text: "Revisem la dinamo de botella i la de buixa, canviem cables pelats i muntem llums que no depenguin de piles. Acabem amb una volta a les fosques pel carrer.",
      eines: ["Pelacables", "Multímetre", "Claus fixes de 8 i 10 mm"],
      porta: "La bici amb els llums que tinguis, encara que no funcionin."
    },
    {
      id: "torradores",
      data: "2026-10-17", hora: "11:00", durada: "3 h",
      titol: "Torradores i bullidors: resistències",
      cicle: "Electricitat", color: "oxid", glyph: "Ω",
      nivell: "Mitjà", places: 6, preu: "12 €",
      text: "Obrim petits electrodomèstics que escalfen, mesurem la resistència amb el multímetre i trobem si el problema és l'element, el termòstat o el cable.",
      eines: ["Multímetre", "Tornavís de seguretat", "Terminals de crimpar"],
      porta: "Una torradora, un bullidor o una planxa que no escalfi."
    },
    {
      id: "texans",
      data: "2026-10-23", hora: "19:00", durada: "2 h",
      titol: "Apedaçar texans",
      cicle: "Tèxtil", color: "blau", glyph: "14 oz",
      nivell: "Inicial", places: 8, preu: "10 €",
      text: "Reforcem entrecuixes gastats i genolls oberts amb pedaços per dins i punt de zig-zag, perquè el texà aguanti uns quants anys més.",
      eines: ["Màquines de cosir", "Agulles de texà 100/16", "Retalls de dril"],
      porta: "Uns texans foradats."
    },
    {
      id: "tamboret",
      data: "2026-11-07", hora: "10:30", durada: "3 h",
      titol: "Restaurar un tamboret",
      cicle: "Fusta", color: "verd", glyph: "Ø 30",
      nivell: "Inicial", places: 8, preu: "15 €",
      text: "Traiem el vernís vell, repassem les unions, polim i acabem amb oli. Cadascú marxa amb el seu tamboret i sabent repetir-ho amb una cadira.",
      eines: ["Rascadors", "Paper de vidre 80 a 240", "Oli de llinosa", "Sergents"],
      porta: "Un tamboret o una cadireta de fusta."
    },
    {
      id: "auriculars",
      data: "2026-11-13", hora: "18:30", durada: "2 h",
      titol: "Auriculars: cables i jacks",
      cicle: "Electrònica", color: "acer", glyph: "3,5 mm",
      nivell: "Mitjà", places: 6, preu: "12 €",
      text: "Trobem on s'ha trencat el fil, tallem, pelem el fil esmaltat i soldem un jack nou. Al final els provem amb música.",
      eines: ["Soldador de 40 W", "Jacks de 3,5 mm", "Tub termoretràctil"],
      porta: "Uns auriculars de cable que només sonin per un costat."
    },
    {
      id: "repair-tardor",
      data: "2026-11-21", hora: "17:00", durada: "3 h",
      titol: "Repair cafè de tardor",
      cicle: "Obert", color: "fosc", glyph: "?!",
      nivell: "Tots", places: 30, preu: "Gratuït",
      text: "Taula llarga i tothom amb alguna cosa espatllada. Vam arreglar 23 objectes de 31: sobretot làmpades, una cafetera i tres bicis.",
      eines: ["Tot el taller obert"],
      porta: "L'objecte espatllat."
    },

    /* ---- properes ---- */
    {
      id: "bicis-punxades",
      data: "2026-12-03", hora: "18:30", durada: "2 h",
      titol: "Bicis: punxades i frens",
      cicle: "Bici", color: "oxid", glyph: "Ø 28",
      nivell: "Inicial", places: 8, preu: "Gratuït",
      text: "Desmuntem una roda, trobem el forat, posem el pegat i tornem a muntar. Després ajustem les pastilles i el cable del fre fins que frenin rectes. Surts sabent fer-ho sol a casa.",
      eines: ["Desmuntables", "Bomba de peu", "Claus Allen de 4 a 6 mm", "Pegats i cola"],
      porta: "La teva bici, i una càmera de recanvi si ja en tens."
    },
    {
      id: "soldar-radios",
      data: "2026-12-05", hora: "11:00", durada: "3 h",
      titol: "Soldadura d'estany per a ràdios velles",
      cicle: "Electrònica", color: "verd", glyph: "60/40",
      nivell: "Mitjà", places: 6, preu: "12 €",
      text: "Obrim ràdios i transistors que ja no sonen, busquem soldadures fredes i condensadors inflats, i els substituïm. Primer practiquem en una placa de proves fins que les soldadures quedin brillants.",
      eines: ["Soldador de 40 W", "Estany 60/40", "Malla dessoldadora", "Multímetre"],
      porta: "Un aparell petit que no funcioni. Si no en tens, en tenim de donats."
    },
    {
      id: "cosir-vores",
      data: "2026-12-10", hora: "19:00", durada: "2 h",
      titol: "Cosir a màquina: vores i cremalleres",
      cicle: "Tèxtil", color: "blau", glyph: "80/12",
      nivell: "Inicial", places: 8, preu: "10 €",
      text: "Enfilem la màquina, triem l'agulla segons el teixit i fem vores de pantaló i canvis de cremallera. La peça que portis és la que repararem.",
      eines: ["Màquines de cosir", "Agulles 80/12 i 90/14", "Fil de polièster", "Descosidor"],
      porta: "Una peça de roba per arreglar i, si pots, la cremallera nova."
    },
    {
      id: "enquadernacio-japonesa",
      data: "2026-12-12", hora: "10:30", durada: "2,5 h",
      titol: "Enquadernació japonesa",
      cicle: "Paper", color: "acer", glyph: "A5",
      nivell: "Inicial", places: 10, preu: "15 €",
      text: "Cosim una llibreta A5 amb quatre punts, sense cola. Aprofitem paper de rebuig d'impremta per a les pàgines i cartolina per a les tapes.",
      eines: ["Punxó", "Agulla d'enquadernar", "Fil de lli encerat", "Plegadora d'os"],
      porta: "Res. El paper el posem nosaltres."
    },
    {
      id: "endolls-fusibles",
      data: "2026-12-17", hora: "18:30", durada: "2 h",
      titol: "Endolls, allargs i fusibles",
      cicle: "Electricitat", color: "groc", glyph: "230 V",
      nivell: "Inicial", places: 8, preu: "Gratuït",
      text: "Canviem clavilles trencades, revisem allargs que s'escalfen i entenem què fa un fusible. Treballem sempre sense tensió i amb el provador a mà.",
      eines: ["Tornavís aïllats", "Provador de tensió", "Pelacables", "Clavilles noves"],
      porta: "Un allarg o un aparell amb la clavilla malmesa."
    },
    {
      id: "esmolar",
      data: "2026-12-19", hora: "11:00", durada: "2 h",
      titol: "Esmolar ganivets i tisores",
      cicle: "Metall", color: "fosc", glyph: "1000",
      nivell: "Mitjà", places: 6, preu: "12 €",
      text: "Trobem l'angle del tall, fem el primer pas amb la pedra de gra 1000 i polim amb la de 6000. Al final tallem un full de diari a l'aire per comprovar-ho.",
      eines: ["Pedres d'aigua 1000/6000", "Guia d'angle", "Drap i aigua"],
      porta: "Dos o tres ganivets de casa i unes tisores."
    },
    {
      id: "repair-nadal",
      data: "2026-12-20", hora: "17:00", durada: "3 h",
      titol: "Repair cafè de Nadal",
      cicle: "Obert", color: "oxid", glyph: "?!",
      nivell: "Tots", places: 30, preu: "Gratuït",
      text: "Taula llarga, cafè i tothom amb alguna cosa espatllada. Les persones voluntàries del taller t'ajuden a diagnosticar-la i, si es pot, a arreglar-la allà mateix.",
      eines: ["Tot el taller obert"],
      porta: "L'objecte espatllat i, si en tens, el manual o el carregador."
    },
    {
      id: "cadires-coixes",
      data: "2027-01-08", hora: "18:30", durada: "2,5 h",
      titol: "Fusta: encolar cadires coixes",
      cicle: "Fusta", color: "verd", glyph: "PVA",
      nivell: "Inicial", places: 8, preu: "12 €",
      text: "Desmuntem les unions fluixes, traiem la cola vella, tornem a encolar i deixem la cadira premsada amb sergents. Te l'emportes el dijous següent, ja seca.",
      eines: ["Sergents", "Cola blanca", "Maceta de goma", "Rascador"],
      porta: "Una cadira que balli."
    },
    {
      id: "pantalles-mobil",
      data: "2027-01-14", hora: "19:00", durada: "3 h",
      titol: "Pantalles i bateries de mòbil",
      cicle: "Electrònica", color: "blau", glyph: "3,7 V",
      nivell: "Avançat", places: 6, preu: "18 €",
      text: "Escalfem l'adhesiu, obrim el telèfon sense trencar el vidre i canviem la bateria inflada o la pantalla. Abans de començar mirem si el recanvi val la pena.",
      eines: ["Pistola d'aire calent", "Ventosa i púes", "Tornavís de precisió", "Pinces antiestàtiques"],
      porta: "El mòbil, i el recanvi si ja l'has comprat."
    },
    {
      id: "sabates-soles",
      data: "2027-01-16", hora: "11:00", durada: "2,5 h",
      titol: "Sabates: soles i talons",
      cicle: "Cuir", color: "groc", glyph: "N.º 39",
      nivell: "Mitjà", places: 6, preu: "15 €",
      text: "Tornem a enganxar soles que s'obren, canviem tapes de taló i tractem el cuir sec. Veurem quan una sabata té arreglo i quan no.",
      eines: ["Cola de contacte", "Lima i paper de vidre", "Martell de sabater", "Forma de peu"],
      porta: "Un parell de sabates per arreglar."
    },
    {
      id: "bicis-canvis",
      data: "2027-01-23", hora: "10:30", durada: "2,5 h",
      titol: "Bicis: canvis i cadena",
      cicle: "Bici", color: "oxid", glyph: "11 v",
      nivell: "Mitjà", places: 8, preu: "Gratuït",
      text: "Netegem la transmissió, mesurem el desgast de la cadena i ajustem el canvi de darrere fins que totes les marxes entrin a la primera.",
      eines: ["Tronxacadenes", "Mesurador de cadena", "Desengreixant", "Claus fixes"],
      porta: "La teva bici amb canvis."
    },
    {
      id: "llums-cable",
      data: "2027-01-29", hora: "19:00", durada: "2 h",
      titol: "Canviar el cable d'un llum de peu",
      cicle: "Electricitat", color: "acer", glyph: "2×0,75",
      nivell: "Inicial", places: 8, preu: "10 €",
      text: "Passem cable nou de 2×0,75 per dins del peu, muntem portalàmpades i interruptor i provem el llum abans d'endollar-lo.",
      eines: ["Pelacables", "Tornavís aïllats", "Provador de continuïtat"],
      porta: "El llum, sense la bombeta."
    }
  ],

  eines: [
    { id: "trepant", nom: "Trepant percutor 18 V", cat: "Fusta", dies: 7, fianca: "20 €", estat: "disponible" },
    { id: "serra-calar", nom: "Serra de calar", cat: "Fusta", dies: 7, fianca: "15 €", estat: "disponible" },
    { id: "escala", nom: "Escala de tisora, 5 graons", cat: "Casa", dies: 3, fianca: "15 €", estat: "prestec", fins: "2026-12-02" },
    { id: "polidora", nom: "Polidora orbital", cat: "Fusta", dies: 7, fianca: "15 €", estat: "prestec", fins: "2026-12-05" },
    { id: "sergents", nom: "Sergents de 60 cm (joc de 4)", cat: "Fusta", dies: 14, fianca: "10 €", estat: "disponible" },
    { id: "soldador", nom: "Soldador d'estany 40 W", cat: "Electrònica", dies: 7, fianca: "10 €", estat: "disponible" },
    { id: "multimetre", nom: "Multímetre digital", cat: "Electrònica", dies: 7, fianca: "10 €", estat: "disponible" },
    { id: "cola-calenta", nom: "Pistola de cola calenta", cat: "Casa", dies: 7, fianca: "5 €", estat: "disponible" },
    { id: "bomba", nom: "Bomba de peu amb manòmetre", cat: "Bici", dies: 3, fianca: "10 €", estat: "disponible" },
    { id: "allen", nom: "Joc de claus Allen i Torx", cat: "Bici", dies: 7, fianca: "5 €", estat: "prestec", fins: "2026-11-30" },
    { id: "cosir", nom: "Màquina de cosir mecànica", cat: "Tèxtil", dies: 0, fianca: "", estat: "taller" },
    { id: "pedres", nom: "Pedres d'esmolar 1000/6000", cat: "Metall", dies: 0, fianca: "", estat: "taller" }
  ],

  manuals: [
    {
      id: "camera-bici",
      titol: "Canviar la càmera d'una bici",
      cicle: "Bici", temps: "20 min", dificultat: "Fàcil",
      eines: ["Dos desmuntables", "Bomba", "Càmera nova de la mida de la roda"],
      passos: [
        "Desinfla del tot la càmera i treu la roda de la bici.",
        "Fica un desmuntable entre la coberta i la llanda, palanqueja i enganxa'l a un radi. Amb el segon, recorre la vora fins que un costat de la coberta surti sencer.",
        "Treu la càmera vella començant per la banda oposada a la vàlvula.",
        "Passa els dits per dins de la coberta, a poc a poc: si hi ha un vidre o una punxa, la càmera nova també es punxarà.",
        "Infla la càmera nova només una mica perquè agafi forma, posa-la dins la coberta i passa la vàlvula pel forat de la llanda.",
        "Torna a encaixar la coberta amb les mans, acabant per la vàlvula. Evita el desmuntable aquí: pot pinçar la càmera.",
        "Infla fins a la pressió que hi ha escrita al flanc de la coberta i munta la roda."
      ],
      nota: "Si la coberta té la trama a la vista o talls, canvia-la també: no aguantarà."
    },
    {
      id: "no-sencen",
      titol: "Un aparell que no s'encén",
      cicle: "Electrònica", temps: "15 min", dificultat: "Fàcil",
      eines: ["Un altre aparell que funcioni", "Multímetre", "Tornavís"],
      passos: [
        "Prova l'endoll amb un altre aparell que saps que funciona.",
        "Si té carregador, prova'n un altre del mateix voltatge i polaritat.",
        "Desendolla'l. Mira si la clavilla té fusible i comprova'l amb el multímetre en mode continuïtat.",
        "Revisa el cable de punta a punta: plecs marcats, zones aplanades o la funda trencada a prop de la clavilla.",
        "Si tot això està bé, el problema és a dins. Porta'l al banc obert i l'obrim junts."
      ],
      nota: "No obris mai un aparell endollat ni una font d'alimentació gran: els condensadors poden guardar càrrega."
    },
    {
      id: "boto",
      titol: "Cosir un botó que aguanti",
      cicle: "Tèxtil", temps: "10 min", dificultat: "Fàcil",
      eines: ["Agulla", "Fil de polièster", "Un escuradents"],
      passos: [
        "Enfila l'agulla amb el fil doble i fes un nus al final.",
        "Entra des del revés de la roba, just on anava el botó.",
        "Posa un escuradents damunt el botó i cus per sobre: deixarà el fil una mica fluix.",
        "Fes sis o set passades per cada parell de forats.",
        "Treu l'escuradents, aixeca el botó i enrotlla el fil tres o quatre voltes per sota per fer la tija.",
        "Passa al revés i acaba amb tres punts petits un damunt de l'altre."
      ],
      nota: "La tija és el que fa que el botó tanqui sense estirar la roba."
    },
    {
      id: "pota-fluixa",
      titol: "Encolar una pota fluixa",
      cicle: "Fusta", temps: "30 min + 24 h d'assecat", dificultat: "Mitjana",
      eines: ["Maceta de goma", "Cola blanca de fuster", "Sergent o corda", "Drap humit"],
      passos: [
        "Desmunta la unió amb cops secs de maceta. Si no surt, no la forcis: només la injectarem.",
        "Rasca la cola vella de l'espiga i del forat fins a veure fusta neta.",
        "Posa cola a les dues superfícies, sense passar-te.",
        "Torna a encaixar i prem amb el sergent o amb una corda tensada amb un bastó.",
        "Neteja la cola que sobresurt amb el drap humit abans que s'assequi.",
        "Deixa-ho premsat 24 hores abans de seure-hi."
      ],
      nota: "Cola nova sobre cola vella no enganxa. El pas de rascar és el que importa."
    },
    {
      id: "esmolar",
      titol: "Esmolar un ganivet amb pedra",
      cicle: "Metall", temps: "20 min", dificultat: "Mitjana",
      eines: ["Pedra d'aigua 1000/6000", "Drap", "Retolador"],
      passos: [
        "Deixa la pedra en remull deu minuts, fins que deixi de fer bombolles.",
        "Pinta el tall amb retolador: així veuràs on treu metall la pedra.",
        "Recolza la fulla a uns 15 graus i fes passades llargues per la cara de 1000, del taló a la punta.",
        "Quan notis una rebava al llarg de l'altra cara, gira el ganivet i repeteix.",
        "Passa a la cara de 6000 amb menys pressió, alternant costats, fins que la rebava desaparegui.",
        "Neteja la fulla i prova-la amb un full de paper."
      ],
      nota: "Manté sempre el mateix angle: és més important que la força."
    },
    {
      id: "clavilla",
      titol: "Canviar una clavilla",
      cicle: "Electricitat", temps: "15 min", dificultat: "Fàcil",
      eines: ["Clavilla nova", "Pelacables", "Tornavís pla petit"],
      passos: [
        "Desendolla l'aparell. Sempre.",
        "Talla el cable just per sota de la clavilla vella.",
        "Pela la funda exterior uns 3 cm sense tallar els fils de dins.",
        "Pela cada fil uns 7 mm i retorça les puntes perquè no quedin pèls solts.",
        "Connecta el marró i el blau als dos borns dels passadors, i el groc-verd al born de terra.",
        "Estreny la brida perquè subjecti la funda exterior, no els fils, i tanca la clavilla."
      ],
      nota: "Si el cable s'escalfa o la funda està cremada, canvia el cable sencer, no només la clavilla."
    }
  ]
};
