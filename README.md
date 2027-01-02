# KI Solutions Agency

Statische Multi-Page-Website der KI Solutions Agency. Cloudflare Pages liefert die Dateien unverändert aus dem Repository-Root aus (`index.html`, `about.html`, `kontakt.html`, `services/`, `impressum.html`, `datenschutz.html`, `styles.css`, `script.js`, `assets/`). Ein Build-Schritt ist für das Production-Deploy nicht nötig.

Live-Test: [https://ki-solutions-agency.pages.dev](https://ki-solutions-agency.pages.dev)

## Kontaktformular

Die Formulare auf `index.html` und `kontakt.html` senden an die Pages Function `functions/api/contact.js` (`POST /api/contact`). Die Function prüft die Eingaben, blockt einfache Bots über ein Honeypot-Feld und verschickt die Anfrage per E-Mail.

Cloudflare Pages unterstützt das Workers-Binding `send_email` (Email Workers) offiziell nicht. Deshalb nutzt die Function die Cloudflare Email Service REST API. Ein API-Token bleibt als Pages-Secret serverseitig. Es wird kein Drittanbieter wie Formspree benötigt.

Die Function verwendet `env.EMAIL.send()`, falls ein `send_email`-Binding später doch verfügbar ist. Im aktuellen Pages-Projekt ist der REST-Weg der vorgesehene Versand.

### Cloudflare-Einrichtung

Diese Schritte sind im Cloudflare-Dashboard nötig, bevor das Formular E-Mails zustellt:

1. **Email Routing prüfen**  
   Domain `ki-solutions.agency` → Email Routing muss aktiv sein.  
   `info@ki-solutions.agency` muss an das verifizierte Zielpostfach weiterleiten.  
   Das Zielpostfach muss unter **Compute → Email Service → Email Routing → Destination Addresses** als verifiziert stehen.

2. **Email Sending für die Domain onboarden**  
   **Compute → Email Service → Email Sending → Onboard Domain** → `ki-solutions.agency`.  
   Cloudflare legt die nötigen DNS-Einträge an (`cf-bounce`, SPF, DKIM, ggf. DMARC).  
   Ohne dieses Onboarding lehnt die REST API den Absender ab.

3. **API-Token anlegen**  
   **My Profile → API Tokens → Create Token**.  
   Berechtigung: **Account → Email Sending → Edit**, beschränkt auf dieses Konto.  
   Token kopieren; er wird nur einmal angezeigt.

4. **Pages-Projekt `ki-solutions-agency` konfigurieren**  
   **Workers & Pages → ki-solutions-agency → Settings → Variables and Secrets**  
   Für **Production** und **Preview** setzen:

   | Name | Typ | Wert |
   | --- | --- | --- |
   | `CF_ACCOUNT_ID` | Plaintext | Cloudflare Account ID |
   | `CF_EMAIL_TOKEN` | Secret | API-Token aus Schritt 3 |
   | `CONTACT_TO` | Plaintext | Verifizierte Zieladresse von Email Routing (das Postfach, an das `info@` weiterleitet) |
   | `CONTACT_FROM` | Plaintext | `website@ki-solutions.agency` |

   `CONTACT_TO` muss eine **verifizierte Destination Address** sein. Auf dem Workers-Free-Plan darf Email Sending nur an solche Adressen senden. `CONTACT_FROM` muss zur onboardeten Domain gehören.

5. **Neu deployen**  
   Variablen gelten erst für neue Deployments. Danach Production neu auslösen oder einen Commit auf `main` pushen.

6. **Testen**  
   Formular auf `/kontakt.html` absenden. Bei Erfolg erscheint die Bestätigung erst nach erfolgreichem Versand. Die Mail sollte im Zielpostfach ankommen; Antworten gehen über Reply-To an die Absenderadresse aus dem Formular.

Wenn der Versand fehlschlägt, zeigt das Formular eine Fehlermeldung und verweist auf `info@ki-solutions.agency`.

## Lokale Entwicklung

Die HTML-Dateien können statisch geöffnet werden. Der Formularversand braucht die Pages Function:

```bash
npx wrangler pages dev . --compatibility-date=2027-01-01
```

Dafür lokal eine `.dev.vars`-Datei mit denselben Variablen wie oben anlegen. `.dev.vars` nicht committen.
