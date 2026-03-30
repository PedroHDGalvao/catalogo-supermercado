const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// LOG
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

let produtos = [
  {
    id: 1,
    nome: "Perfume Natura Kaiak",
    categoria: "Perfumaria",
    tipo: "Perfume masculino",
    marca: "Natura",
    publico: "Masculino",
    preco: 120,
    quantidade: 10
  },
  {
    id: 2,
    nome: "Sabonete Dove",
    categoria: "Sabonetes",
    tipo: "Sabonete em barra",
    marca: "Dove",
    publico: "Unissex",
    preco: 15,
    quantidade: 50
  }
];


// 🔍 GET com filtros
app.get('/produtos', (req, res) => {
  let resultado = produtos;

  const { categoria, marca, publico, precoMin, precoMax } = req.query;

  if (categoria) {
    resultado = resultado.filter(p => p.categoria === categoria);
  }

  if (marca) {
    resultado = resultado.filter(p => p.marca === marca);
  }

  if (publico) {
    resultado = resultado.filter(p => p.publico === publico);
  }

  if (precoMin) {
    resultado = resultado.filter(p => p.preco >= Number(precoMin));
  }

  if (precoMax) {
    resultado = resultado.filter(p => p.preco <= Number(precoMax));
  }

  res.json(resultado);
});


// ➕ POST (criar produto)
app.post('/produtos', (req, res) => {
  const { nome, categoria, tipo, marca, publico, preco, quantidade } = req.body;

  if (!nome || !categoria || !marca) {
    return res.status(400).json({ erro: "Nome, categoria e marca são obrigatórios" });
  }

  const novo = {
    id: Date.now(),
    nome,
    categoria,
    tipo,
    marca,
    publico,
    preco,
    quantidade
  };

  produtos.push(novo);
  res.status(201).json(novo);
});


// ✏️ PUT (atualizar produto)
app.put('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }

  produtos[index] = { ...produtos[index], ...req.body };
  res.json(produtos[index]);
});


// ❌ DELETE (remover produto)
app.delete('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }

  const removido = produtos.splice(index, 1);
  res.json(removido[0]);
});


app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});