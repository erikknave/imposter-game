# ImposterPlay inför AdSense-granskning

[Lokal förhandsvisning via Cloudflare Wrangler](http://127.0.0.1:8788/) · [How to Play](http://127.0.0.1:8788/how-to-play/) · [Word Lists](http://127.0.0.1:8788/word-lists/) · [Privacy Policy](http://127.0.0.1:8788/privacy/)

## Baslinje före integrationen

Den lokala klonen av `erikknave/imposter-game` verifierades mot `origin/master` vid `335cd23b2408275055cc876403ac5931ea4e9546`. Det rena originalet byggdes först med `npm ci` och `npm run build`. Arbetsgrenen är `adsense/source-integration`.

- Den publicerade webbplatsens JS och CSS hade andra filnamn och SHA-256-värden än det lokala originalbygget. Publika startsidans copy, manifest och strukturerade data skiljde sig också. Det hårdkodade betyget 4,8 från 1 250 omdömen fanns i den publicerade spelfilen men saknades i originalkällan.
- Samtliga 984 ord- och ledtrådspar matchade i samma ordning mellan de jämförda spelpaketen. Originalets åtta språk, inställningar, ledtrådslägen, rollflöde och GA4-ID återfanns i det publicerade materialet. Integritetspolicyn, `ads.txt`, typsnitten, faviconen, Apple-ikonen och delningsbilden matchade byte för byte. Jämförelsen bekräftar en gemensam grund, med skillnader i det faktiskt publicerade bygget.
- Den lokala `master` är kvar på baslinjen. [Verifierad säkerhetskopia av originalets master](../imposter-game-master-335cd23.bundle)

## Överförda förbättringar

- De sju nya sidorna kommer från den tidigare arbetsgrenen. Reglerna förklarar privat rollvisning och omröstning. Strategiguiden beskriver ledtrådar från båda rollerna. Spellägena skiljer inställningar i appen från husregler. Ordlistorna ger 12 spelbara exempel för en värd. FAQ tar upp bland annat avbrutna rundor, upprepade ord och spel med en telefon. About och Contact beskriver studion och supportläget.
- Statisk HTML genereras genom Vite för alla guider och alla åtta spelspråk. Startsidorna har lokaliserade snabbregler för läsare utan JavaScript. Guidelänkar visas efter startspelet, och undersidorna har navigation och sidfot. Originalets spelvyer, ordlistor och tillståndsövergångar används. Språkvägarna använder katalogernas kanoniska adresser.
- Alla 17 indexerbara adresser får egen titel, beskrivning, canonical och delningsmetadata. Spelsidorna får ömsesidiga hreflang-länkar. Sitemap genereras från samma lista som sidbygget. Den dolda SEO-texten är borttagen, och betyget från det äldre publicerade paketet följde inte med.
- `wrangler.toml`, Pages-projektnamnet, byggkatalogen `dist` och det befintliga deploy-kommandot är kvar. I `public/_redirects` ersattes SPA-omskrivningarna med riktade omdirigeringar för äldre adresser. De nya sidorna kan därmed nås som egna HTML-filer och okända adresser kan ge 404. [Cloudflare Pages om statisk routning](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- Produktionsbygget behåller den ursprungliga AdSense-taggen och publisher-ID:t, annonskomponenten med dess befintliga platshållare för annonsenhet, `ads.txt`, GA4-ID:t och spårningen av spelhändelser. Det separata granskningsbygget i `dist-review` stänger av Google-taggarna för lokal testning.

## Samtycke och uppgifter som behöver bekräftas

Integritetspolicyn beskriver lokal lagring, Analytics-händelser och hur AdSense kan behandla uppgifter. Villkoren är ett utkast. En fungerande support- och integritetsadress behöver bekräftas av ägaren. Sedan kan support- och policytexterna godkännas för produktion.

Den ursprungliga produktionskoden laddar AdSense på spelsidorna och startar GA4 när React-appen öppnas. Den belastar inte det lokala granskningsbygget. Kontoåtkomst behövs för att bekräfta att AdSense Privacy & messaging har rätt publicerade meddelande och att godkännande, avslag och återkallelse fungerar i rätt regioner. GA4:s faktiska samtyckessignaler behöver också verifieras innan godkännande för publicering. [Googles CMP-krav](https://support.google.com/adsense/answer/13554116?hl=en) · [Googles krav på integritetsinformation](https://support.google.com/publisherpolicies/answer/10437794) · [AdSense om återkallat samtycke](https://support.google.com/adsense/answer/10959060?hl=en)

Guiderna och länkarna svarar på Googles krav på eget, relevant innehåll och tydlig navigation. Den lokala sitemapen är verifierad. Kontroll av produktionens genomsökning och indexering i Search Console sker efter ett godkänt publiceringsbeslut. [AdSense om webbplatsens innehåll](https://support.google.com/adsense/answer/7299563?hl=en-gb) · [Google om läsbar HTML och JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## Tester

- Det rena originalbygget samt arbetsgrenens produktions- och granskningsbyggen byggdes. TypeScript kontrollerades med `tsc --noEmit`.
- Via Cloudflare Wrangler kontrollerades alla 17 sidor i Chromium utan JavaScript på 1 440, 390 och 320 pixlars bredd. Sidornas läsbara innehåll och canonical verifierades. Äldre engelska, kinesiska och integritetsadresser dirigerades till rätt sida. Okända sidor och resurser gav 404. Totalt kontrollerades 24 interna länkar och tillgångar.
- I Chromium spelades rundor vid 3, 4 och 12 spelare på datorbredd och emulerad mobilbredd. Kontrollerna omfattade ledtrådar på och av, flera valda kategorier, exakt en Imposter, samma hemliga ord för övriga, privat rollvisning, diskussion, resultat, ny runda med simulerad frånkoppling, återgång till startsidan samt växling till svenska och omladdning.
- I granskningsbygget registrerades inga externa anrop eller JavaScript-undantag. Produktionsbyggets försök att ladda AdSense och Google-taggen fångades lokalt i webbläsaren. GA4-konfiguration, sidvisning och spelstart verifierades i det lokala datalagret, utan att skicka anropen vidare.

## Starta förhandsvisningen på nytt

```sh
npm run build:review
WRANGLER_SEND_METRICS=false npx --yes wrangler@4.177.0 pages dev dist-review --ip 127.0.0.1 --port 8788
```

Ingen push, merge, publicering eller ny AdSense-granskning har gjorts.
