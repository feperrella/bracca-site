# Cutover para bracca.com.br

A prévia em `https://bracca-2026.uqbitz.dev/` não deve ser indexada. Canônicos, `og:url`, JSON-LD e o sitemap já apontam para `https://bracca.com.br/`. Este arquivo é o único checklist. No ar, troque só o que está abaixo e publique de novo.

## 1. Indexação

Nas páginas com o comentário `Cutover: trocar para index, follow`, substituir:

```html
<meta name="robots" content="noindex, nofollow">
```

por:

```html
<meta name="robots" content="index, follow">
```

Arquivos: `index.html`, `bracca/`, `marcas/`, `atletas/`, `atletas/rodrigo-koxa/`, `atletas/juliana-frare/`, `atletas/yasmin-neves/`, `negocios/`, `como-trabalhamos/`, `contato/`, `privacidade/`.

Permanecem `noindex, nofollow` (comentário `Permanece noindex`): `obrigado/`, `404.html`, `hello-world/`, `category/uncategorized/`, `author/braccaco/`.

`robots.txt` já está pronto para o domínio final: `Allow: /` e `Sitemap: https://bracca.com.br/sitemap.xml`. O bloqueio da prévia é a meta `noindex`, não o `robots.txt`. Não usar `Disallow: /` na prévia — isso só esconde a página do rastreio e não tira do índice o que já tiver sido visto.

## 2. Imagens de compartilhamento

Continuam absolutas em `https://bracca.com.br/` (passam a responder depois do cutover):

- `https://bracca.com.br/assets/brand/og.jpg` — padrão (home e páginas institucionais)
- `https://bracca.com.br/assets/brand/logo.png` — logo em PNG no JSON-LD
- `https://bracca.com.br/assets/athletes/rodrigo-koxa-og.jpg` — 1200×630
- `https://bracca.com.br/assets/athletes/juliana-frare-og.jpg` — 1200×630
- `https://bracca.com.br/assets/athletes/yasmin-neves-og.jpg` — 1200×630

## 3. Formulário

Em `contato/index.html`, o campo `_next` está em `https://bracca-2026.uqbitz.dev/obrigado/`. Trocar para:

```
https://bracca.com.br/obrigado/
```

## 4. URLs antigas do WordPress

A prévia (Shabti estático) ignora `_redirects` e `.htaccess`. Por isso existem páginas com `meta refresh` 0, `rel=canonical` no destino e um link visível:

| URL | Destino |
|---|---|
| `/hello-world/` | `/` |
| `/category/uncategorized/` | `/` |
| `/author/braccaco/` | `/bracca/` |

No cutover, o 301 de verdade fica em `_redirects` (Cloudflare Pages), `.htaccess` (Apache) e no nginx, inclusive nas variantes sem barra:

```
rewrite ^/hello-world/?$ / permanent;
rewrite ^/category/uncategorized/?$ / permanent;
rewrite ^/author/braccaco/?$ /bracca/ permanent;
```

As páginas estáticas podem sair quando esses 301 estiverem ativos.

## 5. Medição

- Consent Mode v2 nasce negado no `<head>`, antes de qualquer tag Google. `js/analytics.js` repete o default negado, grava `analytics_storage: granted` e só então chama `gtag('js')` e `gtag('config', 'GT-TQR2W6WJ')`.
- Esse arquivo não carrega tag nenhuma quando `location.hostname` é `uqbitz.dev` ou termina em `.uqbitz.dev`. No domínio final, a tag só entra depois do aceite.
- A propriedade GA4 é `G-H9EY867XSP` (conta 364020084, propriedade 499695026). `GT-TQR2W6WJ` já encaminha para ela. Não acrescentar um segundo `gtag('config')` — duplicaria `page_view`. O ID fica comentado em `js/analytics.js`.
- Para o GTM, preencher `GTM_ID` em `js/analytics.js` (exemplo `GTM-XXXX`). Vazio mantém só a tag Google. Com ID, o arquivo carrega `gtm.js` e não a tag direta.
- Eventos GA4 (já criados na propriedade), via `gtag('event', …)` e também `dataLayer` para um GTM futuro: `generate_lead`, `contact_whatsapp`, `contact_email`. Links usam `data-track="whatsapp"` e `data-track="email"`. O botão do formulário usa `data-track="form-submit"`. Sem consentimento, ou na prévia, o evento não faz nada.
- `generate_lead` sai no envio válido, com `transport_type: beacon`. A página `/obrigado/` só dispara de novo se a sessão não tiver a marca `bracca-lead-sent`.

## 6. Search Console

Propriedade `https://bracca.com.br/` já verificada. No cutover:

1. Abrir `https://bracca.com.br/sitemap.xml` e confirmar HTTP 200 com o sitemap novo (páginas do site estático, sem URLs do WordPress).
2. Em Search Console, enviar esse sitemap.
3. Remover `wp-sitemap.xml` se ainda estiver enviado.
4. Pedir indexação da home (`https://bracca.com.br/`) e de `https://bracca.com.br/atletas/`.
5. Confirmar que `https://bracca.com.br/robots.txt` aponta para `https://bracca.com.br/sitemap.xml` (`Allow: /` e a linha `Sitemap`).
6. No domínio final, aceitar os cookies e testar DebugView e Tempo real do GA4: `page_view`, `contact_whatsapp`, `contact_email` e `generate_lead`.
