const express = require('express');
const db = require('../db');

const router = express.Router();

router.get("/", (req, res) => {
  const tetos = db.prepare("SELECT * FROM tetos ORDER BY id").all()
  res.json(tetos)
})


router.post("/", (req, res) => {
    const title = String(req.body?.title ?? "").trim()

    const ceo = String(req.body?.ceo)

    if (!title) {
        return res.status(400).json({ error: "title обязателен" })
    }
    if (!ceo) {
        return res.status(400).json({ error: "ceo обязателен" })
    }
    const result = db.prepare("INSERT INTO tetos (title,ceo) values (?,?)").run(title, ceo)

    const company = db.prepare("SELECT * FROM tetos WHERE id - ?").get(result.lastInsertRowid)

    res.status(201).json(company)

    
})

router.get("/:id", (req,res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const company = db.prepare("SELECT * FROM tetos WHERE id = ?").get(id)

  if (!company) return res.status(404).json({error: "Компания не найден "})

  res.json(company)
})

router.delete("/:id", (req,res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const results = db.prepare("DELETE FROM tetos WHERE id = ?").run(id)

  if(results.changes === 0){
    return res.status(404).json({error: "Компания не найден"})
  }

  res.status(204).end()
})

router.patch("/:id", (req,res) =>{
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const company = db.prepare("SELECT * FROM companies WHERE id = ?").get(id)

  const title = String(req.body?.title ?? "").trim()
  if (title) {
      company.title = title
      const result = db.prepare ("UPDATE companies SET title = ? WHERE id = ?").run(title,id)
  }
  const ceo = String(req.body?.ceo ?? "").trim()
  if (ceo) {
      company.ceo = ceo
      const result = db.prepare ("UPDATE companies SET ceo = ? WHERE id = ?").run(ceo,id)
  }
  res.status(200).json(company)
})

module.exports = router;