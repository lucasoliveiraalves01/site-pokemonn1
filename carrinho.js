// Gerenciamento do carrinho de compras

document.addEventListener('DOMContentLoaded', function() {
    carregarCarrinho();
});

function carregarCarrinho() {
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];
    const itensCarro = document.getElementById('itens-carrinho');
    const carrinhoVazio = document.getElementById('carrinho-vazio');
    const carrinhoConteudo = document.getElementById('carrinho-conteudo');
    
    // Limpa tabela
    itensCarro.innerHTML = '';
    
    if (carrinhoData.length === 0) {
        carrinhoVazio.style.display = 'block';
        carrinhoConteudo.style.display = 'none';
        return;
    }
    
    carrinhoVazio.style.display = 'none';
    carrinhoConteudo.style.display = 'block';
    
    let subtotal = 0;
    
    carrinhoData.forEach((item, index) => {
        const total = item.preco * item.quantidade;
        subtotal += total;
        
        const linha = document.createElement('tr');
        linha.className = 'linha-item';
        linha.innerHTML = `
            <td class="produto-nome">${item.nome}</td>
            <td class="produto-preco">R$ ${item.preco.toFixed(2).replace('.', ',')}</td>
            <td class="produto-quantidade">
                <div class="quantidade-control">
                    <button class="btn-qtd" onclick="alterarQuantidade(${index}, -1)">−</button>
                    <input type="number" value="${item.quantidade}" min="1" onchange="alterarQuantidadeInput(${index}, this.value)">
                    <button class="btn-qtd" onclick="alterarQuantidade(${index}, 1)">+</button>
                </div>
            </td>
            <td class="produto-total">R$ ${total.toFixed(2).replace('.', ',')}</td>
            <td class="produto-acao">
                <button class="btn-remover" onclick="removerDoCarrinho(${index})">🗑️</button>
            </td>
        `;
        itensCarro.appendChild(linha);
    });
    
    // Atualiza totais
    const subtotalFormatado = subtotal.toFixed(2).replace('.', ',');
    document.getElementById('subtotal').textContent = `R$ ${subtotalFormatado}`;
    document.getElementById('total').textContent = `R$ ${subtotalFormatado}`;
    
    // Event listeners
    const btnLimpar = document.getElementById('limpar-carrinho');
    const btnFinalizar = document.getElementById('finalizar-compra');
    
    if (btnLimpar) {
        btnLimpar.addEventListener('click', limparCarrinho);
    }
    
    if (btnFinalizar) {
        btnFinalizar.addEventListener('click', finalizarCompra);
    }
}

function alterarQuantidade(index, mudanca) {
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];
    
    if (carrinhoData[index]) {
        carrinhoData[index].quantidade += mudanca;
        
        if (carrinhoData[index].quantidade <= 0) {
            carrinhoData.splice(index, 1);
        }
        
        localStorage.setItem('carrinho', JSON.stringify(carrinhoData));
        carregarCarrinho();
    }
}

function alterarQuantidadeInput(index, novaQuantidade) {
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];
    const qtd = parseInt(novaQuantidade) || 1;
    
    if (qtd <= 0) {
        carrinhoData.splice(index, 1);
    } else {
        carrinhoData[index].quantidade = qtd;
    }
    
    localStorage.setItem('carrinho', JSON.stringify(carrinhoData));
    carregarCarrinho();
}

function removerDoCarrinho(index) {
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];
    const nomeProduto = carrinhoData[index].nome;
    
    if (confirm(`Tem certeza que deseja remover "${nomeProduto}" do carrinho?`)) {
        carrinhoData.splice(index, 1);
        localStorage.setItem('carrinho', JSON.stringify(carrinhoData));
        
        // Mostra notificação
        mostrarNotificacaoRemocao(nomeProduto);
        
        // Atualiza contador
        const totalItens = carrinhoData.reduce((total, item) => total + item.quantidade, 0);
        const contador = document.getElementById('contador-carrinho');
        if (contador) {
            contador.textContent = totalItens;
            contador.style.display = totalItens > 0 ? 'block' : 'none';
        }
        
        carregarCarrinho();
    }
}

function mostrarNotificacaoRemocao(nomeProduto) {
    const notificacao = document.createElement('div');
    notificacao.style.cssText = `
        position: fixed;
        top: 60px;
        right: 20px;
        background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 999;
        animation: slideIn 0.5s ease-out;
        font-weight: bold;
    `;
    notificacao.innerHTML = `
        <div>🗑️ ${nomeProduto} removido do carrinho</div>
    `;
    document.body.appendChild(notificacao);
    
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.5s ease-out forwards';
        setTimeout(() => notificacao.remove(), 500);
    }, 2000);
}

function limparCarrinho() {
    if (confirm('Tem certeza que deseja limpar todo o carrinho?')) {
        localStorage.removeItem('carrinho');
        
        // Atualiza contador
        const contador = document.getElementById('contador-carrinho');
        if (contador) {
            contador.textContent = '0';
            contador.style.display = 'none';
        }
        
        carregarCarrinho();
        
        // Mostra notificação
        const notificacao = document.createElement('div');
        notificacao.style.cssText = `
            position: fixed;
            top: 60px;
            right: 20px;
            background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 999;
            animation: slideIn 0.5s ease-out;
            font-weight: bold;
        `;
        notificacao.textContent = '🗑️ Carrinho limpo';
        document.body.appendChild(notificacao);
        
        setTimeout(() => {
            notificacao.style.animation = 'slideOut 0.5s ease-out forwards';
            setTimeout(() => notificacao.remove(), 500);
        }, 2000);
    }
}

function finalizarCompra() {
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];
    
    if (carrinhoData.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    const totalItens = carrinhoData.reduce((total, item) => total + item.quantidade, 0);
    const subtotal = carrinhoData.reduce((total, item) => total + (item.preco * item.quantidade), 0);
    
    const listaCompra = carrinhoData.map(item => 
        `• ${item.nome} (x${item.quantidade}) - R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}`
    ).join('\n');
    
    alert(
        `🎉 COMPRA FINALIZADA COM SUCESSO!\n\n` +
        `Total de itens: ${totalItens}\n` +
        `Total: R$ ${subtotal.toFixed(2).replace('.', ',')}\n\n` +
        `Itens:\n${listaCompra}\n\n` +
        `Obrigado por comprar na Pokeloja!\n` +
        `Acompanhe seu pedido em breve.`
    );
    
    // Limpa o carrinho
    localStorage.removeItem('carrinho');
    
    // Atualiza contador
    const contador = document.getElementById('contador-carrinho');
    if (contador) {
        contador.textContent = '0';
        contador.style.display = 'none';
    }
    
    carregarCarrinho();
}
