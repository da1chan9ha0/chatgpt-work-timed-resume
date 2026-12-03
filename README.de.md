# ChatGPT Work Zeitgesteuerte Fortsetzung

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · **Deutsch** · [Français](README.fr.md)

[Vorabversion v1.3.0](https://github.com/da1chan9ha0/chatgpt-work-timed-resume/releases/tag/v1.3.0) · Erweiterung für Chrome und Edge (Manifest V3)

**Eine Ausweichmöglichkeit im Browser, wenn Codex Auto Resume eine wegen des Nutzungslimits unterbrochene Aufgabe nicht wieder aufnimmt.** Voraussetzung ist, dass du denselben Work-Chat in der ChatGPT-Weboberfläche öffnen und die Aufgabe dort fortsetzen kannst.

## Wann die Erweiterung hilft

**Beispiel aus der Diagnose vom 2. Dezember 2026.** Codex Auto Resume erkannte zunächst Codex CLI `0.167.0-alpha.4.1`. Die weitere Diagnose zeigte, dass die Desktop-App ihren Codex-Server mit `0.171.0-alpha.13.2` betrieb. Der neuere Build bestand die lokalen Kompatibilitätsprüfungen. Die tatsächliche Wiederaufnahme mit diesem Build war zu diesem Zeitpunkt ungeprüft, und die Ursache für die ausgebliebene Fortsetzung blieb offen.

Plane zum Beispiel eine Nachricht wie „Bitte weitermachen“ für den erwarteten Zeitpunkt, zu dem das Nutzungslimit zurückgesetzt wird. Ist die Schaltfläche „Senden“ dann noch deaktiviert, behält die Erweiterung den Entwurf und prüft in dem von dir gewählten Intervall erneut. Sobald die Schaltfläche verfügbar ist, sendet sie die Nachricht, um die Aufgabe im ursprünglichen Chat fortzusetzen.

Die unabhängige Erweiterung wartet auf die reguläre Rücksetzung des Nutzungslimits und verwendet das normale Eingabefeld der ChatGPT-Weboberfläche. Prüfe nach dem Versand im Chat, ob die Aufgabe tatsächlich fortgesetzt wurde. Das Verhalten bei der Rücksetzung des Limits in einer echten Work-Sitzung ist noch nicht geprüft.

## Funktionen

- Ein aktiver Plan gleichzeitig. Prüfintervall von 1 bis 30 Minuten (Standard: 1 Minute) und maximale Wartezeit von 1 bis 48 Stunden (Standard: 12 Stunden).
- Die Erweiterung fügt die Nachricht einmal ein. Nach einem Klick auf „Senden“ versucht sie es nur erneut, wenn eine neue, eindeutige Ablehnung wegen des Nutzungslimits erscheint und sich Entwurf und Verlauf nicht verändert haben. Sie stoppt bei bestätigtem Versand, unklarem Ergebnis, Änderungen am Entwurf oder Verlauf oder nach Ablauf der Wartezeit.
- Der Browser speichert den Plan lokal. Die Oberfläche ist in sieben Sprachen verfügbar und kann der Browsersprache folgen oder manuell eingestellt werden.

## Installation und Verwendung

1. Lade die ZIP-Datei der oben verlinkten Vorabversion herunter und entpacke sie.
2. Öffne `chrome://extensions/` oder `edge://extensions/`, aktiviere den Entwicklermodus und lade den entpackten Ordner `extension/`, der die Datei `manifest.json` enthält.
3. Öffne den gewünschten Chat in genau einem Tab und wähle **Aktuellen Tab verwenden**. Alternativ kannst du die Chat-URL einfügen.
4. Gib die Startzeit in Ortszeit, die Nachricht, das Prüfintervall und die maximale Wartezeit ein. Wähle zuerst **Prüfen (ohne Senden)** und dann **Planen**. Der Status muss **Geplant** anzeigen.
5. Lass den Browser und den Zieltab geöffnet und verhindere, dass der Computer oder der Tab in den Ruhezustand wechselt.

**Jetzt starten** löst einen tatsächlichen Sendeversuch aus. Ein Abbruch beendet weitere Prüfungen und lässt den Entwurf bestehen.

## Kompatibilität und Tests

Die Erweiterung arbeitet in Webchats. Lokale Chats, die ausschließlich in Codex auf dem Desktop vorliegen, liegen außerhalb des Funktionsumfangs. Der Versand kann scheitern, wenn die Website den Limitstatus nicht aktualisiert, der Tab inaktiv gesetzt wird oder sich die Oberfläche ändert. Die Offline-Tests verwenden simulierte Webseiten. Das Zurücksetzen des Nutzungslimits in einer echten Work-Sitzung ist noch nicht geprüft.

[Datenschutz](PRIVACY.md) · [Tests](TESTING.md) · [MIT-Lizenz](LICENSE)
