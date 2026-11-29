# Estoque CMV — contexto do projeto

Site mobile-first de lista semanal de estoque de cozinha (usado para CMV). O usuário conta o estoque no celular e exporta um PDF.
Idioma da interface e das conversas: português (BR).

## Arquivos
- `index.html`: estrutura (cabeçalho fixo, lista, rodapé com botão de PDF, `#report` só para impressão)
- `styles.css`: layout mobile e estilos `@media print` do relatório
- `app.js`: toda a lógica (sem dependências, sem build)

## Modelo de dados (hoje em localStorage, chave `estoque-cmv-v1`)
`state = { date, items: [...] }`
Item: `{ id, cat, name, unit, supplier, q, comment }`; quantidades são **strings** com vírgula ou ponto (usar `parseNum`).
Item de proteína (`protein: true`): também `qRaw` (kg cru), `portionG` (g por porção pronta), `lossPct` (% de perda cru→pronto). `q` = kg pronto.

## Regras de negócio (não mudar sem o usuário pedir)
- Proteínas por kg: filé 120g, coração 120g, frango 80g, calabresa 80g, coxão mole 120g, bacon 40g.
- Perda cru→pronto: frango 17,5% (média de 1,5–2 kg, base assumida de 10 kg), calabresa 50%, bacon 50%; filé/coração/coxão 0%.
- Total pronto = pronto + cru × (1 − perda). Porções = floor(total × 1000 / porção).
- Quantidades sempre decimais; comentário em qualquer item; tudo que é fixo (nome, categoria, fornecedor, unidade, porção, perda) é editável; itens podem ser criados e excluídos.
- Removidos da lista: saco batata frita 35x14 c 500, copos plásticos, álcool spray. Alface, limão e rúcula são em kg.
- PDF: gerado via `window.print()` com `#report` (sem biblioteca).

## Plano
1. Publicar no GitHub Pages (site estático; sem build).
2. Migrar o armazenamento para Supabase (Postgres): tabelas `items` e `counts` (contagem por semana/data), para manter histórico semanal de CMV e sincronizar entre aparelhos.
   - Usar `@supabase/supabase-js` via CDN ou migrar para Vite.
   - A chave `anon` fica no front-end, então **ativar RLS** e exigir login (Supabase Auth) antes de gravar. Nunca expor a `service_role`.
   - Manter o localStorage como cache offline.
