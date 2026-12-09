# Leipomo-kahvila Voisilmä

## Sivuston käynnistäminen

Avaa projektikansio VS Codessa ja käynnistä paikallinen palvelin (esim. Live Server).
Älä avaa HTML-tiedostoa suoraan `file://`-osoitteesta, koska JavaScript-moduulit ja
`fetch` tarvitsevat HTTP-palvelimen.

Pääsivut: `index.html`, `about.html`, `listing.html` ja `contact.html`.

## E4: tuotteet rajapinnasta

Tuotelista haetaan `src/api.js`-moduulissa osoitteesta
`https://vectorsigma.org/briefer/api/v1/items`. `src/config.js` määrittää
`CUSTOMER = 7`, ja pyyntö sisältää parametrit `customer=7` ja `limit=100`.
Sama asiakasnumeroa käyttävä asetustiedosto on käytössä myös etusivun uutisrajapinnassa.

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


## E5: hakukonenäkyvyys ja julkaisu

- Sivujen otsikot, kuvaukset, Open Graph -tiedot ja canonical-osoitteet on määritelty suomenkielisille sivuille.
- Brändätyt favicon-tiedostot: `favicon.svg`, `favicon.ico` ja `apple-touch-icon.png`.
- `robots.txt`, `sitemap.xml`, `404.html` ja `llms.txt` kuuluvat Leipomo-kahvila Voisilmän sivustolle.
- GitHub Actions julkaisee sivuston `main`-haaran päivityksistä GitHub Pagesiin.

Sivuston julkaisuosoite: `https://sysi-404.github.io/webdev2/`.

GitHubissa valitse **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Lomakkeet

`contact.html` + `contact.js` sisältävät yhteydenottolomakkeen validoinnin, kenttäkohtaiset virheet ja keskeneräisen luonnoksen tallennuksen. `tilaus.html` sisältää alkuperäisen kakun tilauspyyntölomakkeen ja päivämäärätarkistukset. Lomakkeet ovat esikatselu-/tilauspyyntölomakkeita eivätkä lähetä tietoja palvelimelle.

## Tuoterajapinta

Asiakasnumero on `7` tiedostossa `src/config.js`. Tuotehaku käyttää osoitetta `https://vectorsigma.org/briefer/api/v1/items` sekä parametreja `customer=7` ja `limit=100`.
