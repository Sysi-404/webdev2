# Vertaiskäytettävyystesti: b9fmwpf7y0

Testattu: 14.12.2026, verkkosivun sisältö tarkasteltu selaimen kautta
 selainympäristön ja mobiililaitteen tarkistus: ei vahvistettu

> Tämä raportti perustuu sivuston sivujen tarkasteluun osoitteessa
> https://vectorsigma.org/briefer/peer/wop/b9fmwpf7y0/.
> Lomakkeen lähettämistä, dynaamisen eläinlistauksen valmistumista,
> todellista latausaikaa tai 375 px mobiilinäkymää ei voitu vahvistaa.
> Täydennä tehtävien ajat ja omat käyttäjätestihavaintosi ennen palautusta.

## 1. Ensivilkaisu

Etusivun perusteella Tassula ry on Seinäjoen lähellä toimiva vapaaehtoisvoimin
toimiva eläinsuoja, joka auttaa kodittomia eläimiä löytämään turvallisen kodin.
Tämä käy ilmi otsikosta, lyhyestä esittelytekstistä ja linkistä kotia etsiviin
eläimiin.

## Tehtävät

### 2. Käytännöt

- Tulos: onnistuu
- Aika: 15 sek
- Mitä tapahtui: Yhteystiedot-sivulta löytyi yhteydenottolomake ja
  Aukioloajat-otsikko. Aukioloaikojen kohdalla näkyi tarkasteluhetkellä
  teksti “Ladataan…”. Sivun tekstisisällössä ei näkynyt osoitetta tai
  puhelinnumeroa.

### 3. Valitse

- Tulos: vaikeuksin
- Aika: 2min
- Mitä tapahtui: Eläimet-sivulla on eläimen nimen hakukenttä sekä
  “Yritä uudelleen” ja “Näytä lisää” -painikkeet. Sivun tarkastellussa
  sisällössä eläinlistauksen kohdalla näkyi “Ladataan…”, eikä yksittäisiä
  eläimiä, hintoja tai saatavuustietoja näkynyt. Eläinsuojan sivulla
  adoptioprosessi kuvataan nelivaiheisena, mutta varsinaista eläinvalintaa
  ei voitu vahvistaa.

### 4. Kysy

- Tulos: osittain tarkasteltu; lähetystä ei tehty
- Aika: helppo, 40sek
- Mitä tapahtui: Yhteystiedot-sivulla on Nimi- ja Sähköposti-kentät,
  Viesti-kenttä sekä Lähetä-painike. Lomaketta ei lähetetty, joten
  virhetilanteen toimintaa tai onnistumisvahvistusta ei voitu testata.
  Tee tämä vaihe itse ennen lopullista palautusta ja kirjaa myös
  tarkoituksella aiheutettu virhe.

### 5. Puhelimella

- Tulos: ei testattu / en tehnyt
- Aika: ei mitattu
- Mitä tapahtui: Mobiilinäkymää (375 px) ei voitu vahvistaa tässä
  tarkastelussa. Avaa sivusto puhelimella tai selaimen 375 px
  laitetilassa ja toista tehtävä 2.

## Löydökset (vakavin ensin)

### 1. Eläinlistauksen sisältö ei tullut näkyviin tarkastellussa näkymässä
(vakavuus 3, heuristiikka 1)

- Mitä tapahtui: Eläimet-sivulla näkyi “Ladataan…” sekä “Yritä uudelleen”
  ja “Näytä lisää” -painikkeet, mutta eläimiä ei näkynyt tarkastellussa
  sivun sisällössä.
- Missä: Eläimet-sivu.
- Vaikutus: Sivuston tärkein käyttötarkoitus, kotia etsivien eläinten
  selaaminen, voi estyä, jos lataustila jää näkyviin.
- Ehdotus: Näytä latauksen valmistuttua eläimet tai selkeä virheilmoitus,
  jossa kerrotaan mitä käyttäjä voi tehdä. Varmista myös, että
  “Yritä uudelleen” antaa palautteen.
- Huomio: Dynaamisen listauksen latautumista tavallisessa selaimessa ei
  ole vahvistettu; tarkista tämä ennen lopullista raporttia.

### 2. Aukioloaikojen tila jäi epäselväksi
(vakavuus 2, heuristiikka 1 ja 10)

- Mitä tapahtui: Yhteystiedot-sivun Aukioloajat-kohdassa näkyi
  “Ladataan…”, eikä aukioloaikoja näkynyt tarkastellussa sisällössä.
- Missä: Yhteystiedot-sivu.
- Vaikutus: Vierailua suunnitteleva asiakas ei saa varmistettua, milloin
  eläinsuojaan voi ottaa yhteyttä tai tulla käymään.
- Ehdotus: Näytä aukioloajat selkeästi ja anna latauksen epäonnistuessa
  vaihtoehtoinen yhteystieto tai virheilmoitus.
- Huomio: Varmista selaimessa, jääkö latausteksti näkyviin vai korvautuuko
  se tiedoilla.

### 3. Yhteystietojen löydettävyys voi olla puutteellinen
(vakavuus 2, heuristiikka 10)

- Mitä tapahtui: Yhteystiedot-sivun tarkastellussa tekstisisällössä oli
  yhteydenottolomake, mutta osoitetta, puhelinnumeroa tai sähköpostiosoitetta
  ei näkynyt.
- Missä: Yhteystiedot-sivu.
- Vaikutus: Asiakas, joka haluaa tulla paikan päälle tai ottaa yhteyttä
  lomakkeen ulkopuolella, ei välttämättä löydä tarvitsemiaan tietoja.
- Ehdotus: Lisää selkeästi näkyviin käyntiosoite ja vähintään yksi
  vaihtoehtoinen yhteydenottotapa, jos ne ovat yrityksen käytettävissä.
- Huomio: Tarkista koko sivu ja mahdollinen alatunniste selaimessa ennen
  löydöksen vahvistamista.

## Mikä toimi

- Etusivun otsikko ja esittely kertovat selkeästi, että kyseessä on
  kodittomia eläimiä auttava eläinsuoja.
- Päänavigaatiossa on nimetyt linkit Etusivu, Meistä, Eläimet ja Yhteystiedot.
- Etusivulta on suora linkki kotia etsiviin eläimiin.
- Adoptio-sivulla adoptioprosessi on kuvattu neljänä vaiheena.

## Muuta huomattua

- Adoptio-sivulla kerrotaan prosessin vaiheet: tutustu eläimiin, ota yhteyttä,
  sovi tapaaminen ja viimeistele adoptioprosessi.
- Täydennä tähän omat havaintosi todellisesta selaintestistä, erityisesti
  lomakkeen virhepalautteesta ja mobiilinavigoinnista.
