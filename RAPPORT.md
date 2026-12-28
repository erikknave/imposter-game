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

## Kontakt, policyer och samtycke

Ägaren har bekräftat support@imposterplay.com och godkänt Privacy Policy och Terms of Service. Contact och båda policyerna länkar direkt med `mailto:`. Guiderna har kvar engelska som enda språk. Det befintliga spelets åtta språk finns kvar.

GA4 är av som standard. På Privacy Policy kan spelaren tillåta analys eller stänga av den igen. Valet sparas i webbläsaren. Vid återkallelse stängs GA4 av även i andra öppna spelvyer från samma webbplats. Granskningsbygget visar kontrollerna med Google-taggarna avstängda.

AdSense-koden och den ursprungliga annonskomponenten finns kvar. Annonsladdning förutsätter att `VITE_ADSENSE_CMP_READY=true` anges i produktionsbygget. Flaggan aktiverar taggen och utgör varken en CMP eller ett samtyckessvar. Standardbygget lämnar AdSense av tills kontoinställningarna har verifierats. `ads.txt` är oförändrad.

### Manuellt i AdSense efter ägarens slutliga godkännande

1. Öppna **Privacy & messaging → European regulations**. Kontrollera att meddelandet gäller `imposterplay.com` och täcker EES, Storbritannien och Schweiz. Koppla det till den nya `https://imposterplay.com/privacy/` och kontrollera att första vyn har knappar för samtycke, avslag och hantering av val. Använd Googles certifierade CMP eller en annan Google-certifierad CMP med IAB TCF. [Google om CMP-kravet](https://support.google.com/adsense/answer/13554116?hl=en) · [Skapa Googles europeiska integritetsmeddelande](https://support.google.com/adsense/answer/10960768)
2. Kontrollera platsens annonsinställningar och vilka automatiska annonsplaceringar som används. Håll rollvisning, diskussion och resultat fria från Auto Ads. Spelvyerna delar adress inom varje språk. URL-baserade sidundantag kan därför behöva omfatta hela speladressen, medan redaktionella annonsplaceringar kan bedömas separat. [Googles policy för annonsplatser](https://support.google.com/publisherpolicies/answer/11112688?hl=en-GB)
3. När meddelandet är konfigurerat och ägaren har godkänt publicering, fastställ hur taggen ska aktiveras för den kontobundna verifieringen och ange `VITE_ADSENSE_CMP_READY=true` i byggmiljön. Behåll GA4:s separata analysval om ingen avsiktlig integration med Googles Consent Mode sätts upp. Testa Googles faktiskt publicerade meddelande i en ren webbläsare med `?fc=alwaysshow&fctype=gdpr`. Kontrollera avslag, godkännande, anpassning och att annonsval går att öppna och återkalla igen. Testparametern kontrollerar att meddelandet visas. Ett separat besök från en berörd region behövs för att kontrollera normal regional visning. [Googles testparametrar](https://support.google.com/adsense/answer/10924669) · [Googles återkallandelänk](https://support.google.com/adsense/answer/10959060?hl=en)
4. Kontrollera den publicerade sitemapen, kanoniska adresser och indexerbarhet i Search Console. Begär därefter ny AdSense-granskning först efter ägarens godkännande. [AdSense om webbplatsens innehåll](https://support.google.com/adsense/answer/7299563?hl=en-gb)

**Bedömning:** Innehållet och den lokala tekniska leveransen är redo för ägarens godkännande. Webbplatsen är ännu inte redo att skickas till ny AdSense-granskning. Kontoinställningen, det regionala annonsmeddelandet och den publicerade versionen behöver verifieras i rätt miljö först.

## Tester

- Det rena originalbygget samt arbetsgrenens produktions- och granskningsbyggen byggdes. TypeScript kontrollerades med `tsc --noEmit`.
- Via Cloudflare Wrangler kontrollerades alla 17 sidor i Chromium utan JavaScript på 1 440, 390 och 320 pixlars bredd. Sidornas läsbara innehåll och canonical verifierades. Äldre engelska, kinesiska och integritetsadresser dirigerades till rätt sida. Okända sidor och resurser gav 404. Totalt kontrollerades 24 interna länkar och tillgångar.
- I Chromium spelades rundor vid 3, 4 och 12 spelare på datorbredd och emulerad mobilbredd. Kontrollerna omfattade ledtrådar på och av, flera valda kategorier, exakt en Imposter, samma hemliga ord för övriga, privat rollvisning, diskussion, resultat, ny runda med simulerad frånkoppling, återgång till startsidan samt växling till svenska och omladdning.
- I granskningsbygget registrerades inga externa anrop eller JavaScript-undantag. Ett separat produktionsbygge med annonsflaggan aktiverad testades med alla externa webbläsaranrop fångade lokalt. Verifierat: analys av för en ny besökare, fortsatt av efter avslag, sparat godkännande, GA4-konfiguration och spelstart efter godkännande, återkallelse från ett annat dokument och fortsatt av efter omladdning. AdSense-taggen aktiverades med flaggan. Googles kontobundna meddelande och liveannonser testades inte.

## Starta förhandsvisningen på nytt

```sh
npm run build:review
WRANGLER_SEND_METRICS=false npx --yes wrangler@4.177.0 pages dev dist-review --ip 127.0.0.1 --port 8788
```

Ingen push, merge, publicering eller ny AdSense-granskning har gjorts.
