const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Armazenar pedidos em memória
let pedidos = [];
let proximoId = 1;

// Rota para servir HTML principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API - Obter todos os pedidos
app.get('/api/pedidos', (req, res) => {
  res.json(pedidos);
});

// API - Adicionar novo pedido
app.post('/api/pedidos', (req, res) => {
  const { cliente, descricao, valor, status } = req.body;

  if (!cliente || !descricao) {
    return res.status(400).json({ erro: 'Cliente e descrição são obrigatórios' });
  }

  const novoPedido = {
    id: proximoId++,
    cliente,
    descricao,
    valor: valor || 0,
    status: status || 'pendente',
    dataCriacao: new Date().toLocaleString('pt-BR')
  };

  pedidos.push(novoPedido);
  res.status(201).json(novoPedido);
});

// API - Atualizar pedido
app.put('/api/pedidos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { cliente, descricao, valor, status } = req.body;

  const pedido = pedidos.find(p => p.id === id);

  if (!pedido) {
    return res.status(404).json({ erro: 'Pedido não encontrado' });
  }

  if (cliente) pedido.cliente = cliente;
  if (descricao) pedido.descricao = descricao;
  if (valor !== undefined) pedido.valor = valor;
  if (status) pedido.status = status;

  res.json(pedido);
});

// API - Deletar pedido
app.delete('/api/pedidos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = pedidos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Pedido não encontrado' });
  }

  const pedidoDeletado = pedidos.splice(index, 1);
  res.json(pedidoDeletado[0]);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
