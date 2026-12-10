const express = require('express');
const db = require('../db');

const router = express.Router();

router.get("/", (req, res) => {
  const tetos = db.prepare("SELECT * FROM tetos ORDER BY id").all()
  res.json(tetos)
})


router.post("/", (req, res) => {
    const title = String(req.body?.title ?? "").trim()

    const fat = String(req.body?.fat)

    if (!title) {
        return res.status(400).json({ error: "title обязателен" })
    }
    if (!fat) {
        return res.status(400).json({ error: "fat обязателен" })
    }
    const result = db.prepare("INSERT INTO tetos (title,fat) values (?,?)").run(title, fat)

    const teto = db.prepare("SELECT * FROM tetos WHERE id - ?").get(result.lastInsertRowid)

    res.status(201).json(teto)

    
})

router.get("/:id", (req,res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const teto = db.prepare("SELECT * FROM tetos WHERE id = ?").get(id)

  if (!teto) return res.status(404).json({error: "Тето потерялась "})

  res.json(teto)
})

router.delete("/:id", (req,res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const results = db.prepare("DELETE FROM tetos WHERE id = ?").run(id)

  if(results.changes === 0){
    return res.status(404).json({error: "Тето потерялась"})
  }

  res.status(204).end()
})

router.patch("/:id", (req,res) =>{
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  teto = db.prepare("SELECT * FROM tetos WHERE id = ?").get(id)

  const title = String(req.body?.title ?? "").trim()
  if (title) {
      teto.title = title
      const result = db.prepare ("UPDATE projects SET title = ? WHERE id = ?").run(id)
  }
  const done = Boolean(req.body?.done ?? "")

    if (done) {
    tetos.done = done
    const result = db.prepare ("UPDATE projects SET done = ? WHERE id = ?").run(done)
  }

  const teto = db.prepare("SELECT * FROM tetos WHERE id = ?").get(id)
  res.status(200).json(teto)
})

module.exports = router;