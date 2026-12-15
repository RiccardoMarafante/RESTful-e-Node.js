# Biblioteca API (Node.js + Express)

Servizio web RESTful per la gestione del catalogo dei libri di una biblioteca scolastica, con archiviazione in memoria e validazione dei dati in ingresso.

## Tecnologie usate

- **Node.js**
- **Express**

## Installazione e avvio

npm install
node server.js

Il server sarà disponibile all'indirizzo http://localhost:3000.

## Tabella degli endpoint

| Metodo | Endpoint | Descrizione | Codici di stato previsti |
| :--- | :--- | :--- | :--- |
| `GET` | `/libri` | Elenco di tutti i libri (supporta filtro opzionale `?autore=...`) | `200` |
| `GET` | `/libri/:id` | Dettaglio di un singolo libro tramite ID | `200`, `404` |
| `POST` | `/libri` | Crea un nuovo libro con assegnazione automatica dell'ID | `201`, `400` |
| `PUT` | `/libri/:id` | Sostituisce integralmente una risorsa libro esistente | `200`, `400`, `404` |
| `PATCH` | `/libri/:id` | Aggiorna parzialmente uno o più campi di un libro esistente | `200`, `400`, `404` |
| `DELETE` | `/libri/:id` | Elimina un libro esistente | `204`, `404` |

## Esempi di richiesta e risposta

### 1. Creazione di un nuovo libro (POST /libri)

Richiesta:
curl -i -X POST http://localhost:3000/libri -H "Content-Type: application/json" -d '{"titolo":"I promessi sposi","autore":"A. Manzoni","anno":1827,"disponibile":true}'

Risposta (201 Created):
Header: Location: /libri/3
Body:
{
  "id": 3,
  "titolo": "I promessi sposi",
  "autore": "A. Manzoni",
  "anno": 1827,
  "disponibile": true
}

### 2. Aggiornamento parziale di un libro (PATCH /libri/1)

Richiesta:
curl -X PATCH http://localhost:3000/libri/1 -H "Content-Type: application/json" -d '{"disponibile":true}'

Risposta (200 OK):
{
  "id": 1,
  "titolo": "Il nome della rosa",
  "autore": "Umberto Eco",
  "anno": 1980,
  "disponibile": true
}

## Estensioni / Bonus realizzati

- Filtro opzionale per autore tramite query string su GET /libri?autore=... (ricerca case-insensitive).
- Header Location: /libri/{id} restituito nella risposta 201 di POST /libri.