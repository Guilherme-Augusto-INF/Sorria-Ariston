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

    function fecharMenu(restaurar) {
      menuMobile.classList.remove('aberto');
      btnMenu.setAttribute('aria-expanded', 'false');
      btnMenu.setAttribute('aria-label', 'Abrir menu');
      // Restaura scroll (exceto quando vamos navegar para uma seção)
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (restaurar !== false) {
        window.scrollTo(0, scrollY);
      }
    }

    // Navegação interna com URL limpa (sem fragmento) + fecha menu mobile.
    // Delegação: cobre todos os links internos da página (menu, logo, etc.).
    document.addEventListener('click', function (event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      // Preserva o skip-link (acessibilidade: move o foco para o conteúdo)
      if (link.classList.contains('skip-link')) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      if (menuMobile.classList.contains('aberto')) {
        fecharMenu(false);
      }
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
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
  // Marca os itens animáveis ANTES de criar o observador, para que ele
  // realmente observe os elementos (senão ficam invisíveis para sempre).
  marcarItensAnimaveis();

  const elementosAnimaveis = document.querySelectorAll('.animacao-entrada');

  function revelarElemento(el) {
    el.classList.add('visivel');
  }

  // Fallback de segurança: revela tudo que já está na tela ou acima da
  // dobra, para que nenhuma seção fique invisível se o observer falhar.
  function revelarAcimaDaDobra() {
    const limite = window.innerHeight;
    elementosAnimaveis.forEach(function (el) {
      if (el.getBoundingClientRect().top < limite) {
        revelarElemento(el);
      }
    });
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    // Sem suporte ou movimento reduzido: mostra tudo imediatamente.
    elementosAnimaveis.forEach(revelarElemento);
  } else {
    try {
      const observador = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
              revelarElemento(entrada.target);
              observador.unobserve(entrada.target);
            }
          });
        },
        {
          threshold: 0.01,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      elementosAnimaveis.forEach(function (el) {
        observador.observe(el);
      });
    } catch (e) {
      // Se o observer falhar por qualquer motivo, mostra tudo.
      elementosAnimaveis.forEach(revelarElemento);
    }

    // Garantias extras: revela ao carregar, rolar, redimensionar ou
    // navegar por âncora (ex.: clique no item "Tratamentos" do menu).
    window.addEventListener('scroll', revelarAcimaDaDobra, { passive: true });
    window.addEventListener('resize', revelarAcimaDaDobra);
    window.addEventListener('load', revelarAcimaDaDobra);
    window.addEventListener('pageshow', revelarAcimaDaDobra);
    window.addEventListener('hashchange', function () {
      window.setTimeout(revelarAcimaDaDobra, 60);
    });
    revelarAcimaDaDobra();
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

  // ------------------------------------------------------------------
  // 7. Alternância de tema (claro/escuro) com persistência
  // ------------------------------------------------------------------
  var btnTema = document.querySelector('.btn-tema');
  var raiz = document.documentElement;
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function temaAtual() {
    return raiz.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function atualizarBotaoTema(tema) {
    if (!btnTema) return;
    var escuro = tema === 'dark';
    btnTema.setAttribute('aria-label', escuro ? 'Ativar modo claro' : 'Ativar modo escuro');
    btnTema.setAttribute('title', escuro ? 'Alternar para modo claro' : 'Alternar para modo escuro');
    btnTema.setAttribute('aria-pressed', escuro ? 'true' : 'false');
  }

  function aplicarTema(tema, persistir) {
    if (tema === 'dark') {
      raiz.setAttribute('data-theme', 'dark');
    } else {
      raiz.removeAttribute('data-theme');
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', tema === 'dark' ? '#110505' : '#2E5E4E');
    }
    if (persistir) {
      try { localStorage.setItem('tema', tema); } catch (e) { /* sem armazenamento */ }
    }
    atualizarBotaoTema(tema);
  }

  if (btnTema) {
    atualizarBotaoTema(temaAtual());
    btnTema.addEventListener('click', function () {
      aplicarTema(temaAtual() === 'dark' ? 'light' : 'dark', true);
    });
  }
})();