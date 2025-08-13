document.addEventListener('DOMContentLoaded', function() {

  // --- Controle do menu mobile lateral ---
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const closeButton = document.getElementById('closeMenu');
  const menuLinks = document.querySelectorAll('.mobile-menu-link');

  if (menuToggle && mobileMenu && menuOverlay && closeButton) {
    // Abrir menu
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      menuOverlay.classList.add('active');
      menuToggle.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    // Fechar menu
    function closeMenu() {
      mobileMenu.classList.remove('open');
      menuOverlay.classList.remove('active');
      menuToggle.classList.remove('open');
      document.body.style.overflow = '';
    }

    closeButton.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);

    // Fechar ao clicar em um link
    menuLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }


  // --- Filtro do Portfólio com Animação ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    let activeFilter = 'all'; // Estado inicial

    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        const newFilter = this.getAttribute('data-filter');
        if (newFilter === activeFilter) return; // Não faz nada se o filtro já estiver ativo
        activeFilter = newFilter;

        // --- Atualiza o estado do botão ---
        filterButtons.forEach(btn => {
          btn.classList.remove('active', 'bg-red-500', 'text-white');
          btn.classList.add('border', 'border-gray-700', 'text-gray-300');
        });
        this.classList.add('active', 'bg-red-500', 'text-white');
        this.classList.remove('border', 'border-gray-700', 'text-gray-300');

        // --- Animação de filtro ---
        // 1. Adiciona a classe 'hiding' para iniciar o fade-out
        portfolioItems.forEach(item => {
          if (!item.classList.contains('hiding')) {
            item.classList.add('hiding');
          }
        });

        // 2. Após a transição, ajusta o display e remove a classe 'hiding'
        setTimeout(() => {
          portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');
            if (activeFilter === 'all' || category === activeFilter) {
              item.style.display = 'block';
              // Força o navegador a aplicar o 'display' antes de animar a opacidade
              setTimeout(() => item.classList.remove('hiding'), 10);
            } else {
              item.style.display = 'none';
            }
          });
        }, 300); // Corresponde à duração da transição CSS
      });
    });
  }


  // --- Formulário de Contato para WhatsApp ---
  const whatsappForm = document.getElementById('whatsappForm');

  if (whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Número do WhatsApp do estúdio
      const whatsappNumber = '5511988888888';

      // Coletando os dados do formulário
      const name = encodeURIComponent(document.getElementById('name').value);
      const phone = encodeURIComponent(document.getElementById('phone').value);
      const tattooType = encodeURIComponent(document.getElementById('tattooType').value);
      const bodyPart = encodeURIComponent(document.getElementById('bodyPart').value);
      const size = encodeURIComponent(document.getElementById('size').value);
      const message = encodeURIComponent(document.getElementById('message').value);

      // Criando a mensagem formatada
      const formattedMessage = `
*NOVA CONSULTA PARA TATUAGEM*%0A%0A
*Nome:* ${name}%0A
*WhatsApp:* ${phone}%0A%0A
*Detalhes da Tatuagem:*%0A
- *Tipo:* ${tattooType}%0A
- *Local no corpo:* ${bodyPart}%0A
- *Tamanho aproximado:* ${size}%0A%0A
*Ideia/Descrição:*%0A${message}%0A%0A
_Esta mensagem foi enviada através do site INK DISTRICT_
      `.trim();

      // Gerando o link do WhatsApp
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${formattedMessage}`;

      // Abrindo o WhatsApp
      window.open(whatsappUrl, '_blank');
    });
  }

});
