const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let libri = [
  {
    id: 1,
    titolo: 'Il nome della rosa',
    autore: 'Umberto Eco',
    anno: 1980,
    disponibile: true,
  },
  {
    id: 2,
    titolo: 'Se questo è un uomo',
    autore: 'Primo Levi',
    anno: 1947,
    disponibile: false,
  },
];

let nextId = 3;

function validaLibro(body, parziale = false) {
  const errori = [];
  const annoCorrente = new Date().getFullYear();

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return ['Il corpo della richiesta deve essere un oggetto JSON valido'];
  }

  const campiAmmessi = ['titolo', 'autore', 'anno', 'disponibile'];
  const chiaviPresenti = Object.keys(body);

  if (parziale && chiaviPresenti.length === 0) {
    return ['Fornire almeno un campo da aggiornare'];
  }

  const campiNonAmmessi = chiaviPresenti.filter((k) => !campiAmmessi.includes(k));
  if (campiNonAmmessi.length > 0) {
    errori.push(`Campi non riconosciuti: ${campiNonAmmessi.join(', ')}`);
  }

  // Validazione titolo
  if (!parziale || Object.prototype.hasOwnProperty.call(body, 'titolo')) {
    if (typeof body.titolo !== 'string' || body.titolo.trim() === '') {
      errori.push('Il campo "titolo" deve essere una stringa non vuota');
    }
  }

  // Validazione autore
  if (!parziale || Object.prototype.hasOwnProperty.call(body, 'autore')) {
    if (typeof body.autore !== 'string' || body.autore.trim() === '') {
      errori.push('Il campo "autore" deve essere una stringa non vuota');
    }
  }

  // Validazione anno
  if (!parziale || Object.prototype.hasOwnProperty.call(body, 'anno')) {
    const annoValido =
      typeof body.anno === 'number' &&
      Number.isInteger(body.anno) &&
      body.anno >= 1000 &&
      body.anno <= annoCorrente;

    if (!annoValido) {
      errori.push(`Il campo "anno" deve essere un numero intero compreso tra 1000 e ${annoCorrente}`);
    }
  }

  // Validazione disponibile
  if (!parziale || Object.prototype.hasOwnProperty.call(body, 'disponibile')) {
    if (typeof body.disponibile !== 'boolean') {
      errori.push('Il campo "disponibile" deve essere un valore booleano (true o false)');
    }
  }

  return errori;
}

function parseId(paramId) {
  if (!/^\d+$/.test(paramId)) {
    return null;
  }
  const id = Number(paramId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

// 3.1 GET /libri (con filtro opzionale ?autore=...)
app.get('/libri', (req, res) => {
  const { autore } = req.query;

  if (typeof autore === 'string' && autore.trim() !== '') {
    const filtro = autore.trim().toLowerCase();
    const filtrati = libri.filter((libro) =>
      libro.autore.toLowerCase().includes(filtro)
    );
    return res.status(200).json(filtrati);
  }

  return res.status(200).json(libri);
});

// 3.2 GET /libri/:id
app.get('/libri/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  const libro = libri.find((l) => l.id === id);
  if (!libro) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  return res.status(200).json(libro);
});

// 3.3 POST /libri
app.post('/libri', (req, res) => {
  const errori = validaLibro(req.body, false);
  if (errori.length > 0) {
    return res.status(400).json({
      errore: 'Dati del libro non validi',
      dettagli: errori,
    });
  }

  const nuovoLibro = {
    id: nextId++,
    titolo: req.body.titolo.trim(),
    autore: req.body.autore.trim(),
    anno: req.body.anno,
    disponibile: req.body.disponibile,
  };

  libri.push(nuovoLibro);

  res.set('Location', `/libri/${nuovoLibro.id}`);
  return res.status(201).json(nuovoLibro);
});

// 3.4 PUT /libri/:id
app.put('/libri/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  const indice = libri.findIndex((l) => l.id === id);
  if (indice === -1) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  const errori = validaLibro(req.body, false);
  if (errori.length > 0) {
    return res.status(400).json({
      errore: 'Dati del libro non validi',
      dettagli: errori,
    });
  }

  const libroSostituito = {
    id,
    titolo: req.body.titolo.trim(),
    autore: req.body.autore.trim(),
    anno: req.body.anno,
    disponibile: req.body.disponibile,
  };

  libri[indice] = libroSostituito;
  return res.status(200).json(libroSostituito);
});

// 3.5 PATCH /libri/:id
app.patch('/libri/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  const libro = libri.find((l) => l.id === id);
  if (!libro) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  const errori = validaLibro(req.body, true);
  if (errori.length > 0) {
    return res.status(400).json({
      errore: 'Dati di aggiornamento non validi',
      dettagli: errori,
    });
  }

  if (Object.prototype.hasOwnProperty.call(req.body, 'titolo')) {
    libro.titolo = req.body.titolo.trim();
  }
  if (Object.prototype.hasOwnProperty.call(req.body, 'autore')) {
    libro.autore = req.body.autore.trim();
  }
  if (Object.prototype.hasOwnProperty.call(req.body, 'anno')) {
    libro.anno = req.body.anno;
  }
  if (Object.prototype.hasOwnProperty.call(req.body, 'disponibile')) {
    libro.disponibile = req.body.disponibile;
  }

  return res.status(200).json(libro);
});

// 3.6 DELETE /libri/:id
app.delete('/libri/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  const indice = libri.findIndex((l) => l.id === id);
  if (indice === -1) {
    return res.status(404).json({ errore: 'Libro non trovato' });
  }

  libri.splice(indice, 1);
  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server in ascolto su http://localhost:${PORT}`);
});