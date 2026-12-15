# PROGETTAZIONE — API RESTful Catalogo Biblioteca

## Tabella degli endpoint

| Metodo | Endpoint | Descrizione | Codici di stato previsti |
| :--- | :--- | :--- | :--- |
| `GET` | `/libri` | Elenco di tutti i libri (supporta filtro opzionale `?autore=...`) | `200` |
| `GET` | `/libri/:id` | Dettaglio di un singolo libro tramite ID | `200`, `404` |
| `POST` | `/libri` | Crea un nuovo libro con assegnazione automatica dell'ID | `201`, `400` |
| `PUT` | `/libri/:id` | Sostituisce integralmente una risorsa libro esistente | `200`, `400`, `404` |
| `PATCH` | `/libri/:id` | Aggiorna parzialmente uno o più campi di un libro esistente | `200`, `400`, `404` |
| `DELETE` | `/libri/:id` | Elimina un libro esistente | `204`, `404` |

## Domande guida

### 1. Perché gli endpoint usano sostantivi al plurale e non verbi?
In REST l'URI identifica **risorse** (es. `/libri`), mentre l'azione da eseguire è espressa dal **metodo HTTP** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`). Usare sostantivi al plurale rende l'interfaccia uniforme, leggibile e coerente con collezioni di elementi e singoli identificatori (`/libri/:id`).

### 2. Perché la richiesta è stateless? Cosa implica?
Ogni richiesta dal client al server deve contenere tutte le informazioni necessarie per essere compresa ed elaborata, senza che il server conservi uno stato di sessione del client tra una richiesta e l'altra. Questo implica maggiore scalabilità, semplicità di gestione e indipendenza tra le singole chiamate.

### 3. Qual è la differenza tra PUT e PATCH?
- **`PUT`** esegue una **sostituzione completa** della risorsa identificata da `:id` con i dati inviati nel body (mantenendo invariato l'`id`).
- **`PATCH`** esegue un **aggiornamento parziale**, modificando solo i campi effettivamente presenti nel body e lasciando invariati gli altri.