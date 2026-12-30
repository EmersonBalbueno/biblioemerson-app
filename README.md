# BiblioAPP (v4.8)

**Autoria:** Emerson Balbueno Teles  
Aplicativo PWA futurista, acessível (WCAG 2.1 AA/AAA) e offline-first para estudantes e pesquisadores de Biblioteconomia.

## Novidades da v4.8
- **Painel de Acessibilidade WCAG 2.1 AA/AAA (`Acessibilidade`):** Alto Contraste (preto/branco/amarelo AAA), Tamanho da Fonte (`100%`, `115%`, `130%`), Leitura Facilitada, Baixo Estímulo Sensorial e Leitura em Voz Alta (TTS pt-BR), com salvamento local e aplicação instantânea antes da pintura da tela.
- **Ranhuras densas prateadas (`ranhuras-prata-dark.svg` e `ranhuras-prata-light.svg`):** acabamento metálico escovado com sulcos chanfrados e nós dourados nas 5 paletas (automaticamente suspenso no modo Baixo Estímulo e Alto Contraste).
- **Ícones dourados destacados (`.gold-ic-chip`):** conjunto vetorial próprio em ouro luminoso dentro de medalhões grafite-ouro na barra superior, no menu hambúrguer, nos chips do topo e nos cabeçalhos das seções.
- **Botão Instalar PWA corrigido e completo:** captura precoce do `beforeinstallprompt` no `<head>`, ícones `any` e `maskable` separados no `manifest.webmanifest` + `apple-touch-icon.png`, instalação nativa em 1 toque quando disponível e janela inteligente de diagnóstico/instruções por aparelho (Android, iPhone/iPad, PC) quando o navegador exigir instalação pelo menu.
- **Preservado integralmente:** 5 paletas (*Original*, *Petróleo*, *Lilás*, *Acervo*, *Claro Editorial*), 4 layouts (*Dashboard HUD*, *Modular Grid*, *Compacto*, *Minimalista*), Pix solidário (`balbueno2027pesq.indep@gmail.com`), **Sobre Emerson Balbueno Teles**, login Google (Firebase), dados locais (`bef-*`) e travas de integridade.

## Novidades da v4.8
- **Vidro translúcido de gemas (`.crystal-backdrop` + glassmorphism real `blur(16px)`):** 5 opções de cristal translúcido — **Prisma (4 Gemas: Rubi, Diamante, Ametista e Opala)** como padrão, mais **Vidro Rubi**, **Vidro Diamante**, **Vidro Ametista** e **Vidro Opala**.
- **Ranhuras prateadas + rabiscos dourados orgânicos:** texturas `ranhuras-prata-dark.svg` e `ranhuras-prata-light.svg` redesenhadas com ranhuras densas prateadas, facetas de vidro lapidado e traços livres dourados caligráficos (kintsugi/rabiscos).

## Novidades da v4.8
- **Leitura 100% limpa nos painéis de conteúdo:** ranhuras prateadas e rabiscos dourados removidos de dentro de todos os cartões, painéis, barra superior, menu hambúrguer, modais e rodapé — permanecendo exclusivamente na camada de fundo cristalino (`.crystal-backdrop`), enquanto as áreas de texto ganham acabamento de vidro jateado translúcido (`blur(22px)`) com alta legibilidade.

## Novidades da v4.8
- **Iniciais completas (`EBT`):** badge do usuário na barra superior e no perfil ajustado para 3 iniciais (ignorando preposições) e sincronizado com o nome completo (*Emerson Balbueno Teles*).
- **Ranhuras futuristas + rabiscos mecânicos dourados:** padrões `ranhuras-prata-dark.svg` e `ranhuras-prata-light.svg` (`360×360`) aprimorados com painéis chanfrados de titânio-prata, nós hexagonais e desenhos mecânicos dourados (arcos de engrenagem, rotores, paquímetros e hastes articuladas), aplicados exclusivamente no fundo cristalino sem interferir na leitura.
- **Busca Global (`Ctrl+K`), Edição completa, Gerador ABNT NBR 6023, Pomodoro e Glossário ampliado (32 termos):** pesquisa unificada em todo o app, botões *Editar* e filtros em Notas/Acervo/Agenda, formatação automática de referências ABNT com envio direto ao Acervo, cronômetro de foco na barra superior, alertas de prazo no Início e modo de impressão limpa.

## Novidades da v4.8 (Pacote Completo Integrado)
- **Nuvem (Firebase Firestore) + Modo Local Offline:** sincronização automática por conta Google na coleção `biblioapp_users/{uid}`, com botões manuais em *Perfil* e opção **"Usar modo local (offline / sem login)"** para nunca travar sem internet.
  - *Regra sugerida no Firebase Console → Firestore → Regras:*
    ```
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        match /biblioapp_users/{userId} {
          allow read, write: if request.auth != null && request.auth.uid == userId;
        }
      }
    }
    ```
- **Integração entre abas:** envio de prazos de Disciplinas direto para a Agenda, vínculo de Disciplina + Tags em Notas e Acervo, fluxo de leitura (*A ler → Lendo → Lido/Fichado*) e atalho **"Fichar em Notas"** no Acervo, além de **Editar** e **Fixar no topo (★)** em Notas, Links e Mural.
- **Formação universitária real:** limite legal de **25% de faltas** por carga horária com medidor visual, **Simulador "Quanto preciso tirar?"** (incluindo prova final) e **Grade Horária Semanal (Seg a Sáb)**.
- **Núcleo técnico de Biblioteconomia:** CDD expandida com subclasses `025.x`, `004–006` e `027.x`, **Guia rápido CDD × CDU** com sinais auxiliares, **Montador de Número de Chamada** (etiqueta de lombada com amostra didática Cutter-Sanborn + campo manual), **Citações ABNT NBR 10520:2023** e **Bibliografia do Projeto ordenada A–Z**.
- **Exportação & Segurança:** exportação do projeto de pesquisa em **`.md`** e **`.txt`**, exportação de notas em **`.md`** e alerta inteligente de backup local.

## Novidades da v4.8
- **Guia interativo “Como funciona o BiblioAPP” no Menu Hambúrguer (`☰ Menu`) e no rodapé:** janela organizada em 4 abas (*Primeiros Passos*, *As 10 Áreas*, *Atalhos Integrados* e *Nuvem, Backup & PWA*) com botões diretos para abrir cada módulo.

## Novidades da v4.8
- **Vidro Diamante menos claro (prata-gelo fosco):** fundo, painéis translúcidos, topo, menu, modais e `ranhuras-prata-light.svg` rebaixados para tons prata-azulados mais fechados e confortáveis (`#9FB1C2` / `#D2DDE8`), eliminando excesso de brilho branco e mantendo contraste WCAG AA/AAA.

## Novidades da v4.8
- **Correção crítica de sintaxe JavaScript:** eliminadas 3 quebras de linha literais dentro de strings no `<script>` principal (`Exportar Notas .md` e atalho `Fichar` do Acervo) que bloqueavam a inicialização do Menu Hambúrguer, das abas e dos botões.
- **EBT e nome clicáveis:** tanto o chip **`EBT · Emerson Balbueno Teles`** no canto superior direito quanto o cartão **`EBT · Emerson Balbueno Teles`** em *Meu perfil acadêmico* agora são botões clicáveis que abrem diretamente **Sobre Emerson Balbueno Teles**.

## Novidades da v4.8
- **Janela “Instalar BiblioAPP” totalmente interativa para celular (Android/iPhone) e PC:** abas clicáveis (*Celular Android*, *iPhone / iPad*, *Computador*), **QR Code offline escaneável** para abrir direto no celular, botão **Enviar link p/ WhatsApp**, **Copiar link**, **Compartilhar**, botão **Instalar agora** sempre clicável e verificação em tempo real do `manifest.webmanifest`.
- **Manifesto resiliente:** ícones `any` e `maskable` em entradas separadas apontando para `icon-192.png` e `icon-512.png`, evitando 404 mesmo em atualizações parciais.

## Novidades da v4.8 (Correção Responsiva Mobile / PWA)
- **Fim da sobra e rolagem lateral no celular:** trava `overflow-x: clip` + `overscroll-behavior-x: none`, faixa superior enxuta no mobile (`☰`, `BiblioAPP`, `🔍`, `💛`, `♿`, `EBT`) cabendo com folga até em telas de 320px, com atalhos de **Busca Global**, **Pomodoro** e **Sair / Entrar Google** adicionados ao **☰ Menu**.
- **Fim da sobreposição de textos e botões:** `.actions` e `.chips` migrados de CSS Grid `max-content` para Flexbox com quebra automática, `.title` com quebra limpa, `.cdu-table` encapsulada em contêiner com rolagem interna, margem negativa removida de `.profile-author-trigger`, quebra segura de URLs longas e trava de rolagem de fundo ao abrir o menu ou modais.

## Novidades da v4.8 (Estabilidade Mobile & Auto-Atualização PWA)
- **Barra superior mobile 100% livre de colisões:** no celular (`≤ 760px`), a Busca Global (`Ctrl+K`), o Pomodoro, o botão Instalar e Sair ficam organizados dentro do **☰ Menu**, deixando o topo com apenas **☰**, **BiblioAPP / Autoria**, **💛**, **♿** e **EBT** — impossibilitando que `🔍` cubra o botão do menu.
- **Fim do movimento de página ao abrir telas/modais:** `touch-action: pan-y` na página principal, `overscroll-behavior: contain` nas janelas modais e no menu, além de trava dupla `html.overlay-open` / `body.overlay-open`.
- **Atualização automática do PWA instalado:** ao detectar uma nova versão do `sw.js`, o aplicativo ativa e recarrega automaticamente uma única vez para sair de caches antigos.

## Novidades da v4.8 (Correção da Largura Centralizada no PC)
- **Largura centralizada restaurada no desktop (`1240px` / `980px` no Minimalista):** removida a regra que sobrescrevia `max-width: 1240px` por `max-width: 100%` em `.topbar-inner`, `.app` e `.app-footer`, restaurando as margens laterais com o vidro translúcido, ranhuras futuristas e rabiscos mecânicos dourados no PC e mantendo a trava anti-overflow 100% intacta no celular.

## Novidades da v4.8 (PC Centralizado com Vidro + Mobile Travado sem Rolagem Lateral)
- **PC preservado com margens de vidro translúcido:** largura centralizada em `1240px` (`980px` no *Minimalista*) exibindo o fundo cristalino, ranhuras futuristas e rabiscos mecânicos dourados nas laterais, com ajuste intermediário (`761px–1140px`) para evitar aperto na barra superior em notebooks.
- **Celular 100% travado na tela (padrão Caderno/Trilha):** `.app`, `.hero`, `.panel` e `.box` com `overflow-x: clip`, grades responsivas com `minmax(min(..., 100%), 1fr)`, campos inline em `minmax(0, 1fr) auto`, quebra limpa em modais/acessibilidade/Pomodoro e ocultação automática do botão redundante *Instalar BiblioAPP* quando já aberto como PWA instalado.

## Novidades da v4.8 (Auditoria de Clareza, Desduplicação e Transparência Didática)
- **Fim dos dados fictícios misturados aos dados reais:** Agenda, Notas, Acervo e Mural iniciam limpos (`[]`), eliminando alertas falsos e o Portal CAPES duplicado no Acervo; adicionados botões opcionais **Carregar exemplos** (`[Exemplo]`) e **Limpar exemplos** em *Perfil*.
- **Separação explícita entre real e modelo/recorte didático:** *Formação* prioriza suas disciplinas reais no topo e isola abaixo o *Roteiro sugerido (modelo ilustrativo)* e o *Glossário didático (32 conceitos)*; seletores de disciplina em Notas/Acervo separados via `<optgroup>`; rótulos explícitos de recorte/modelo na **CDD (134 classes)**, **Cutter-Sanborn (35 sobrenomes)**, **CDD × CDU**, **Simulador de Nota**, **Estimativa de 25% de faltas** e **Gerador ABNT simplificado**.
- **Correção normativa ABNT NBR 10520:2023:** exemplo de *Citação direta longa* corrigido para caixa mista nos parênteses `(Silva, 2020, p. 15)`.
- **Interface desduplicada:** removidos botão Instalar e 4 chips redundantes do Hero, seletor de cores/layout duplicado em *Perfil*, pílulas repetidas no perfil do *Início*, cartão concorrente *Trilha do semestre* no *Início* e frases fixas repetidas em *Formação* e *Pesquisa*.

## Novidades da v4.8 (Refino de Apresentação, Equilíbrio de Layout e Usabilidade)
- **Sub-abas internas nos 3 módulos mais extensos:** *Formação* (`Disciplinas & Grade` · `Resumo & Simulador` · `Roteiro & Glossário`), *CDD* (`Consultar & Favoritos` · `Chamada & CDU` · `Sumário & Treino`) e *Pesquisa* (`Projeto / TCC` · `ABNT & Bibliografia` · `Modelos & Checklist`), eliminando rolagem excessiva e equilibrando as colunas.
- **Formulário de disciplina enxuto e expansível:** campos essenciais no topo e bloco expansível *“Notas, contatos, sala e observações (opcional)”* (que abre automaticamente ao editar registros preenchidos).
- **Barra inferior estilo app nativo no celular (`≤ 760px`):** acesso ao alcance do polegar para *Início*, *Formação*, *Agenda*, *Notas* e *Mais (☰)*, com recuo inferior seguro para o rodapé.
- **Hero inteligente + indicadores clicáveis no Início:** o cabeçalho de boas-vindas recolhe automaticamente ao navegar nas abas de trabalho (liberando área útil), e os 5 cartões de *Visão geral* abrem diretamente cada módulo.
- **Modo de edição claro e exclusão segura:** destaque dourado com selo `Editando` + botão `Atualizar` / `Cancelar edição` em todos os formulários, além de confirmação em todas as exclusões e limpezas.

## Novidades da v4.8 (Cartão Postal da Ciência da Informação)
- **Hero editorial-futurista de Biblioteconomia:** abertura em 2 colunas (*Arquitetura Viva da Biblioteconomia*) com selo `CDD 020 · CIÊNCIA DA INFORMAÇÃO`, fita de 6 eixos clicáveis (`025.3 Catalogação`, `025.4 Classificação & Indexação`, `CDU Chamada & Lombada`, `ABNT NBR 6023 · 10520`, `LRM Glossário Técnico`, `Acervo`) e barra do **Ciclo da Informação** (*Produção → Representação → Recuperação → Mediação → Preservação*).
- **Obra de Arte Digital Vetorial Interativa (Astrolábio Decimal 000–900):** mostrador orbital de vidro prismático com as 10 classes principais da CDD clicáveis (e acessíveis por teclado), livro geométrico lapidado no núcleo, visor em tempo real + botão **Explorar →** integrado à aba CDD, adaptando-se automaticamente às 5 gemas e pausando em *Baixo Estímulo Sensorial*.
- **Identidade de estação biblioteconômica no Início:** cartão de perfil estilizado como *Ficha de autoridade · Perfil* (`020 · EBT`), micro-acentos prismáticos nos 5 indicadores clicáveis e **Cânone da Ciência da Informação** expandido (as 5 Leis de Ranganathan + Melvil Dewey + Jesse Hauk Shera com tradução de apoio e botão **Outra citação ↻**).

## Novidades da v4.8 (Toque Futurista em Todos os 4 Modelos & Autoria Sem Corte)
- **Barra superior recalibrada no PC:** `Autoria: Emerson Balbueno Teles` agora exibe o nome completo sem corte (`Autoria: ...`) ao lado do chip clicável `EBT Emerson Balbueno Teles`, com compressão progressiva limpa em notebooks menores (`761px–1240px`).
- **Cartão Postal e toque futurista em todos os 4 modos de layout:** o modo **Minimalista** deixou de ocultar o `.hero`, exibindo o *Cartão Postal da Ciência da Informação* (com o *Astrolábio Decimal 000–900* interativo) em edição zen-futurista de `980px`; o modo **Compacto** preservou o *Astrolábio* e o *Ciclo da Informação* em versão enxuta; e todos os 4 modelos (**Dashboard HUD**, **Modular Grid**, **Compacto** e **Minimalista**) nas **5 gemas** passaram a contar com retículos ópticos nos cantos, filetes prismáticos sutis nos painéis/cartões e ponto de telemetria pulsante (desativados automaticamente em *Baixo Estímulo Sensorial* e *Alto Contraste WCAG AAA*).

## Novidades da v4.8 (Abertura 100% Offline sem Travar na Tela de Login)
- **Eliminação de imports remotos estáticos no boot:** o módulo `#biblioapp-auth` deixou de usar `import ... from "https://www.gstatic.com/..."` no topo; agora carrega o Firebase SDK dinamicamente apenas quando há internet (`ensureFirebase()` com timeout de 7 s), garantindo que o botão **Usar modo local (offline / sem login)** e toda a interface funcionem instantaneamente sem rede.
- **Abertura imediata offline para usuários do Modo Local e do Login Google:** salvo marcador local de sessão (`biblioapp-last-auth`) + desbloqueio zero-flash no `#biblioapp-preboot` (`data-boot-unlocked="true"`), permitindo que quem já entrou com Google abra o app em Modo Avião sem ficar preso no login e reconecte/sincronize automaticamente ao voltar a ter internet.
- **Service Worker (`biblioapp-pwa-v4.8`) com timeout rápido em redes mortas/Wi-Fi sem internet:** `fetchWithTimeout` (3,5 s na navegação e 3 s nas configurações) + fallback com `ignoreSearch: true`, evitando travamentos em redes lentas e respondendo instantaneamente em modo avião.

## Novidades da v4.8 (Notas Formais de Caráter Demonstrativo e Direitos Reservados)
- **Transparência legal e de licenciamento em todos os módulos aplicáveis:** inseridas notas formais (`.rights-note`) esclarecendo o caráter estritamente didático e demonstrativo — sem reprodução integral — e a reserva de todos os direitos aos respectivos titulares em:
  - **Astrolábio Decimal (Início)** e **Aba CDD** (*Consulta, Treino rápido, Montador de Chamada / Cutter-Sanborn e Guia CDD × CDU*): direitos e licenciamento da **CDD/WebDewey (OCLC)**, **CDU (UDC Consortium)** e edições licenciadas.
  - **Aba Pesquisa & ABNT** (*Gerador Auxiliar, Modelos básicos e Checklist*): direitos autorais da **ABNT** sobre as normas **NBR 6023** e **NBR 10520**, cujo acesso integral requer aquisição ou assinatura licenciada.
  - **Glossário Didático (Formação)**: menção aos padrões licenciados (**RDA/RDA Toolkit**, **CDD**, **CDU**, **ABNT**).
  - **Links de Pesquisa**: esclarecimento sobre conteúdos restritos que dependem de vínculo institucional/CAFe (**Portal de Periódicos da CAPES**) ou assinatura (**OCLC/WebDewey**).
  - **Rodapé e janela *Sobre Emerson Balbueno Teles* (`autor-config.js`)**: bloco consolidado **Aviso Legal, Licenças e Direitos de Terceiros** acessível também pelo atalho **Aviso legal e direitos** no rodapé.

## Novidades da v4.8 (Fichas Catalográficas no Acervo — Sem Poluição Visual)
- **Aba Acervo organizada em 2 sub-abas limpas:** `Coleção & Itens` (cadastro rápido e lista filtrável) e `Fichas Catalográficas` (seção dedicada em formato 7,5 × 12,5 cm padrão ISBD/AACR2), preservando o espaço limpo sem sobrecarregar o formulário principal.
- **Acesso direto por 3 caminhos:** atalho dedicado **Fichas Catalográficas (`CIP`)** no **☰ Menu Hambúrguer**, links **`Fichas catalográficas →`** / **`Ver fichas (X/Y) →`** dentro do Acervo, e botão **`+ Ficha` / `✓ Ficha`** em cada item da coleção (além do botão **Salvar + Preencher ficha** no cadastro).
- **Editor completo com prévia ao vivo e impressão 7,5 × 12,5 cm:** entrada principal, sugestão automática de Cutter-Sanborn (editável), título/subtítulo, responsabilidade, edição, imprenta, descrição física, CDD/CDU e bloco recolhível para ISBN/ISSN, série, notas, pista arábica (assuntos) e pista romana (entradas secundárias), com cópia em texto, impressão/PDF dedicada, busca global (`Ctrl+K`), backup JSON, sincronização Cloud Firestore e nota formal de caráter demonstrativo.

## Novidades da v4.8 (Seção Exclusiva da CDU — Independente da CDD)
- **Nova aba e entrada dedicada no ☰ Menu (`CDU & Sinais`):** seção independente `<section data-s="cdu">` com 3 sub-abas organizadas (`Consultar & Favoritos`, `Sinais & Montador` e `Sumário & Treino`), sem sobrecarregar a aba `CDD`.
- **Consulta interativa + analisador de notação composta CDU:** base didática offline com 123 entradas (classes `0–9` com destaque para a **Classe 4 vaga**, subdivisões de Biblioteconomia `02`, `025.3`, `025.45`, Museologia `069`, Psicologia `159.9` e Arquivologia `930.25`) e decomposição automática de sinais auxiliares (`+`, `/`, `:`, `::`, `=`, `(0...)`, `(1/9)`, `"..."`, `-0...`), além de **Favoritos** e **Recentes** salvos localmente, no backup JSON e na nuvem.
- **Montador Didático de Notação Composta & Tabela de Sinais:** permite combinar classe principal, sinais de ligação e auxiliares de lugar, tempo, forma e língua, com leitura didática ao vivo, cópia, teste na consulta e envio direto ao *Montador de Número de Chamada*.
- **Treino rápido exclusivo da CDU & Integração no App:** quiz com 12 questões cobrindo classes e sinais auxiliares da CDU, busca global (`Ctrl+K`) indexando a CDU, chip clicável `CDU` nos itens do Acervo com ficha preenchida e notas formais de caráter demonstrativo e propriedade intelectual do **UDC Consortium (UDCC)**.

## Novidades da v4.8 (Correção Definitiva de Empilhamento Mobile e Tabelas Legíveis)
- **Fim das colunas espremidas no celular (`≤ 820px`):** corrigida a ordem de cascata do CSS onde uma regra posterior de `.grid2` sobrescrevia o empilhamento mobile e forçava 2 colunas lado a lado em telas pequenas; agora todos os 4 modos de layout (**HUD**, **Modular**, **Compacto** e **Minimalista**) empilham limpos em **1 coluna de largura total** no celular.
- **Fim das palavras cortadas no meio (`Emers/on`, `CRI/TÉ/RI/O`):** substituído `overflow-wrap: anywhere` nos cartões e tabelas por quebra natural (`overflow-wrap: break-word` nos cartões e `overflow-wrap: normal` + rolagem horizontal suave em `.timetable-wrap` nas tabelas `CDD × CDU` e sinais da CDU).
- **Botões de ação mais limpos e organizados no mobile:** `.actions` passou a se distribuir em pares proporcionais (sem formar torres verticais), preservando buscas inline (`[campo][Buscar]`) em uma única linha.

## Novidades da v4.8 (Interface e Citações 100% em Português)
- **Citações em português no Início (*Cânone da Ciência da Informação*):** as 5 Leis da Biblioteconomia (Ranganathan) e as citações de Melvil Dewey e Jesse Hauk Shera passam a ser exibidas diretamente em português.
- **Rótulos da interface traduzidos para português claro:** *Dashboard HUD* → **Painel Amplo**, *Modular Grid* → **Grade Modular**, *Layout* → **Formato de Tela**, *Checklist* → **Lista de conferência**, *Backup* → **Cópia de segurança**, *Status de leitura* → **Situação de leitura**, *Tags* → **Etiquetas**, *QR Code* → **Código QR**, *Offline-First* → **Funciona sem internet** e *Login* → **Entrada com conta Google**.
