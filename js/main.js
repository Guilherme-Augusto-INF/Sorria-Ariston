/* ==========================================================================
   Sorria Ariston — Odontologia
   JavaScript vanilla
   ========================================================================== */

(function () {
  'use strict';

  // Detecta preferência de movimento reduzido
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // URL constante do WhatsApp
  const WHATSAPP_BASE = 'https://wa.me/5511996228315';
  const WHATSAPP_TEXTO = 'Olá Dra. Jordana Ribeiro, gostaria de agendar uma avaliação na Clínica Sorria Ariston.';

  // Gera hrefs de todos os links WhatsApp a partir da URL base
  const linksWhatsapp = document.querySelectorAll('a[href*="wa.me"], a[data-wa-texto]');
  linksWhatsapp.forEach(function (link) {
    if (link.hasAttribute('data-wa-texto')) {
      link.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(WHATSAPP_TEXTO);
    } else {
      link.href = WHATSAPP_BASE;
    }
  });

  // ------------------------------------------------------------------
  // 1. Menu mobile (hamburger)
  // ------------------------------------------------------------------
  const btnMenu = document.querySelector('.btn-menu-mobile');
  const menuMobile = document.querySelector('.menu-mobile');
  const linksMenu = document.querySelectorAll('.menu-lista li a');

  // Salva posição de scroll para restaurar ao fechar menu
  let scrollY = 0;

  if (btnMenu && menuMobile) {
    btnMenu.addEventListener('click', function () {
      const aberto = menuMobile.classList.contains('aberto');
      if (aberto) {
        fecharMenu();
      } else {
        abrirMenu();
      }
    });

    function abrirMenu() {
      menuMobile.classList.add('aberto');
      btnMenu.setAttribute('aria-expanded', 'true');
      btnMenu.setAttribute('aria-label', 'Fechar menu');
      // Salva posição de scroll e impede scroll do body
      scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    }

    function fecharMenu() {
      menuMobile.classList.remove('aberto');
      btnMenu.setAttribute('aria-expanded', 'false');
      btnMenu.setAttribute('aria-label', 'Abrir menu');
      // Restaura scroll
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollY);
    }

    // Fecha o menu ao clicar em um link
    linksMenu.forEach(function (link) {
      link.addEventListener('click', fecharMenu);
    });

    // Fecha o menu ao pressionar ESC
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuMobile.classList.contains('aberto')) {
        fecharMenu();
        btnMenu.focus();
      }
    });
  }

  // ------------------------------------------------------------------
  // 2. FAQ — accordion interativo
  // ------------------------------------------------------------------
  const botoesFaq = document.querySelectorAll('.pergunta-acordeao');

  botoesFaq.forEach(function (botao) {
    botao.addEventListener('click', function () {
      const expandido = botao.getAttribute('aria-expanded') === 'true';
      const idResposta = botao.getAttribute('aria-controls');
      const resposta = document.getElementById(idResposta);

      // Fecha todos os itens do accordion
      botoesFaq.forEach(function (outroBotao) {
        outroBotao.setAttribute('aria-expanded', 'false');
        const outroId = outroBotao.getAttribute('aria-controls');
        const outroResposta = document.getElementById(outroId);
        if (outroResposta) {
          outroResposta.setAttribute('hidden', '');
        }
      });

      // Abre o item clicado se estava fechado
      if (!expandido) {
        botao.setAttribute('aria-expanded', 'true');
        if (resposta) {
          resposta.removeAttribute('hidden');
        }
      }
    });
  });

  // ------------------------------------------------------------------
  // 3. Animação de fade-in no scroll (Intersection Observer)
  // ------------------------------------------------------------------
  const elementosAnimaveis = document.querySelectorAll('.animacao-entrada');

  if (prefersReducedMotion) {
    // Usuário prefere movimento reduzido: mostra elementos imediatamente
    elementosAnimaveis.forEach(function (el) {
      el.classList.add('visivel');
    });
  } else if (elementosAnimaveis.length > 0 && 'IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    elementosAnimaveis.forEach(function (el) {
      observador.observe(el);
    });
  }

  // ------------------------------------------------------------------
  // 4. Formulário de contato — envio real via WhatsApp (sem backend)
  // ------------------------------------------------------------------
  const formContato = document.getElementById('form-contato');

  if (formContato) {
    formContato.addEventListener('submit', function (event) {
      event.preventDefault();

      // Validar formulário antes de enviar
      if (!formContato.checkValidity()) {
        // Mensagem de feedback para campos obrigatórios inválidos
        var feedbackInvalid = formContato.querySelector('.feedback-formulario');
        if (feedbackInvalid) {
          feedbackInvalid.textContent = 'Por favor, preencha os campos obrigatórios.';
          feedbackInvalid.style.color = '#c0392b';
        }
        // Marca campos inválidos para feedback visual
        var invalidos = formContato.querySelectorAll(':invalid');
        invalidos.forEach(function (campo) {
          campo.classList.add('invalido');
        });
        return;
      }

      const feedback = formContato.querySelector('.feedback-formulario');

      // Monta a mensagem a partir dos campos preenchidos
      const nome = (formContato.querySelector('#nome').value || '').trim();
      const telefone = (formContato.querySelector('#telefone').value || '').trim();
      const email = (formContato.querySelector('#email').value || '').trim();
      const mensagem = (formContato.querySelector('#mensagem').value || '').trim();

      let texto = 'Olá Dra. Jordana Ribeiro, gostaria de agendar uma avaliação na Clínica Sorria Ariston.';
      texto += '\n\nNome: ' + nome;
      texto += '\nTelefone/WhatsApp: ' + telefone;
      if (email) texto += '\nE-mail: ' + email;
      if (mensagem) texto += '\n\nMensagem: ' + mensagem;

      const urlWhatsapp = WHATSAPP_BASE + '?text=' + encodeURIComponent(texto);

      // Feedback honesto: abre o WhatsApp; o envio é confirmado por lá
      if (feedback) {
        feedback.textContent = 'Abrimos o WhatsApp com sua mensagem. Basta confirmar o envio por lá.';
        feedback.style.color = 'var(--cor-primaria)';
      }

      window.open(urlWhatsapp, '_blank', 'noopener,noreferrer');
      formContato.reset();
    });
  }

  // ------------------------------------------------------------------
  // 5. Rolagem suave para âncoras (fallback para navegadores antigos)
  // ------------------------------------------------------------------
  // (Removido — CSS scroll-behavior: smooth já cuida da rolagem suave)

  // ------------------------------------------------------------------
  // 6. Marca itens animáveis nas seções principais
  // ------------------------------------------------------------------
  function marcarItensAnimaveis() {
    const secoes = document.querySelectorAll(
      'section.clinica, section.tratamentos, section.diferenciais, section.galeria, section.faq, section.localizacao'
    );
    secoes.forEach(function (secao) {
      const conteudo = secao.querySelector(
        '.clinica-conteudo, .grade-tratamentos, .grade-diferenciais, .grade-galeria, .accordion, .grade-localizacao'
      );
      if (conteudo) {
        conteudo.classList.add('animacao-entrada');
      }
    });
  }

  marcarItensAnimaveis();
})();