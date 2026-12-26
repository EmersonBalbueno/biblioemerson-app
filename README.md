# BiblioAPP (v2.9)

**Autoria:** Emerson Balbueno Teles  
Aplicativo PWA futurista, acessível (WCAG 2.1 AA/AAA) e offline-first para estudantes e pesquisadores de Biblioteconomia.

## Novidades da v2.9
- **Painel de Acessibilidade WCAG 2.1 AA/AAA (`Acessibilidade`):** Alto Contraste (preto/branco/amarelo AAA), Tamanho da Fonte (`100%`, `115%`, `130%`), Leitura Facilitada, Baixo Estímulo Sensorial e Leitura em Voz Alta (TTS pt-BR), com salvamento local e aplicação instantânea antes da pintura da tela.
- **Ranhuras densas prateadas (`ranhuras-prata-dark.svg` e `ranhuras-prata-light.svg`):** acabamento metálico escovado com sulcos chanfrados e nós dourados nas 5 paletas (automaticamente suspenso no modo Baixo Estímulo e Alto Contraste).
- **Ícones dourados destacados (`.gold-ic-chip`):** conjunto vetorial próprio em ouro luminoso dentro de medalhões grafite-ouro na barra superior, no menu hambúrguer, nos chips do topo e nos cabeçalhos das seções.
- **Botão Instalar PWA corrigido e completo:** captura precoce do `beforeinstallprompt` no `<head>`, ícones `any` e `maskable` separados no `manifest.webmanifest` + `apple-touch-icon.png`, instalação nativa em 1 toque quando disponível e janela inteligente de diagnóstico/instruções por aparelho (Android, iPhone/iPad, PC) quando o navegador exigir instalação pelo menu.
- **Preservado integralmente:** 5 paletas (*Original*, *Petróleo*, *Lilás*, *Acervo*, *Claro Editorial*), 4 layouts (*Dashboard HUD*, *Modular Grid*, *Compacto*, *Minimalista*), Pix solidário (`balbueno2027pesq.indep@gmail.com`), **Sobre Emerson Balbueno Teles**, login Google (Firebase), dados locais (`bef-*`) e travas de integridade.

## Novidades da v2.9
- **Vidro translúcido de gemas (`.crystal-backdrop` + glassmorphism real `blur(16px)`):** 5 opções de cristal translúcido — **Prisma (4 Gemas: Rubi, Diamante, Ametista e Opala)** como padrão, mais **Vidro Rubi**, **Vidro Diamante**, **Vidro Ametista** e **Vidro Opala**.
- **Ranhuras prateadas + rabiscos dourados orgânicos:** texturas `ranhuras-prata-dark.svg` e `ranhuras-prata-light.svg` redesenhadas com ranhuras densas prateadas, facetas de vidro lapidado e traços livres dourados caligráficos (kintsugi/rabiscos).

## Novidades da v2.9
- **Leitura 100% limpa nos painéis de conteúdo:** ranhuras prateadas e rabiscos dourados removidos de dentro de todos os cartões, painéis, barra superior, menu hambúrguer, modais e rodapé — permanecendo exclusivamente na camada de fundo cristalino (`.crystal-backdrop`), enquanto as áreas de texto ganham acabamento de vidro jateado translúcido (`blur(22px)`) com alta legibilidade.

## Novidades da v2.9
- **Iniciais completas (`EBT`):** badge do usuário na barra superior e no perfil ajustado para 3 iniciais (ignorando preposições) e sincronizado com o nome completo (*Emerson Balbueno Teles*).
- **Ranhuras futuristas + rabiscos mecânicos dourados:** padrões `ranhuras-prata-dark.svg` e `ranhuras-prata-light.svg` (`360×360`) aprimorados com painéis chanfrados de titânio-prata, nós hexagonais e desenhos mecânicos dourados (arcos de engrenagem, rotores, paquímetros e hastes articuladas), aplicados exclusivamente no fundo cristalino sem interferir na leitura.
- **Busca Global (`Ctrl+K`), Edição completa, Gerador ABNT NBR 6023, Pomodoro e Glossário ampliado (32 termos):** pesquisa unificada em todo o app, botões *Editar* e filtros em Notas/Acervo/Agenda, formatação automática de referências ABNT com envio direto ao Acervo, cronômetro de foco na barra superior, alertas de prazo no Início e modo de impressão limpa.
