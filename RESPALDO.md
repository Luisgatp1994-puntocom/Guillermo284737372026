# Cómo abrir un respaldo externo de CRABS

Cada domingo GitHub Actions guarda una copia **cifrada** (`crabs-AAAA-MM-DD.json.asc`)
en la pestaña *Actions → Respaldo semanal cifrado de CRABS → Artifacts* (dura 90 días).

Para abrirla se necesita la **clave de respaldo** (empieza por `CRABS-`), que NO está en este repositorio.

```bash
gpg --batch --passphrase 'CLAVE-DE-RESPALDO' -d crabs-2026-11-29.json.asc > respaldo.json
```
