# n8n Blueprints — Instrukcja uruchomienia

## Rekomendowana infrastruktura (najniższy koszt + pełna kontrola)
* **Opcja A (Najlepsza cena/jakość):** Hostinger KVM 1 VPS (~20-25 PLN/mies.) + Docker (`n8n` + `traefik`/SSL). Na jednym VPS utrzymasz n8n dla 20+ klientów.
* **Opcja B (Najszybszy start w 5 min):** Railway / Render lub n8n Cloud (na czas pierwszych 2-3 klientów, potem migracja JSON-em na VPS).

## Jak wdrożyć `lead-autopilot-v1.json` dla nowego klienta (5 min)
1. Zaimportuj `lead-autopilot-v1.json` w n8n.
2. Zmień ścieżkę w `Webhook: Lead Capture` na unikalną dla klienta, np. `lead-lazor-kancelaria`.
3. Podłącz **Telegram Bot Credentials** i wpisz `chatId` właściciela firmy.
4. Podłącz **Google Sheets** z kolumnami: `Data | Imie | Telefon | Email | Usluga | Wiadomosc | Zrodlo`.
5. (Opcjonalnie dla Pakietu 2) Dodaj node **Send Email (SMTP Hostinger / Resend)** z automatycznym potwierdzeniem dla klienta.
6. Skopiuj Production Webhook URL i wklej do `webhookUrl` w `src/data/site.config.ts` strony Astro.
