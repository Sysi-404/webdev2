# AI-loki

## 6.12.2026
- Käytin ChatGPT:tä sivuston HTML-, CSS- ja JavaScript-rakenteen tarkistamiseen ja E1–E3-palautteen korjaamiseen.
- Korjaukset: poistin about.html-tiedostosta ylimääräisen toistetun HTML-dokumentin, yhtenäistin neljän sivun navigaation, lisäsin listing.html-sivun, CSS-muuttujat ja tumman tilan.
- Lisäsin tuotteiden haun, tuoteryhmäsuodatuksen, lajittelun, tilarivin, näppäimistöllä käytettävän popoverin sekä localStorage-tallennuksen.
- Lisäsin yhteydenottolomakkeen kenttien labelit, virheviestit, aria-describedby-yhteydet, virhetilanteessa fokuksen ensimmäiseen virheelliseen kenttään ja onnistumisen live-tilaviestinä.
- Tarkistin ja muokkasin koodia itse ennen palautusta.

## 9.12.2026
- Korjasin E1–E3-tarkistimen ilmoittamat rakenne-, navigaatio-, design token-, tumma tila-, lomake-, popover- ja localStorage-kohdat.
- Siirsin listaussivun JavaScriptin ES-moduuleihin (`src/api.js`, `src/format.js`, `src/render.js`, `src/main.js` ja `src/config.js`).
- E4: listaussivu hakee tuotteet API-rajapinnasta, näyttää lataus-, tyhjä- ja virhetilan sekä käsittelee HTTP 429 -tilanteen erikseen. Lisäsin uudelleenyrityksen.
- E4:n API-polku on `/api/v1/items?limit=100`. Erillisen API-palvelimen osoitetta ei ollut mukana toimitetussa luento-PDF:ssä; jos kurssin js-base-4/README ilmoittaa palvelimen, se pitää asettaa `src/config.js`-tiedostoon.
- Lisäsin ohjeet neljän testitilan kokeilemiseen README-tiedostoon. Simulointiparametrit tulee poistaa ennen lopullista E4-tagiä.


## 9.12.2026 – Live-tehtävä
- Lisäsin etusivulle Ajankohtaista-osion, joka hakee kolme uusinta uutista kurssin uutis-API:sta.
- Uutisten otsikko ja teksti asetetaan textContent-ominaisuudella; päivämäärä muotoillaan muotoon p.k.vvvv.
- Lisäsin uutiskohtaisen luetuksi merkinnän, data-id/data-read-attribuutit ja localStorage-tallennuksen.
- API-virhe näytetään vain uutisalueella, jotta muu etusivu toimii normaalisti.
- Testisimulaatiot `?simulate=new` ja `?simulate=500` välitetään uutis-API:lle.
- Asiakasnumerona käytetään projektin nykyistä CUSTOMER-asetusta src/config.js-tiedostosta (0); tämä on kurssin Kahvila Kaarna -esimerkkitunnus ja tulee vaihtaa, jos Voisilmälle on annettu eri tunnus.

- Päivitin uutis- ja tuote-API:n asiakasnumeroksi 9 käyttäjän antaman tiedon perusteella.
