const express = require('express');
const router = express.Router();
const db = require('../config/db');

/**
 * ==========================
 * GRAFIK 1,2,3,6
 * PRODUKSI PADI PER TAHUN
 * ==========================
 */
router.get('/produksi', (req, res) => {
  const sql = `
    SELECT 
      tahun, 
      SUM(hasil_panen) AS total_produksi
    FROM produksi
    GROUP BY tahun
    ORDER BY tahun ASC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Query produksi gagal' });
    }
    res.json(result);
  });
});

/**
 * ==========================
 * GRAFIK 4 & 5
 * LUAS PANEN PER DESA
 * ==========================
 */
router.get('/luas', (req, res) => {
  const sql = `
    SELECT 
      petani.desa, 
      SUM(produksi.luas_panen) AS total_luas
    FROM petani
    JOIN produksi ON petani.id = produksi.petani_id
    GROUP BY petani.desa
    ORDER BY petani.desa ASC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Query luas panen gagal' });
    }
    res.json(result);
  });
});

/**
 * ==========================
 * TABEL DATA DETAIL
 * ==========================
 */
router.get('/tabel', (req, res) => {
  const sql = `
    SELECT 
      petani.nama_petani,
      petani.desa,
      produksi.tahun,
      produksi.hasil_panen,
      produksi.luas_panen
    FROM petani
    JOIN produksi ON petani.id = produksi.petani_id
    ORDER BY produksi.tahun ASC, petani.nama_petani ASC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Query tabel gagal' });
    }
    res.json(result);
  });
});

module.exports = router;
