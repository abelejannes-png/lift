# Lift

Gym-App als Web-App (PWA): Plan für heute wählen, Training starten, Sätze eintragen.
Alle Daten bleiben auf dem Gerät (Browser-Speicher). Backup unter Einstellungen.

## Auf GitHub Pages veröffentlichen
1. Auf github.com ein neues, öffentliches Repository anlegen, z. B. `lift`.
2. Alle Dateien und Ordner aus diesem Ordner hochladen (`index.html` muss ganz oben liegen, daneben `img/` und `icons/`).
3. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
4. Nach ein bis zwei Minuten läuft die App unter `https://<name>.github.io/lift/`.
5. Auf dem iPhone in Safari öffnen → Teilen → „Zum Home-Bildschirm“.

## Neue Version hochladen
Dateien ersetzen und in `sw.js` die Cache-Nummer erhöhen (`lift-v3` → `lift-v4`), damit das Handy die neue Version lädt.

## Dateien
- `data.js` – Übungen, Studien, Startpläne
- `app.js` – App-Logik
- `styles.css` – Aussehen
- `img/<übung>_a.webp` / `_b.webp` – Start- und Endbild jeder Übung (aus Blender)
