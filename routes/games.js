const express = require('express');
const db = require('../db');

const router = express.Router();

router.get("/", (req, res) => {
  const games = db.prepare("SELECT * FROM games ORDER BY id").all()
  res.json(games)
})


router.post("/", (req, res) => {
    const title = String(req.body?.title ?? "").trim()

    const game_id = Number(req.body?.game_id)

    const price = Number(req.body?.price)

    const created = String(req.body?.created)

    if (!title) {
        return res.status(400).json({ error: "title обязателен" })
    }
    if (!game_id) {
        return res.status(400).json({ error: "game_id обязателен" })
    }
    if (!price) {
        return res.status(400).json({ error: "price обязателен" })
    }
    if (!created) {
        return res.status(400).json({ error: "created обязателен" })
    }
    const result = db.prepare("INSERT INTO games (title,game_id,price,created) values (?,?,?,?)").run(title, game_id,price,created)

    const game = db.prepare("SELECT * FROM games WHERE id - ?").get(result.lastInsertRowid)

    res.status(201).json(game)

    
})

router.get("/:id", (req,res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const game = db.prepare("SELECT * FROM games WHERE id = ?").get(id)

  if (!game) return res.status(404).json({error: "Игра не найдена "})

  res.json(game)
})

router.delete("/:id", (req,res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const results = db.prepare("DELETE FROM games WHERE id = ?").run(id)

  if(results.changes === 0){
    return res.status(404).json({error: "Игра не найдена"})
  }

  res.status(204).end()
})

router.patch("/:id", (req,res) =>{
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <=0) {
    return res.status(400).json({ error: "id должен быть целым положительным числом" })
  }

  const game = db.prepare("SELECT * FROM games WHERE id = ?").get(id)

  const title = String(req.body?.title ?? "").trim()
  if (title) {
      game.title = title
      const result = db.prepare ("UPDATE games SET title = ? WHERE id = ?").run(title,id)
  }
  const company_id = String(req.body?.company_id ?? "").trim()
  if (company_id) {
      game.company_id = company_id
      const result = db.prepare ("UPDATE games SET company_id = ? WHERE id = ?").run(company_id,id)
  }
  const price = String(req.body?.price ?? "").trim()
  if (price) {
      game.price = price
      const result = db.prepare ("UPDATE games SET price = ? WHERE id = ?").run(price,id)
  }
  const created = String(req.body?.created ?? "").trim()
  if (created) {
      game.created = created
      const result = db.prepare ("UPDATE games SET created = ? WHERE id = ?").run(created,id)
  }
  res.status(200).json(game)
})

module.exports = router;