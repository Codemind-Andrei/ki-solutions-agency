# IMPLEMENTATION_UPDATE 2.md
## KI Solutions Agency — Content-, UX- & Feinschliff-Update

**Projekt:** KI Solutions Agency Website  
**Status:** Spezifikation (noch nicht umgesetzt)  
**Ziel:** Schärfere Positionierung, bereinigte Service-Seiten, bessere Validierung im Kontaktformular, vollständiges Impressum und überarbeiteter Footer.

---

## 1. Hero-Texte (Startseite `index.html`)

- **Neuer Titel:** `Next Gen Digital Solutions`
- **Neuer Untertitel:**  
  `Wir bauen und managen Digitale Dienstleistungen – für automatisierte Prozesse und planbare B2B Akquise.`

---

## 2. „Core Services“ auf der Startseite entfernen & ersetzen

- Die bisherige **Core Services**-Sektion auf der Home-Seite (`index.html`) wird entfernt (da die Services bereits über das Header-Dropdown und eigene Unterseiten erreichbar sind).
- **Vorschläge / Tipps als Ersatz auf der Startseite:**
  1. **„So arbeiten wir“ (3-Schritte-Prozess):** 1. Analyse & Strategie → 2. Entwicklung & Automatisierung → 3. Launch & Skalierung (schafft Vertrauen und erklärt den Ablauf).
  2. **„Messbare Ergebnisse / Warum wir“ (3–4 KPI- oder Mehrwert-Cards):** z. B. Zeitersparnis pro Woche, 24/7 Erreichbarkeit, DSGVO-konforme Systeme, direkter Ansprechpartner.
  3. **„Für wen wir arbeiten“ (Zielgruppen-Fokus):** Kurze Übersicht für B2B-Dienstleister, Agenturen & Mittelstand.

---

## 3. Service-Unterseiten: „Service 01, 02, 03…“-Badge entfernen

- Auf allen 5 Service-Seiten (`/services/chatbot.html`, `web-design.html`, `automationen.html`, `kundenakquise.html`, `business-analysis.html`) wird das kleine Badge-Feld oben (`Service 01`, `Service 02`, …) entfernt.

---

## 4. Text-Pausen / Abstände bei Titeln fixen

- Bei mehreren Überschriften sind die Abstände (Line-Height / Margin-Bottom / Wort- bzw. Zeilenabstände) zu knapp.
- Diese werden in `styles.css` sauber korrigiert, damit Headlines luftiger und besser lesbar wirken.

---

## 5. Kontaktformular: Strenge E-Mail- & Telefonnummern-Validierung

- **E-Mail-Prüfung:** Beim Eingeben bzw. Absenden wird geprüft, ob es sich um eine gültige E-Mail-Adresse handelt (inkl. Domain & TLD).
- **Telefonnummern-Prüfung:** Neues/aktives Feld für Telefonnummer mit Validierung auf gültiges Nummernformat (z. B. `+49 ...`, `0176 ...`, nur gültige Zeichen und Mindestlänge).

---

## 6. Kontakt-E-Mail anpassen

- Neue E-Mail-Adresse für Kontaktaufnahme: `info@ki-solutions.agency`

---

## 7. Standort anpassen

- Neuer Standort-Text: `Worldwide · Remote & DACH Raum`

---

## 8. About-Text verbessern (Vorschlag zur Prüfung)

**Bisheriger Entwurf:**
> Aus der Begeisterung für kreative Problemlösungen und moderne Automatisierung entstand die KI Solutions Agency. Statt künstlich intelligenter oberflächlicher Massenabfertigung setzen wir auf persönliche Zusammenarbeit, direktes Verständnis für Ihre Geschäftsprozesse und maßgeschneiderte Systeme passend zu Ihren Strukturen.

**Verbesserter Vorschlag:**
> Aus der Begeisterung für kreative Problemlösungen und moderne Automatisierung entstand die **KI Solutions Agency**. Statt oberflächlicher KI-Massenabfertigung setzen wir auf persönliche Zusammenarbeit, ein tiefes Verständnis Ihrer Geschäftsprozesse und maßgeschneiderte Systeme, die sich nahtlos in Ihre bestehenden Strukturen einfügen.

---

## 9. Kontakt-Spalte entfernen & Impressum hinterlegen

- Die bisherige Kontakt-Spalte (z. B. im Footer / auf der Startseite) wird entfernt.
- **Impressum** wird direkt auf folgende Daten eingestellt:
  - **Firma:** KI-Solutions Agency
  - **Geschäftsführer:** Andrei Petanca
  - **Adresse:** Dreisesselstraße 25, 94089 Neureichenau
  - **Kontakt:** +49 176 40718438
  - **E-Mail:** info@ki-solutions.agency

---

## 10. Kontakt-Icons hinzufügen

- Einbindung von klickbaren Kontakt-Icons für:
  - **WhatsApp**
  - **E-Mail** (`mailto:info@ki-solutions.agency`)
  - **Trustpilot**

---

## 11. Footer-Text unter dem Logo entfernen

- Der Text unter dem Logo im Footer wird entfernt.
- Stattdessen wird der Bereich sauber mit dem **Logo** und den **Kontakt-/Social-Icons** (WhatsApp, E-Mail, Trustpilot) gefüllt.
