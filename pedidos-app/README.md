# 📋 Sistema de Anotação de Pedidos

Aplicação Node.js com interface HTML moderna para gerenciar e anotar pedidos de forma simples e eficiente.

## 🚀 Início Rápido

### Pré-requisitos
- Node.js (v12 ou superior)
- npm

### Instalação

```bash
cd pedidos-app
npm install
```

### Executar a Aplicação

```bash
npm start
```

A aplicação estará disponível em: **http://localhost:3001**

## 📁 Estrutura do Projeto

```
pedidos-app/
├── server.js              # Servidor Express principal
├── package.json           # Dependências do projeto
├── README.md              # Este arquivo
└── public/
    ├── index.html         # Interface HTML
    ├── styles.css         # Estilos CSS
    └── app.js             # Lógica JavaScript (Frontend)
```

## 🎨 Características

### Interface do Usuário
- ✨ Design moderno com gradiente roxo
- 📱 Interface responsiva (mobile, tablet, desktop)
- 🎯 Formulário intuitivo para criar pedidos
- 📊 Visualização em cartões dos pedidos
- 🔍 Filtros por status
- ⚡ Atualizações em tempo real

### Funcionalidades Principais
- **Criar Pedidos**: Adicione novos pedidos com cliente, descrição, valor e status
- **Listar Pedidos**: Visualize todos os pedidos cadastrados
- **Filtrar por Status**: Organize pedidos por status
- **Atualizar Status**: Mude o status do pedido de forma rápida
- **Deletar Pedidos**: Remova pedidos com confirmação
- **Contador**: Acompanhe o total de pedidos por categoria

## 📋 Campos do Pedido

| Campo | Tipo | Descrição | Obrigatório |
|-------|------|-----------|-------------|
| Cliente | Texto | Nome do cliente | ✅ Sim |
| Descrição | Texto | Detalhes do pedido | ✅ Sim |
| Valor | Número | Valor em R$ | ❌ Não (padrão: 0) |
| Status | Seleção | Estado do pedido | ✅ Sim |
| Data Criação | Data | Momento do cadastro | Automático |

## 🏷️ Status Disponíveis

- **Pendente** - Pedido recém criado, aguardando processamento
- **Em Preparação** - Pedido em estágio de preparação
- **Pronto** - Pedido finalizado e pronto para entrega
- **Entregue** - Pedido foi entregue ao cliente
- **Cancelado** - Pedido foi cancelado

## 🔌 API REST

### Endpoints

#### 1. Listar Todos os Pedidos
```http
GET /api/pedidos
```

**Resposta (200):**
```json
[
  {
    "id": 1,
    "cliente": "João Silva",
    "descricao": "Pedido de teste",
    "valor": 150.00,
    "status": "pendente",
    "dataCriacao": "12/03/2026 10:30:45"
  }
]
```

#### 2. Criar Novo Pedido
```http
POST /api/pedidos
Content-Type: application/json

{
  "cliente": "João Silva",
  "descricao": "Pedido de teste",
  "valor": 150.00,
  "status": "pendente"
}
```

**Resposta (201):**
```json
{
  "id": 1,
  "cliente": "João Silva",
  "descricao": "Pedido de teste",
  "valor": 150.00,
  "status": "pendente",
  "dataCriacao": "12/03/2026 10:30:45"
}
```

**Erros (400):**
```json
{
  "erro": "Cliente e descrição são obrigatórios"
}
```

#### 3. Atualizar Pedido
```http
PUT /api/pedidos/:id
Content-Type: application/json

{
  "cliente": "João Silva",
  "descricao": "Pedido atualizado",
  "valor": 200.00,
  "status": "em-preparacao"
}
```

**Resposta (200):**
```json
{
  "id": 1,
  "cliente": "João Silva",
  "descricao": "Pedido atualizado",
  "valor": 200.00,
  "status": "em-preparacao",
  "dataCriacao": "12/03/2026 10:30:45"
}
```

**Erros:**
- `404` - Pedido não encontrado

#### 4. Deletar Pedido
```http
DELETE /api/pedidos/:id
```

**Resposta (200):**
```json
{
  "id": 1,
  "cliente": "João Silva",
  "descricao": "Pedido de teste",
  "valor": 150.00,
  "status": "pendente",
  "dataCriacao": "12/03/2026 10:30:45"
}
```

**Erros:**
- `404` - Pedido não encontrado

## 🛠️ Tecnologias Utilizadas

### Backend
- **Express.js** (v4.18.2) - Framework web minimalista
- **Body-Parser** (v1.20.2) - Middleware para parsing de requisições
- **Node.js** - Runtime JavaScript

### Frontend
- **HTML5** - Estrutura das páginas
- **CSS3** - Estilos com Flexbox e Grid
- **Vanilla JavaScript** - Lógica interativa sem dependências

## 📦 Dependências

```json
{
  "express": "^4.18.2",
  "body-parser": "^1.20.2"
}
```

## 🔧 Configuração

### Porta
Por padrão, a aplicação roda na **porta 3001**. Para alterar:

Edite o arquivo `server.js`:
```javascript
const PORT = 3001; // Altere este valor
```

### Armazenamento
Atualmente, os pedidos são armazenados em **memória** (não persistem após reiniciar).

Para implementar persistência, considere:
- **SQLite** - Para banco de dados embedded
- **MongoDB** - Para NoSQL
- **PostgreSQL/MySQL** - Para SQL tradicional

## 🎯 Como Usar

### 1. Adicionar um Pedido
1. Preencha os campos do formulário na seção "Novo Pedido"
2. Clique em "Adicionar Pedido"
3. O pedido aparecerá na lista abaixo

### 2. Filtrar Pedidos
- Use os botões de filtro para visualizar pedidos por status
- Clique em "Todos" para voltar à visão completa

### 3. Atualizar Status
- Selecione um novo status no dropdown de cada cartão
- A mudança é aplicada imediatamente

### 4. Deletar Pedido
- Clique no botão "🗑️ Deletar"
- Confirme a ação na caixa de diálogo
- O pedido será removido da lista

## 🎨 Personalização

### Alterar Cores
Edite `public/styles.css`:
```css
/* Cores principais */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adicionar Novos Status
1. Edite `public/index.html` - adicione option no select
2. Edite `public/styles.css` - adicione classe `.status-seu-status`
3. Edite `server.js` - se houver validação específica

## 🚨 Tratamento de Erros

A aplicação fornece feedback visual através de notificações:
- ✅ **Verde** - Ação realizada com sucesso
- ❌ **Vermelho** - Erro na operação

Todos os erros são registrados no console do navegador para debugging.

## 📊 Exemplo de Uso via cURL

### Criar pedido
```bash
curl -X POST http://localhost:3001/api/pedidos \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "João Silva",
    "descricao": "Pedido de teste",
    "valor": 150.00,
    "status": "pendente"
  }'
```

### Listar pedidos
```bash
curl http://localhost:3001/api/pedidos
```

### Atualizar pedido
```bash
curl -X PUT http://localhost:3001/api/pedidos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "pronto"
  }'
```

### Deletar pedido
```bash
curl -X DELETE http://localhost:3001/api/pedidos/1
```

## 📝 Notas Importantes

- **Dados em Memória**: Os pedidos são armazenados apenas em tempo de execução. Ao reiniciar o servidor, todos os dados são perdidos.
- **Validação**: Cliente e descrição são obrigatórios. Valor assume 0 se não informado.
- **Responsividade**: A interface se adapta automaticamente a diferentes tamanhos de tela.
- **Performance**: Para aplicações em produção com muitos dados, considere usar um banco de dados.

## 🐛 Troubleshooting

### Porta 3001 já está em uso
```bash
# Encontre o processo usando a porta
lsof -i :3001

# Mate o processo (Linux/Mac)
kill -9 <PID>
```

### Dependências não instaladas
```bash
rm -rf node_modules package-lock.json
npm install
```

### Servidor não inicia
- Verifique se Node.js está instalado: `node --version`
- Verifique se npm está instalado: `npm --version`
- Veja os logs no console

## 📚 Recursos Adicionais

- [Documentação Express.js](https://expressjs.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Node.js Documentation](https://nodejs.org/docs/)

## 📄 Licença

MIT License - Sinta-se livre para usar, modificar e distribuir.

## 👨‍💻 Autor

Criado em 12 de março de 2026

---

**Desenvolvido com ❤️ como uma solução simples para gerenciar pedidos**
