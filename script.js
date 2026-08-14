// Funcionalidades gerais do site Pokémon

// Carrinho de compras
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// Atualiza contador do carrinho
function atualizarContadorCarrinho() {
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const contador = document.getElementById('contador-carrinho');
    if (contador) {
        contador.textContent = totalItens;
        contador.style.display = totalItens > 0 ? 'block' : 'none';
        // Efeito de pulso ao atualizar
        contador.style.animation = 'pulse 0.5s ease-out';
        setTimeout(() => {
            contador.style.animation = '';
        }, 500);
    }
}

// Manipulação dos botões de compra
document.addEventListener('DOMContentLoaded', function() {
    
    // Criar elemento de contador se não existir
    if (!document.getElementById('contador-carrinho')) {
        const nav = document.querySelector('nav');
        if (nav) {
            const contador = document.createElement('span');
            contador.id = 'contador-carrinho';
            contador.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #FF6B6B;
                color: white;
                border-radius: 50%;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 16px;
                z-index: 1000;
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            `;
            document.body.appendChild(contador);
        }
    }
    
    // Tratamento dos botões "Comprar"
    const botaosCompra = document.querySelectorAll('.btn-compra');
    
    botaosCompra.forEach((botao, index) => {
        botao.style.cursor = 'pointer';
        botao.style.transition = 'all 0.3s ease';
        botao.dataset.produtoId = index;
        
        botao.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(255, 107, 107, 0.4)';
        });
        
        botao.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        botao.addEventListener('click', function(e) {
            const card = this.parentElement;
            const nomeProduto = card.querySelector('h3').textContent;
            const preco = card.querySelector('.preco').textContent;
            const precoNumerico = parseFloat(preco.replace('R$ ', '').replace(',', '.'));
            
            // Efeito de ripple
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: white;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                animation: ripple-anim 0.6s ease-out;
                pointer-events: none;
            `;
            
            // Adiciona o produto ao carrinho
            const produtoExistente = carrinho.find(item => item.nome === nomeProduto);
            if (produtoExistente) {
                produtoExistente.quantidade++;
            } else {
                carrinho.push({
                    nome: nomeProduto,
                    preco: precoNumerico,
                    quantidade: 1
                });
            }
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
            
            // Animação do botão
            const botaoAnterior = this.textContent;
            this.textContent = '✓ Adicionado!';
            this.style.backgroundColor = '#4CAF50';
            this.style.color = 'white';
            this.disabled = true;
            
            // Animação de flutuação do texto
            const textoFlutuante = document.createElement('div');
            textoFlutuante.textContent = '+1 ' + nomeProduto;
            textoFlutuante.style.cssText = `
                position: fixed;
                left: ${e.pageX}px;
                top: ${e.pageY}px;
                color: #4CAF50;
                font-weight: bold;
                pointer-events: none;
                z-index: 999;
                animation: flutuante 1.5s ease-out forwards;
            `;
            document.body.appendChild(textoFlutuante);
            
            // Atualiza o contador
            atualizarContadorCarrinho();
            
            // Mostra notificação
            mostrarNotificacao(nomeProduto + ' adicionado ao carrinho!', preco);
            
            setTimeout(() => {
                this.textContent = 'Comprar';
                this.style.backgroundColor = '';
                this.style.color = '';
                this.disabled = false;
            }, 2000);
            
            // Remove o texto flutuante
            setTimeout(() => textoFlutuante.remove(), 1500);
        });
    });
    
    // Função para mostrar notificação
    function mostrarNotificacao(titulo, preco) {
        const notificacao = document.createElement('div');
        notificacao.style.cssText = `
            position: fixed;
            top: 60px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 999;
            animation: slideIn 0.5s ease-out;
            font-weight: bold;
        `;
        notificacao.innerHTML = `
            <div>✅ ${titulo}</div>
            <div style="font-size: 12px; margin-top: 5px;">${preco}</div>
        `;
        document.body.appendChild(notificacao);
        
        setTimeout(() => {
            notificacao.style.animation = 'slideOut 0.5s ease-out forwards';
            setTimeout(() => notificacao.remove(), 500);
        }, 2500);
    }
    
    // Atualiza contador ao carregar
    atualizarContadorCarrinho();
    
    // Tratamento do formulário de contato
    const formulario = document.querySelector('form');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const mensagem = this.querySelector('textarea').value;
            
            // Validação básica
            if (!nome.trim() || !email.trim() || !mensagem.trim()) {
                alert('Por favor, preencha todos os campos!');
                return;
            }
            
            // Validação de email
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(email)) {
                alert('Por favor, insira um email válido!');
                return;
            }
            
            // Simula envio de mensagem
            alert(`Mensagem enviada com sucesso!\n\nNome: ${nome}\nEmail: ${email}\nMensagem: ${mensagem}\n\nObrigado por entrar em contato com a Pokeloja!`);
            
            // Limpa o formulário
            this.reset();
        });
    }
    
    // Efeito hover nos produtos
    const cardsProdutos = document.querySelectorAll('.card-produto');
    
    cardsProdutos.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});
