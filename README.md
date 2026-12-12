<p align="center"><img src="docs/logo.png" alt="Geoloa" width="600"></p>

<p align="center">
  Koncept prémiového webu pro českou firmu, která mapuje, měří a chrání podzemní i povrchové vody.
  <br>
  <a href="https://denysovski.github.io/Geoloa/"><b>Živá ukázka</b></a>
</p>

## O projektu

Geoloa je smyšlená firma z Brna: hydrogeologové, chemici, terénní technici a datoví analytici. Web má během pár vteřin ukázat, kdo za firmou stojí, co umí a jak ji oslovit. Je to portfolio projekt, firma, lidé i kontakty jsou vymyšlené, údaje o stavu vod v Česku jsou citované ze skutečných zdrojů.

Jednostránková aplikace ve Vite a vanilla JavaScriptu, s předrenderovanými stránkami pro rychlé první načtení a SEO. Plynulý scroll přes Lenis, animace přes GSAP a IntersectionObserver.

## Ukázky z desktopu

Úvodní obrazovka. Nápis Geoloa vyjede zpoza kopce, stránka se ukáže až po načtení obou vrstev fotky.

![Úvodní obrazovka](docs/01-hero.jpg)

Mise firmy s přepínačem oblastí a mozaikou fotek s informačními bublinami.

![Mise](docs/02-mise.jpg)

Proč na tom záleží. Tři datové karty se skutečnými čísly, každá vede na článek se zdroji.

![Datové karty](docs/03-data.jpg)

Co v laboratoři měříme. Mozaika ukazatelů s texturami, karta pesticidů po najetí odkryje text Víte, že.

![Rozbory](docs/04-rozbory.jpg)

Služby jako karty, které se při scrollu vrství. Monitoring s citací terénního technika a počítadlem sond.

![Monitoring kvality vod](docs/05-monitoring.jpg)

Data, mapy a modely. Skutečný obrys Česka s řekami a pobočkami, které po najetí ukážou adresu a fotku.

![Mapa poboček](docs/06-mapa.jpg)

Tým v bublinách. Po kliknutí se kolem člověka objeví kontakty a odkaz na jeho profil.

![Tým](docs/07-tym.jpg)

Vybrané projekty ve slideru s rostoucí kartičkou výsledku.

![Projekty](docs/08-projekty.jpg)

Veřejná sbírka Pramen s počítadlem částky, lištou podle skutečného stavu a citací dárkyně.

![Sbírka](docs/09-sbirka.jpg)

Časté dotazy, vždy otevřená jen jedna odpověď.

![Časté dotazy](docs/10-faq.jpg)

Články se otevírají v okně nad stránkou, s autorem, datem a zdroji.

![Článek](docs/11-clanek.jpg)

Dotace a granty na stránce O nás. Otevřený projekt má zelený řádek, popis, výstupy a fotky.

![Dotace](docs/12-dotace.jpg)

Každá služba má vlastní podstránku s postupem, výstupy, dotazy a výzvou ke kontaktu.

![Podstránka služby](docs/13-sluzba.jpg)

Kontakt s fotkou nahoře a nouzovou linkou hned vedle formuláře.

![Kontakt](docs/14-kontakt.jpg)

Formulář se ptá jen na to, co se hodí k vybranému tématu, s plovoucími popisky polí.

![Formulář](docs/15-formular.jpg)

## Mobil

Úvod, datové karty, tým kolem nadpisu a menu přes celou obrazovku.

![Mobilní verze](docs/16-mobil.jpg)

## Co web umí

- Předrenderované stránky Úvod, O nás, Novinky, Kontakt a čtyři podstránky služeb
- Plynulé přechody mezi stránkami bez znovunačtení
- Navigace, která se při scrollu dolů schová a nahoru vrátí, nahoře průhledná přes fotku
- Vrstvení karet služeb při scrollu, počítadla čísel, která se rozběhnou až po zobrazení karty
- Mapa Česka z otevřených dat s řekami a pobočkami
- Formulář s výběrem tématu, nahlášení havárie s nonstop linkou
- Ochrana obsahu proti kopírování textu a přetahování obrázků
- Responzivní od 360 px, testováno na 360, 390, 768, 1024, 1440 a 1920 px
- Přístupnost ověřená přes axe-core bez chyb, respektuje omezení pohybu

## Barvy a písmo

![Paleta](docs/palette.png)

- Paper `#F4F6F3`, Ink `#0E1D1A`, Green `#1E6A4C`, Blue `#18496B`, Deep `#0B2A2B`, Mint `#9FD9B9`
- Písmo Hanken Grotesk v řezech 300, 400 a 500, hostované přímo na webu

## Spuštění

```
npm install
npm run dev
npm run build
```

Build vytvoří složku `dist` s předrenderovanými stránkami, sitemapou, robots.txt a llms.txt. Na GitHub Pages se nasazuje automaticky přes GitHub Actions.

## Zdroje

- Fotografie z Unsplash, autoři jsou uvedení na webu v patičce pod odkazem Autoři fotek
- Obrys Česka z [Natural Earth](https://www.naturalearthdata.com/), řeky z [HydroRIVERS](https://www.hydrosheds.org/products/hydrorivers) (WWF)
- Údaje o stavu vod z veřejných zpráv ČHMÚ a MŽP, zdroje jsou u každého článku

## Postaveno s ProUI

Web vznikl podle mého playbooku [ProUI](https://github.com/denysovski/proui): pravidla pro typografii, barvy, pohyb, přístupnost a výkon.
