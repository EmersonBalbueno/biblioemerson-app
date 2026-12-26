# BiblioAPP (v2.5)

**Autoria:** Emerson Balbueno Teles  
Aplicativo PWA futurista e offline-first para estudantes e pesquisadores de Biblioteconomia: formação por semestre, cadastro completo de disciplinas, agenda, notas, acervo, links, consulta e treino de CDD, painel de pesquisa, guia/checklist ABNT, mural, perfil acadêmico e backup local em JSON.

## Novidades da v2.5
- **Identidade atualizada:** renomeado para **BiblioAPP**, com novos ícones (`icon.svg`, `icon-192.png`, `icon-512.png`), autoria fixa na faixa superior e modal **Sobre Emerson Balbueno Teles** (`autor-config.js`).
- **Visual futurista & Menu Hambúrguer (`☰ Menu`):** navegação categorizada em gaveta lateral com acesso rápido às 10 áreas do app.
- **5 Paletas de cores:** **Original** (Cyber Marinho), **Petróleo**, **Lilás**, **Acervo** e **Claro Editorial** (salvas localmente).
- **4 Opções de layout:** **Dashboard HUD**, **Modular Grid**, **Compacto** e **Minimalista**.
- **Apoio via Pix (`pix-config.js`):** botão destacado na barra superior e no menu com cópia rápida da chave.
- **Isolamento de Service Worker (`biblioapp-pwa-v2.5`) e Guardião de Integridade:** impede conflito de cache com outros aplicativos hospedados no mesmo domínio do GitHub Pages.
- **Correções técnicas:** corrigido o Treino Rápido da CDD e a quebra de linha dos trabalhos cadastrados por disciplina; 100% compatível com os dados locais já salvos anteriormente.

## Como publicar no GitHub Pages (`biblioemerson-app`)
1. Extraia o ZIP em uma pasta vazia.
2. Envie `index.html`, `pix-config.js`, `autor-config.js`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png`, `README.md` e `.github/workflows/guardiao-integridade.yml` para a raiz do repositório `biblioemerson-app`.
3. Aguarde 1 a 2 minutos e pressione `Ctrl + F5` em `https://emersonbalbueno.github.io/biblioemerson-app/`.
