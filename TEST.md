# TEST — Esiti verifiche manuali API

| # | Richiesta | Atteso | Ottenuto | Esito |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `GET /libri` | `200`, array con i libri presenti | `200`, array JSON dei libri | OK |
| 2 | `GET /libri?autore=Eco` | `200`, solo libri con autore contenente "Eco" | `200`, array filtrato | OK |
| 3 | `GET /libri/1` | `200`, oggetto libro con `id: 1` | `200`, dettaglio libro ID 1 | OK |
| 4 | `GET /libri/999` | `404`, `{ "errore": "Libro non trovato" }` | `404`, `{ "errore": "Libro non trovato" }` | OK |
| 5 | `POST /libri` con body valido | `201`, libro creato con `id: 3` + `Location: /libri/3` | `201`, libro creato + header `Location` | OK |
| 6 | `POST /libri` con `{"titolo":""}` | `400`, messaggio di errore di validazione | `400`, errore validazione campi | OK |
| 7 | `PUT /libri/1` con body completo valido | `200`, libro con `id: 1` sostituito | `200`, libro aggiornato integralmente | OK |
| 8 | `PUT /libri/1` con `anno` non numerico | `400`, errore di validazione su `anno` | `400`, errore validazione `anno` | OK |
| 9 | `PUT /libri/999` con body valido | `404`, `{ "errore": "Libro non trovato" }` | `404`, `{ "errore": "Libro non trovato" }` | OK |
| 10 | `PATCH /libri/1` con `{"disponibile":true}` | `200`, solo `disponibile` aggiornato | `200`, campo aggiornato | OK |
| 11 | `PATCH /libri/1` con body vuoto `{}` | `400`, errore di validazione | `400`, errore campo mancante | OK |
| 12 | `DELETE /libri/2` | `204`, nessun contenuto nel body | `204`, risposta vuota | OK |
| 13 | `DELETE /libri/999` | `404`, `{ "errore": "Libro non trovato" }` | `404`, `{ "errore": "Libro non trovato" }` | OK |