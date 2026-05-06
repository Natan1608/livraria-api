const express = require('express');
const app = express();
app.use(express.json());

let livros = [];
let nextId = 1;

// GET /livros - Listar todos os livros
app.get('/livros', (req, res) => {
  res.json(livros);
});

// GET /livros/:id - Buscar livro por ID
app.get('/livros/:id', (req, res) => {
  const livro = livros.find(l => l.id === parseInt(req.params.id));
  if (!livro) return res.status(404).json({ erro: 'Livro não encontrado' });
  res.json(livro);
});

// POST /livros - Cadastrar novo livro
app.post('/livros', (req, res) => {
  const { titulo, autor, ano, genero } = req.body;
  const novoLivro = { id: nextId++, titulo, autor, ano, genero };
  livros.push(novoLivro);
  res.status(201).json(novoLivro);
});

// PUT /livros/:id - Atualizar todos os dados
app.put('/livros/:id', (req, res) => {
  const index = livros.findIndex(l => l.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ erro: 'Livro não encontrado' });
  const { titulo, autor, ano, genero } = req.body;
  livros[index] = { id: livros[index].id, titulo, autor, ano, genero };
  res.json(livros[index]);
});

// PATCH /livros/:id - Atualizar apenas gênero ou título
app.patch('/livros/:id', (req, res) => {
  const index = livros.findIndex(l => l.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ erro: 'Livro não encontrado' });
  const { titulo, genero } = req.body;
  if (titulo !== undefined) livros[index].titulo = titulo;
  if (genero !== undefined) livros[index].genero = genero;
  res.json(livros[index]);
});

// DELETE /livros/:id - Remover livro
app.delete('/livros/:id', (req, res) => {
  const index = livros.findIndex(l => l.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ erro: 'Livro não encontrado' });
  livros.splice(index, 1);
  res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
