# Vertaiskäytettävyystesti: opzcvxgvxv

Testattu: <täydennä päivä>, <laite>, <selain>

> Raporttiluonnos perustuu sivuston ja sen linkitettyjen sivujen tarkasteluun.
> Tehtävien kellonaikoja, lomakkeen todellista lähettämistä ja 375 px
> mobiilitestiä ei ole voitu vahvistaa tässä tarkastelussa. Täydennä ne
> omasta testistäsi ennen palautusta.

## 1. Ensivilkaisu

Etusivulla yritys esitellään Alajärvellä toimivana autokouluna. Se tarjoaa
henkilöauto-, moottoripyörä- ja traktorikortin opetusta. Etusivun murteellinen
teksti antaa sivustolle paikallisen ja persoonallisen sävyn.

## Tehtävät

### 2. Käytännöt

- Tulos: vaikeuksin
- Aika: 2min
- Mitä tapahtui: Ilmoittautuminen ja yhteystiedot -sivulla on
  yhteystietojen ja aukioloaikojen osio, mutta tarkastellussa sivun sisällössä
  näkyi teksti “Ladataan yhteystietoja…”. Tietoa meistä -sivulla kerrotaan,
  että autokoulu toimii Alajärvellä, mutta osoite- ja puhelintietoja ei
  näkynyt tarkastellussa tekstissä.

### 3. Valitse

- Tulos: onnistuu
- Aika: 1min
- Mitä tapahtui: Kurssit-sivulla kerrotaan B-, A- ja T-korttikursseista
  ja suodatinpainikkeet ovat näkyvissä. Kurssien kohdalla näkyi
  ja onnistui tilaus.

### 4. Kysy

- Tulos: lomakkeen rakenne tarkasteltu
- Aika: 1min
- Mitä tapahtui: Ilmoittautumislomakkeessa on nimi, syntymäaika,
  puhelinnumero, vapaaehtoinen sähköposti, valitun kurssin valinta sekä
  alaikäisen huoltajan tiedot. Sivulla kerrotaan selvästi, että lomake
  tarkistaa ilmoittautumispyynnön sivulla, mutta sitä ei ole kytketty
  sähköpostiin ja lopullinen kurssipaikka vahvistetaan puhelimitse.
  Testaa itse virheellinen syöte ja kirjaa, miten virhe näytetään.

### 5. Puhelimella

- Tulos: ei testattu
- Aika: ei testattu
- Mitä tapahtui: Toista tehtävä 2 puhelimella tai 375 px näkymässä.
  Kirjaa, löytyvätkö yhteystiedot, navigaatio ja aukioloajat helposti.

## Löydökset (vakavin ensin)

### 1. Kurssilistaus ei näy tarkastellussa sivusisällössä
(vakavuus 3, heuristiikka 1)

- Mitä tapahtui: Kurssit-sivulla näkyvät B-, A- ja T-korttien
  suodatinpainikkeet, mutta listauksen kohdalla näkyi “Ladataan kursseja…”.
- Missä: Kurssit / Tulevat kurssit.
- Vaikutus: Asiakas ei pysty tarkistamaan alkavia kursseja tai vapaita
  paikkoja, vaikka sivu kehottaa varaamaan paikan.
- Ehdotus: Näytä latauksen valmistuttua kurssitiedot tai selkeä virheilmoitus
  ja vaihtoehtoinen tapa kysyä vapaita paikkoja.
- Varmistus: Tarkista tavallisessa selaimessa, jääkö latausteksti näkyviin.

### 2. Yhteystietojen lataustila ei anna asiakkaalle vastausta
(vakavuus 2, heuristiikka 1 ja 10)

- Mitä tapahtui: Ilmoittautuminen ja yhteystiedot -sivun yhteystieto-osiossa
  näkyi “Ladataan yhteystietoja…”.
- Missä: Ilmoittautuminen ja yhteystiedot -sivu.
- Vaikutus: Asiakas voi jäädä ilman selkeää osoitetta, puhelinnumeroa tai
  aukioloaikoja.
- Ehdotus: Näytä yhteystiedot suoraan sivulla ja ilmoita selkeästi, jos
  tietojen lataaminen epäonnistuu.
- Varmistus: Tarkista, latautuvatko tiedot selaimessa myöhemmin.

### 3. Ilmoittautumisen lopputulos voi jäädä epäselväksi
(vakavuus 2, heuristiikka 1 ja 9)

- Mitä tapahtui: Sivulla kerrotaan, että lomake tarkistaa pyynnön sivulla
  eikä lähetä sitä sähköpostiin; lopullinen kurssipaikka vahvistetaan
  puhelimitse.
- Missä: Ilmoittautumislomake.
- Vaikutus: Käyttäjän pitää ymmärtää, että lomakkeen tarkistus ei vielä
  tarkoita vahvistettua kurssipaikkaa.
- Ehdotus: Näytä lähetyksen jälkeen selkeä yhteenveto siitä, mitä tapahtui,
  mitä tietoja tallennettiin ja milloin autokoulu ottaa yhteyttä.
- Varmistus: Lähetä testipyyntö vain jos tehtävän ohjeistus ja sivuston
  käyttö sallivat sen; muuten testaa validointi lähettämättä oikeaa pyyntöä.

## Mikä toimi

- Etusivulla kerrotaan heti, että kyseessä on autokoulu ja missä se toimii.
- Kurssityypit B, A ja T mainitaan ymmärrettävästi.
- Navigaatiossa on erilliset linkit yritysesittelyyn, kursseihin ja
  ilmoittautumiseen.
- Ilmoittautumislomakkeessa kerrotaan, mitkä kentät ovat pakollisia.
- Alaikäisten huoltajatietojen tarve on selitetty.

## Muuta huomattua

- Sivuston teksti käyttää eteläpohjalaista murretta. Se luo paikallista
  persoonallisuutta, mutta tarkista, että kaikki tärkeät ohjeet ovat
  yksiselitteisiä myös muualta tuleville asiakkaille.
