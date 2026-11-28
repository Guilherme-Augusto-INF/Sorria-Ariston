# Relatório de Otimização de Performance — Sorria Ariston

Data: 27/11/2026
Origem: PageSpeed Insights (desktop) — relatório `ydku68lbp7xyvpg8y7ekwn`

## Situação inicial (PageSpeed desktop)

| Métrica | Valor inicial | Observação |
|---|---|---|
| Performance | 81 | — |
| Acessibilidade | 96 | contraste |
| Práticas recomendadas | 100 | — |
| SEO | 92 | links não rastreáveis |
| FCP | 0,4 s | ok |
| LCP | 0,4 s | ok |
| TBT | 0 ms | ok |
| **CLS** | **0,432** | **pior métrica** |
| Speed Index | 0,4 s | ok |

Causa-raiz do CLS: troca tardia de 5 fontes web (Google Fonts, ~165 KiB)
que chegavam por volta de 250 ms e reposicionavam a seção "A Clínica".
Havia ainda cadeia de renderização bloqueante (CSS do Google Fonts).

## Ações implementadas

1. **Fontes auto-hospedadas** (resolva CLS + remove terceiros + remove CSS bloqueante)
   - Removido o `<link>` do Google Fonts e os `preconnect`.
   - 4 arquivos `.woff2` (subset latin) em `/fonts`, com `@font-face` e `font-display: swap`.
   - `preload` das 3 fontes críticas (Playfair, Inter, Lora) no `<head>`.
   - Inter e Playfair são variáveis: 1 arquivo cobre vários pesos.

2. **Acessibilidade (contraste)** — 96 → 100
   - Botões dourados (`.btn-whatsapp`, `.btn-primary`) passam a usar dourado
     escuro `--cor-destaque-escura` (#8a6d15) com texto branco.
   - `.logo-sub` do header passa a verde primário (contraste sobre fundo claro).
   - `.logo-sub` e link do Instagram do rodapé usam verde claro `--cor-secundaria-clara`.
   - `.hero-badge` e `.icone-diferencial` (estrelas) escurecidos.
   - `aria-label` dos botões de telefone passa a incluir o número visível
     (corrige `label-content-name-mismatch`).

3. **SEO (links rastreáveis)** — 92 → 100
   - `href` real adicionado a todos os links de WhatsApp (header, hero, CTA,
     localização, rodapé) para que o rastreador consiga segui-los.

4. **Animações**
   - `.btn` troca `transition: all` por propriedades específicas (evita animar
     propriedades não compostas).

## Validação (local, http.server + Lighthouse 13.4.1 + trace)

| Verificação | Resultado |
|---|---|
| Acessibilidade | PASS — 100 |
| Práticas recomendadas | PASS — 100 |
| SEO | PASS — 100 |
| Fontes locais carregando (4/4) | PASS |
| Tarefas longas no carregamento | PASS — 0 |
| Eventos de Layout no carregamento | PASS — 1 (sem reflow de troca de fonte) |
| Console (erros JS) | 0 erros de JS |

## Pendências / não verificado

- **CLS final no PageSpeed**: a cota da API esgotou no dia; a confirmação
  oficial exige reexecutar o PageSpeed. O trace local mostra um único Layout
  (sem o segundo reflow causado pela troca de fontes), forte indício de CLS ~0.
- Erro de console pré-existente no SVG do ícone de telefone (`path d` malformado)
  — cosmético, não afeta performance; corrigir em manutenção.
- `schema.org` referencia `assets/images/logo-placeholder.png` inexistente —
  ajustar quando houver o arquivo real.

## Arquivos alterados

- `index.html` — head (fontes/preload), hrefs de WhatsApp, aria-labels.
- `css/style.css` — @font-face, cores de contraste, transição do botão.
- `fonts/` — 4 arquivos `.woff2` novos.