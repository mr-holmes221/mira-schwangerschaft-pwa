# MIRA – Schwangerschaft, klar erklärt

MIRA ist eine installierbare, offline-fähige Progressive Web App für werdende Eltern in Österreich. Sie bietet Wochenentwicklung, tägliche Wissensimpulse, ein Sicherheits-Nachschlagewerk, Eltern-Kind-Pass-Zeitfenster sowie ein lokales Wohlbefindens-Tagebuch.

## Privatsphäre

- Kein Benutzerkonto, keine Werbung und kein Analytics-Skript
- Geburtstermin, Einstellungen, Favoriten und Tagebuch bleiben im lokalen Browser-Speicher
- Daten können als JSON exportiert oder vollständig gelöscht werden
- Keine Cloud-Synchronisierung

## Lokal prüfen

```bash
npm install
npm test
npm run build
```

## GitHub Pages veröffentlichen

1. Ein öffentliches Repository erstellen, zum Beispiel `mira-schwangerschaft`.
2. Den gesamten Projektinhalt in den Repository-Stamm übertragen und auf `main` committen.
3. Unter **Settings → Pages** die Quelle **Deploy from a branch**, Branch **main** und Ordner **/ (root)** wählen.
4. Die veröffentlichte URL in Safari öffnen und über **Teilen → Zum Home-Bildschirm** installieren.

Alle für GitHub Pages benötigten Dateien liegen im Repository-Stamm. Relative Pfade sorgen dafür, dass die PWA auch unter `BENUTZERNAME.github.io/REPOSITORY/` funktioniert.

## Medizinischer Hinweis

MIRA ist ein Informationsprototyp und kein Medizinprodukt. Die Inhalte ersetzen keine Diagnose sowie keine ärztliche oder hebammengeleitete Beratung. Zentrale Quellenlinks wurden am 6. August 2026 geprüft; vor einer öffentlichen oder kommerziellen Nutzung sind eine fachmedizinische und rechtliche Prüfung sowie ein geregelter Aktualisierungsprozess erforderlich.
