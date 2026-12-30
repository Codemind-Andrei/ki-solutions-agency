# IMPLEMENTATION_UPDATE.md
## KI Solutions Agency – Update zu Multi-Page + Logo + Chatbot + Design-Feintuning

**Projekt:** KI Solutions Agency Website  
**Status:** Update / Erweiterung des bestehenden One-Pagers  
**Ziel:** Professionelle Multi-Page Website mit Dropdown-Navigation, eigenem Logo, besserer Typografie und Intercom-ähnlichem Chatbot

---

## 1. Struktur-Änderung: Von One-Pager zu Multi-Page

Die Website wird von einer One-Page auf eine **Multi-Page-Struktur** umgebaut.

### Seitenstruktur
- **Home** (`index.html`)
- **Services** (Übersicht + Dropdown)
  - `/services/chatbot.html` – Chatbot & Terminbuchung
  - `/services/web-design.html` – Web Design
  - `/services/automationen.html` – Automationen (n8n)
  - `/services/kundenakquise.html` – Kundenakquise Lösungen (B2B)
  - `/services/business-analysis.html` – Business Solution Analysis & Adaptionen
- **About** (`about.html`) – Story / Über uns
- **Kontakt** (`kontakt.html`)

Jede Service-Seite bekommt:
- Eigene Headline + Beschreibung
- Video-Platzhalter (16:9) für spätere Service-Videos
- Platzhalter-Text (kann später durch echten Content ersetzt werden)
- CTA zum Kontakt / Termin

---

## 2. Navigation (Header)

### Desktop
- Logo links (aktuell: `assets/logo.png`)
- Navigation: **Home** · **Services ▾** · **About** · **Kontakt**
- Rechts: CTA-Button „Projekt starten“

### Hover-Dropdown bei „Services“
Beim Hover über „Services“ öffnet sich ein sauberes Dropdown mit den 5 Services:
- Chatbot & Terminbuchung
- Web Design
- Automationen
- Kundenakquise Lösungen (B2B)
- Business Solution Analysis & Adaptionen

Jeder Eintrag verlinkt auf die jeweilige Unterseite.

### Mobile
- Hamburger-Menü
- Services als aufklappbarer Unterpunkt

---

## 3. Logo

Aktuelles Logo: `assets/logo.png` (Löwe mit Krone + „KI Solutions Agency“).

Anforderungen:
- Transparenter Hintergrund (wichtig für dunklen Header)
- Saubere Darstellung in ca. 56px Höhe (Desktop)
- Im Header und Footer eingebunden

---

## 4. Typografie (wichtig)

Die aktuelle Schrift wirkt zu stark komprimiert / „plattgedrückt“.

### Neue Schrift-Empfehlung
- **Headlines:** Clash Display oder Satoshi (Bold / Black)
- **Body:** Inter oder Satoshi

Ziel: Kraftvoll, modern, gut lesbar – nicht gequetscht.

Google Fonts oder lokale Einbindung.

---

## 5. Chatbot (Intercom-Style)

Unten rechts ein floating Chatbot-Button (grüner Bubble).

### Verhalten
- Klick öffnet ein Chat-Fenster im Intercom-Look
- Header mit Logo + „KI Solutions“
- Nachrichten-Bereich
- Eingabefeld + Senden-Button
- Schließen-Button

### Ziel des Chatbots (Frontend erstmal)
- Pain Points des Kunden erkennen
- Zu einem persönlichen Termin mit dem Gründer führen

**Hinweis:** Backend / Posteingang / echte KI-Anbindung kommt später.  
Jetzt nur das Frontend + einfacher Platzhalter-Chat.

---

## 6. Design-System (bleibt dunkel + grün)

Farben beibehalten und verfeinern:
- Hintergrund: `#0A0A0A` / `#0F1410`
- Dunkles Grün: `#1A3C34`
- Akzent-Grün: `#22C55E` / `#10B981`
- Text: Weiß / helles Grau

Stil:
- Viel Weißraum
- Saubere Cards
- Subtile Hover-Effekte
- Premium Dark Look
- Responsive

---

## 7. Weitere Verbesserungen

- Hero-Text auf der Startseite überarbeiten (aktuell wirkt er abgeschnitten)
- Jede Service-Seite mit Video-Platzhalter
- About-Seite mit persönlicher Story
- Footer auf allen Seiten konsistent (Impressum, Datenschutz, Cookie als Platzhalter)
- Mobile Navigation sauber umsetzen

---

## 8. Technische Hinweise

- Bestehende Dateien (`index.html`, `styles.css`, `script.js`) erweitern oder neu strukturieren
- Neue HTML-Seiten für die Services anlegen
- Gemeinsames CSS und JS beibehalten
- Navigation und Chatbot global einbinden
- Vite-Setup beibehalten (`npm run dev`)

---

## Zusammenfassung für die KI in Antigravity

Baue die Website von einem One-Pager zu einer **professionellen Multi-Page-Website** um.

**Muss enthalten:**
1. Multi-Page Struktur mit eigenen Service-Seiten
2. Header mit Hover-Dropdown für Services
3. Logo mit transparentem Hintergrund (assets/logo.png)
4. Bessere Typografie (nicht mehr „plattgedrückt“)
5. Intercom-ähnlicher Chatbot unten rechts (Frontend)
6. Video-Platzhalter auf den Service-Seiten
7. Dunkles Grün/Schwarz Design beibehalten und verfeinern

**Kein reines One-Pager mehr.**  
Jede wichtige Service hat eine eigene Seite.

---

**Stand:** Implementation Update  
**Nächster Schritt:** Umsetzung in Antigravity basierend auf dieser Spezifikation.
