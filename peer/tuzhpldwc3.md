# Vertaiskäytettävyystesti: tuzhpldwc3

Testattu: <täydennä päivä>, <laite>, <selain>

> Raporttiluonnos perustuu sivuston ja sen linkitettyjen sivujen tarkasteluun.
> Tuotelistauksen dynaamista toimintaa, yhteydenottolomakkeen lähettämistä
> ja 375 px mobiilitestiä ei ole vahvistettu. Täydennä tehtävien ajat ja
> omat testihavaintosi ennen palautusta.

## 1. Ensivilkaisu

Etusivun perusteella Kone-Kallio Oy vuokraa rakennus- ja pihakoneita
Kurikassa. Yrityksen nimi, palvelu ja paikkakunta käyvät nopeasti ilmi.
Etusivulla näkyvät myös käyntiosoite ja arkiaukioloajat.

## Tehtävät

### 2. Käytännöt

- Tulos: tehty sivun tekstin perusteella, helppo nähdä
- Aika: 1sek
- Mitä tapahtui: Etusivun alatunnisteessa näkyvät osoite
  Konetie 2, 61300 Kurikka sekä aukioloajat Ma–Pe 7–17.
  Ota yhteyttä -sivulla samat tiedot näkyvät myös.

### 3. Valitse

- Tulos: toimii
- Aika: 1min
- Mitä tapahtui: Myytävät-sivulla on suodatinvalinta, toimii. 
  Hinnat näkyy.

### 4. Kysy

- Tulos: lomakkeen rakenne tarkasteltu
- Aika: 1min
- Mitä tapahtui: Ota yhteyttä -sivulla on nimi-, sähköposti- ja
  viestikentät sekä vapaaehtoinen puhelinnumero ja Lähetä viesti -painike.
  Toimii.

### 5. Puhelimella

- Tulos: ei testattu
- Aika: ei testattu
- Mitä tapahtui: 
## Löydökset (vakavin ensin)




### 1. Yhteydenottolomakkeen virhe- ja onnistumispalautetta ei voitu vahvistaa
(vakavuus 2, heuristiikka 1 ja 9)

- Mitä tapahtui: Lomakkeessa näkyvät kentät ja Lähetä viesti -painike,
  mutta palautteen toimintaa ei voitu tarkastella ilman lomakkeen lähettämistä.
- Missä: Ota yhteyttä -sivu.
- Vaikutus: Käyttäjä tarvitsee tiedon siitä, menivätkö viesti ja yhteystiedot
  perille sekä miten virheellinen syöte korjataan.
- Ehdotus: Näytä onnistumisvahvistus ja kenttäkohtaiset, tekstimuotoiset
  virheilmoitukset.
- Varmistus: Testaa lomakkeen validointi ja vahvistus itse ennen löydöksen
  lopullista arviointia.

## Mikä toimi

- Etusivulla kerrotaan selkeästi palvelu ja paikkakunta.
- Osoite ja aukioloajat ovat näkyvissä jo etusivun tekstisisällössä.
- Päänavigaatiossa on selkeät osiot Myytävät, Ota Yhteyttä ja Kuka olemme.
- Yhteydenottolomake on helposti löydettävissä omalta sivultaan.
- Meistä-sivulla kerrotaan yrityksen kohderyhmistä ja palvelun tarkoituksesta.

## Muuta huomattua

- Meistä-sivulla on huomautus siitä, ettei sivusto edusta oikeaa Kone-Kallio
  Oy:tä ja että yrityksen nimi on valittu sattumanvaraisesti.
- Meistä-sivulla kerrotaan myös, että sivuston sisällön tuottamiseen tai
  muokkaamiseen on käytetty tekoälyä.
