document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    const overlay = document.querySelector('.overlay');
    const body = document.body;
    
    // Função para fechar todos os cards expandidos
    function fecharTodosCards() {
        cards.forEach(c => {
            c.classList.remove('expandido');
        });
        overlay.classList.remove('ativo');
        body.classList.remove('card-expandido');
    }
    
    // Abrir card ao clicar
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Se clicou no botão fechar, não abre
            if (e.target.closest('.fechar-card')) {
                e.stopPropagation();
                return;
            }
            
            const isExpanded = this.classList.contains('expandido');
            
            // Se já está expandido, não faz nada (a não ser que clique fora)
            if (isExpanded) {
                return;
            }
            
            // Fecha qualquer outro card aberto
            fecharTodosCards();
            
            // Expande este card
            this.classList.add('expandido');
            overlay.classList.add('ativo');
            body.classList.add('card-expandido');
            
            // Previne scroll do body
            body.style.overflow = 'hidden';
        });
        
        // Botão fechar dentro do card
        const btnFechar = card.querySelector('.fechar-card');
        if (btnFechar) {
            btnFechar.addEventListener('click', function(e) {
                e.stopPropagation();
                fecharTodosCards();
                body.style.overflow = '';
            });
        }
    });
    
    // Fechar ao clicar no overlay
    overlay.addEventListener('click', function() {
        fecharTodosCards();
        body.style.overflow = '';
    });
    
    // Fechar com tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            fecharTodosCards();
            body.style.overflow = '';
        }
    });
});