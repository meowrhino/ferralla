/*
  FERRALLA · dades del taller
  ----------------------------------------------------------------
  Aquest és l'únic fitxer que cal tocar per actualitzar la web.
  Per afegir una sessió: copia un bloc { ... }, enganxa'l a la llista
  i canvia'n els valors. L'ordre no importa: la web les ordena per data.

  color: oxid | groc | blau | verd | acer | fosc
  glyph: el text gran que surt a la portada (una mida, un voltatge, una referència…)
  img:   opcional. Ruta a una foto (p. ex. "img/bicis.jpg"). Si no n'hi ha, es dibuixa una portada.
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
  ]
};
