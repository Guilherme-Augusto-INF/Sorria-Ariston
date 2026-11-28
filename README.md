# Sorria Ariston — Odontologia, Dra. Jordana Ribeiro

Site institucional profissional para clínica odontológica em Carapicuíba/SP.

**Publicação:** https://sorriaariston.pages.dev (Cloudflare Pages, URL temporária)

## Estrutura do projeto

```
sorria-ariston/
├── planejamento/
│   ├── PRD.md
│   ├── DESIGN.md
│   ├── ESTRUTURA.md
│   └── CONTEUDO.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── google87f94d9d56cacf74.html
├── sitemap.xml
├── robots.txt
└── README.md
```

## Tecnologias

- HTML5 semântico
- CSS3 com variáveis CSS (sem frameworks)
- JavaScript vanilla (sem jQuery, React, Vue, Bootstrap, etc.)
- Fontes auto-hospedadas (Playfair Display, Lora, Inter) com `font-display: swap`
- Dados estruturados Schema.org (LocalBusiness / Dentist)
- Open Graph, sitemap.xml, robots.txt, canonical

## Funcionalidades

- Header fixo com navegação, logo e CTAs de WhatsApp/telefone
- Menu mobile (hamburger) com fechamento por ESC e clique em link
- Hero com chamada para agendamento
- Seção "A Clínica" com apresentação da Dra. Jordana Ribeiro
- Seção "Tratamentos" com cards dos 5 grupos reais de procedimentos
- Seção "Tratamentos Infantis" com 4 cards (odontopediatria, ortodontia infantil, cáries/alterações, alinhadores e aparelhos)
- Seção "Diferenciais"
- Galeria com fotografias reais da clínica (fachada, recepção e Dra. Jordana Ribeiro)
- FAQ interativo tipo accordion
- Localização com endereço, telefones, WhatsApp, Instagram, horários e formulário de contato que compõe a mensagem e abre o WhatsApp da clínica (envio real, sem backend)
- CTA final com WhatsApp e telefone
- Footer com contato, redes sociais e horários
- Animações de fade-in no scroll
- Rolagem suave para âncoras
- Acessibilidade WCAG 2.1 AA (foco visível, link pular conteúdo, ARIA, contraste)
- SEO completo (title, meta description, headings hierárquicos, Open Graph, sitemap, robots.txt, canonical, JSON-LD)
- Verificação do Google Search Console (google87f94d9d56cacf74.html)

## Paleta de cores

- Primário: #2E5E4E (verde-sálvia)
- Secundário: #5E8E7E
- Claro: #E3EFE9
- Fundo: #F7F5F1 (bege claro)
- Branco: #FFFFFF
- Texto: #4A4A4A
- Texto suave: #595959
- Destaque: #C9A227 (dourado discreto)

## Conteúdo

Todos os textos (endereço, telefones, WhatsApp, Instagram, horários, serviços, diferenciais e FAQ) estão preenchidos conforme especificado no `planejamento/CONTEUDO.md`.

## Imagens

A galeria utiliza as fotografias reais já disponíveis no projeto: fachada (`entrada.webp`), recepção (`recepcao.webp`), consultório (`consultório.webp`), Dra. Jordana Ribeiro (`dra-jordana-ribeiro.webp`), área kids (`area kids.webp`) e ambiente interno (`area interna.webp`). A foto de atendimento odontológico ainda não foi fornecida; o item correspondente fica oculto até que a imagem autorizada seja adicionada em `images/`.

## Observações importantes

- Não inventar depoimentos, avaliações, credenciais ou fotografias como reais da clínica.
- Conformidade CFO/CRO-SP: sem promessas de resultados clínicos.
- O formulário de contato compõe uma mensagem com os campos preenchidos e abre o WhatsApp da clínica (envio real, sem backend). Para receber mensagens por e-mail/painel próprio, integrar com um serviço de formulários (ex.: Web3Forms) ou backend.
- URL atual de publicação: `https://sorriaariston.pages.dev` (temporária, via Cloudflare Pages). Ao comprar o domínio definitivo, atualizar `index.html` (canonical e Open Graph), `sitemap.xml` e `robots.txt`.

## Como executar

Abra o arquivo `index.html` em qualquer navegador moderno. Não requer build, servidor local ou dependências externas (fontes auto-hospedadas em `fonts/`).