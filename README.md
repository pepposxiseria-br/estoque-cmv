# Estoque CMV

Lista semanal de estoque da cozinha, para uso no celular, com exportação de PDF.

## Rodar localmente
```
python3 -m http.server 8000
```
Abra http://localhost:8000 (no celular, use o IP do computador na mesma rede).

## Publicar no GitHub Pages
Settings → Pages → Source: "Deploy from a branch" → branch `main`, pasta `/ (root)`.

## Próximo passo
Migrar o armazenamento do localStorage para Supabase (ver `CLAUDE.md`).
