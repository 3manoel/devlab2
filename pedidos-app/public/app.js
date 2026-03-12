// Estado da aplicação
let pedidosFiltrados = [];
let filtroAtual = 'todos';

// Elementos do DOM
const formPedido = document.getElementById('formPedido');
const pedidosList = document.getElementById('pedidosList');
const botoesFilter = document.querySelectorAll('.btn-filter');
const contador = document.getElementById('contador');

// Event Listeners
formPedido.addEventListener('submit', adicionarPedido);
botoesFilter.forEach(btn => {
  btn.addEventListener('click', () => aplicarFiltro(btn.dataset.filter));
});

// Carregar pedidos ao iniciar
document.addEventListener('DOMContentLoaded', () => {
  carregarPedidos();
});

// Função para carregar pedidos do servidor
async function carregarPedidos() {
  try {
    const response = await fetch('/api/pedidos');
    const pedidos = await response.json();
    pedidosFiltrados = pedidos;
    renderizarPedidos();
    atualizarContador();
  } catch (error) {
    console.error('Erro ao carregar pedidos:', error);
    mostrarAviso('Erro ao carregar pedidos');
  }
}

// Função para adicionar novo pedido
async function adicionarPedido(e) {
  e.preventDefault();

  const formData = new FormData(formPedido);
  const novoPedido = {
    cliente: formData.get('cliente'),
    descricao: formData.get('descricao'),
    valor: parseFloat(formData.get('valor')) || 0,
    status: formData.get('status')
  };

  try {
    const response = await fetch('/api/pedidos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(novoPedido)
    });

    if (response.ok) {
      formPedido.reset();
      carregarPedidos();
      mostrarAviso('Pedido adicionado com sucesso!', 'sucesso');
    } else {
      mostrarAviso('Erro ao adicionar pedido');
    }
  } catch (error) {
    console.error('Erro ao adicionar pedido:', error);
    mostrarAviso('Erro ao conexão com servidor');
  }
}

// Função para deletar pedido
async function deletarPedido(id) {
  if (!confirm('Tem certeza que deseja deletar este pedido?')) {
    return;
  }

  try {
    const response = await fetch(`/api/pedidos/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      carregarPedidos();
      mostrarAviso('Pedido deletado com sucesso!', 'sucesso');
    } else {
      mostrarAviso('Erro ao deletar pedido');
    }
  } catch (error) {
    console.error('Erro ao deletar pedido:', error);
    mostrarAviso('Erro na conexão com servidor');
  }
}

// Função para atualizar status do pedido
async function atualizarStatus(id, novoStatus) {
  try {
    const response = await fetch(`/api/pedidos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: novoStatus })
    });

    if (response.ok) {
      carregarPedidos();
      mostrarAviso('Status atualizado!', 'sucesso');
    } else {
      mostrarAviso('Erro ao atualizar status');
    }
  } catch (error) {
    console.error('Erro ao atualizar status:', error);
    mostrarAviso('Erro na conexão com servidor');
  }
}

// Função para aplicar filtro
function aplicarFiltro(filtro) {
  filtroAtual = filtro;

  botoesFilter.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  carregarPedidos();
}

// Função para renderizar pedidos
function renderizarPedidos() {
  const pedidosParaMostrar = filtroAtual === 'todos'
    ? pedidosFiltrados
    : pedidosFiltrados.filter(p => p.status === filtroAtual);

  if (pedidosParaMostrar.length === 0) {
    pedidosList.innerHTML = '<p class="empty-message">Nenhum pedido encontrado</p>';
    return;
  }

  pedidosList.innerHTML = pedidosParaMostrar.map(pedido => `
    <div class="pedido-card">
      <h3>
        ${pedido.cliente}
        <span class="pedido-id">#${pedido.id}</span>
      </h3>
      
      <div class="pedido-info">
        <div class="pedido-info-item">
          <span class="pedido-label">Descrição:</span>
          <span class="pedido-value">${pedido.descricao}</span>
        </div>
        
        <div class="pedido-info-item">
          <span class="pedido-label">Valor:</span>
          <span class="pedido-value">R$ ${pedido.valor.toFixed(2)}</span>
        </div>
        
        <div class="pedido-info-item">
          <span class="pedido-label">Data:</span>
          <span class="pedido-value">${pedido.dataCriacao}</span>
        </div>
        
        <div class="pedido-info-item">
          <span class="status-badge status-${pedido.status}">${pedido.status.toUpperCase()}</span>
        </div>
      </div>

      <div style="margin-top: 12px; border-top: 1px solid #f0f0f0; padding-top: 12px;">
        <label style="font-weight: 600; color: #666; display: block; margin-bottom: 8px;">Alterar Status:</label>
        <select onchange="atualizarStatus(${pedido.id}, this.value)" style="width: 100%; padding: 8px; border: 1px solid #e0e0e0; border-radius: 4px;">
          <option value="pendente" ${pedido.status === 'pendente' ? 'selected' : ''}>Pendente</option>
          <option value="em-preparacao" ${pedido.status === 'em-preparacao' ? 'selected' : ''}>Em Preparação</option>
          <option value="pronto" ${pedido.status === 'pronto' ? 'selected' : ''}>Pronto</option>
          <option value="entregue" ${pedido.status === 'entregue' ? 'selected' : ''}>Entregue</option>
          <option value="cancelado" ${pedido.status === 'cancelado' ? 'selected' : ''}>Cancelado</option>
        </select>
      </div>

      <div class="pedido-actions">
        <button class="btn-action btn-delete" onclick="deletarPedido(${pedido.id})">🗑️ Deletar</button>
      </div>
    </div>
  `).join('');
}

// Função para atualizar contador
function atualizarContador() {
  const total = pedidosFiltrados.length;
  contador.textContent = `(${total})`;
}

// Função para mostrar aviso
function mostrarAviso(mensagem, tipo = 'erro') {
  const aviso = document.createElement('div');
  aviso.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 5px;
    color: white;
    font-weight: 600;
    z-index: 9999;
    animation: slideIn 0.3s ease-out;
    ${tipo === 'sucesso' ? 'background: #28a745;' : 'background: #dc3545;'}
  `;
  aviso.textContent = mensagem;
  document.body.appendChild(aviso);

  setTimeout(() => {
    aviso.style.animation = 'slideOut 0.3s ease-out forwards';
    setTimeout(() => aviso.remove(), 300);
  }, 3000);
}

// Adicionar animações CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
