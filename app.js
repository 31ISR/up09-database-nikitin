const express = require('express');
const projectsRouter = require("./routes/projects")
const tasksRouter = require("./routes/tasks")
const companiesRouter = require("./routes/companies")
const gamesRouter = require("./routes/games")
const tetosRouter = require("./routes/tetos")


const app = express();

app.use(express.json());

app.use((req, res, next) => {
  const startedAt = new Date();

  res.on('finish', () => {




      
    console.log(`${startedAt.toISOString()} - ${req.method} ${req.originalUrl}`);
  });

  next();
});

app.get('/api', (req, res) => {
  res.json({ message: 'Service is healthy' });
});

app.use('/api/projects', projectsRouter)
app.use('/api/tasks', tasksRouter)
app.use('/api/companies', companiesRouter)
app.use('/api/companies', companiesRouter)
app.use('/api/games', gamesRouter)
app.use('/api/tetos', tetosRouter)

app.use((req, res) => {
  res.status(404).json({ error: `Маршрут ${req.originalUrl} не найден` });
});

app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({error: "Ошибка сервера"})
})

module.exports = app;