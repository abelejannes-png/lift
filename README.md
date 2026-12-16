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
Dateien ersetzen und in `sw.js` die Cache-Nummer erhöhen (z. B. `lift-v8` → `lift-v9`), damit das Handy die neue Version lädt.

## Dateien
- `data.js` – Übungen, Studien, Startpläne
- `app.js` – App-Logik
- `styles.css` – Aussehen
- `img/<übung>_a.webp` / `_b.webp` – Start- und Endbild jeder Übung (aus Blender)

## Konto (Cloud-Sicherung)
Lift speichert alles zuerst auf dem Handy. Mit Konto (Einstellungen → Konto) wird im Hintergrund mit Firebase abgeglichen:
Trainings einzeln, Pläne/Einstellungen/Notizen/Körpergewicht als Ganzes – jeweils gewinnt die neuere Änderung.

- `cloud-config.js` – Firebase-Konfiguration (die Web-App-Werte aus der Firebase-Konsole). Steht dort `null`, läuft Lift ohne Konto.
- `cloud.js` – Login (E-Mail + Passwort) und Lesen/Schreiben in Firestore.

Firestore-Regeln (jeder sieht nur seine eigenen Daten):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
