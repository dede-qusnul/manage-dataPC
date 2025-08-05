const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./db/database.sqlite');

// Buat tabel jika belum ada
db.run(`
  CREATE TABLE IF NOT EXISTS komputer (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama_pc TEXT,
    cpu TEXT,
    mobo TEXT,
    ram INTEGER,
    vga TEXT,
    storage TEXT,
    catatan TEXT
  )
`);

// Ambil semua data
router.get('/', (req, res) => {
  db.all("SELECT * FROM komputer", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Tambah data
router.post('/', (req, res) => {
  const { nama_pc, cpu, mobo, ram, vga, storage, catatan } = req.body;
  const query = `
    INSERT INTO komputer (nama_pc, cpu, mobo, ram, vga, storage, catatan)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(query, [nama_pc, cpu, mobo, ram, vga, storage, catatan], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// Hapus data
router.delete('/:id', (req, res) => {
  db.run("DELETE FROM komputer WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// Edit data
router.put('/:id', (req, res) => {
  const { nama_pc, cpu, mobo, ram, vga, storage, catatan } = req.body;
  const query = `
    UPDATE komputer SET
      nama_pc = ?, cpu = ?, mobo = ?, ram = ?, vga = ?, storage = ?, catatan = ?
    WHERE id = ?
  `;
  db.run(query, [nama_pc, cpu, mobo, ram, vga, storage, catatan, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

module.exports = router;
