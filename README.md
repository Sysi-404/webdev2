# Leipomo-kahvila Voisilmä

## Sivuston käynnistäminen

Avaa projektikansio VS Codessa ja käynnistä paikallinen palvelin (esim. Live Server).
Älä avaa HTML-tiedostoa suoraan `file://`-osoitteesta, koska JavaScript-moduulit ja
`fetch` tarvitsevat HTTP-palvelimen.

Pääsivut: `index.html`, `about.html`, `listing.html` ja `contact.html`.

## E4: tuotteet rajapinnasta

Tuotelista haetaan `src/api.js`-moduulissa polusta `/api/v1/items?limit=100`.
Rajapinnan palvelimen osoite määritellään tiedostossa `src/config.js` muuttujassa
`API_BASE_URL`. Se on nyt tyhjä, jolloin pyyntö tehdään saman verkkotunnuksen
palvelimelle. Jos opettajan js-base-4/README antaa erillisen API-palvelimen osoitteen,
lisää se `API_BASE_URL`-muuttujaan.

Listaussivun tilarivi kertoo latauksesta, tyhjästä tuloksesta ja virheistä.
HTTP 429 näyttää kiire-/uudelleenyritysviestin, muut HTTP-virheet kertovat
latauksen epäonnistumisesta. Virhetilassa käyttäjä voi yrittää uudelleen.

### E4-tilojen testaaminen

Kurssin luennon 8 sivujen 38–43 mukaan testaa ainakin hidas vastaus, tyhjä lista,
HTTP 429 ja HTTP 500. Testitilaa voi välittää sivun osoitteessa esimerkiksi
`?simulate=slow`, `?simulate=empty`, `?simulate=429` tai `?simulate=500`.
Sivu välittää tämän parametrin API-pyynnölle. Poista `simulate` ja `mode`
selaimen osoiteriviltä ennen lopullista E4-tagin luomista.

## Tallennus ja saavutettavuus

Listaussivun haku-, suodatus- ja lajitteluasetukset tallennetaan localStorageen.
Yhteydenottolomakkeen keskeneräinen luonnos tallennetaan selaimeen. Lomake näyttää
kenttäkohtaiset virheet, yhdistää ne `aria-describedby`-attribuutilla ja siirtää
fokuksen ensimmäiseen virheelliseen kenttään. Viestiä ei lähetetä palvelimelle.
