# Casco & Damasceno — site

## Estrutura
- `index.html` — página completa
- `support.js` — runtime (não alterar)
- `assets/` — imagens e favicons

## Antes de publicar
1. Troque **todas** as ocorrências de `https://SEU-DOMINIO-AQUI.com.br` em `index.html` (tags `og:*`, `twitter:*` e `canonical`) pelo domínio real do site publicado. São 4 ocorrências, na seção `<head>`.
2. Confirme que `assets/og-image.jpg` (1200×630) fica acessível publicamente no domínio final — é o que aparece no preview de link do WhatsApp/Facebook/LinkedIn.

## Publicar no GitHub Pages
1. Suba esta pasta (`index.html`, `support.js`, `assets/`) para a raiz do repositório (ou para `/docs`).
2. Nas configurações do repositório → Pages, aponte para a branch/pasta correspondente.
3. Depois que o domínio estiver ativo, faça o passo 1 acima (trocar o domínio placeholder) e suba de novo.

## Pendências conhecidas (informativo, não bloqueiam o deploy)
- `robots.txt` / `sitemap.xml`: só relevantes se o site crescer para múltiplas páginas.
- Teste final do link no WhatsApp real só é possível depois do domínio estar no ar (o preview é buscado pelo crawler deles a partir da URL pública).
