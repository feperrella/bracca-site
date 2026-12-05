# Bracca — site estático

Site institucional da [Bracca](https://bracca.com.br/) em HTML, CSS e JavaScript puro, em português (pt-BR). Sem WordPress e sem framework: qualquer nginx, Apache ou host estático serve a pasta.

A prévia atual é `https://bracca-2026.uqbitz.dev/`. O checklist para o domínio `https://bracca.com.br/` está em `CUTOVER.md`.

## Ver localmente

Na raiz do repositório:

```bash
python3 -m http.server 8080
```

Abra `http://127.0.0.1:8080/`. Use um servidor estático: os links são caminhos de diretório (`/bracca/`, `/atletas/`), que o nginx e o Apache resolvem para `index.html`. Abrir os arquivos direto no disco (`file://`) quebra esses links.

## Estrutura

| Caminho | Função |
|---|---|
| `index.html` | Home |
| `bracca/` | Quem somos |
| `marcas/` | Atuação com marcas |
| `atletas/` | Oferta e roster |
| `atletas/rodrigo-koxa/` | Perfil |
| `atletas/juliana-frare/` | Perfil |
| `atletas/yasmin-neves/` | Perfil |
| `negocios/` | Negócios, OLAS PRO TOUR e OLAS BIG WAVE |
| `como-trabalhamos/` | Entender, conectar, construir, executar |
| `contato/` | WhatsApp, e-mail e formulário |
| `obrigado/` | Confirmação após o envio (não entra no sitemap) |
| `privacidade/` | Política de privacidade (LGPD) |
| `404.html` | Página não encontrada |
| `hello-world/`, `category/uncategorized/`, `author/braccaco/` | Páginas antigas do WordPress, com refresh, até o 301 do servidor |
| `css/site.css` | Estilo |
| `js/main.js` | Menu, cookies, eventos e validação do formulário |
| `js/analytics.js` | Tag Google `GT-TQR2W6WJ` (e o lugar do ID do GTM) |
| `assets/` | Logo, fotos, fontes, clientes |
| `llms.txt` | Resumo para sistemas de resposta |
| `sitemap.xml`, `robots.txt` | SEO |
| `CUTOVER.md` | O que mudar quando o domínio final entrar |
| `_redirects` | Redirects no formato Cloudflare Pages |
| `.htaccess` | Os mesmos redirects no Apache |

## Publicar

A raiz do repositório é o document root. Não há comando de build.

No nginx, sirva `index.html` de cada diretório (`try_files $uri $uri/index.html =404`), devolva `404.html` e aplique os 301 das URLs antigas (o bloco está em `CUTOVER.md`). O `.htaccess` faz o mesmo no Apache, com `AllowOverride FileInfo` e `mod_rewrite`. O `_redirects` repete os 301 para Cloudflare Pages.

A prévia no Shabti estático não aplica `_redirects` nem `.htaccess`. As três pastas de URL antiga cobrem esse caso até o cutover.

TLS, quando for a hora: `certbot --nginx -d bracca.com.br -d www.bracca.com.br`.

## Formulário

O formulário pede nome, e-mail, organização, perfil (Marca, Atleta, Propriedade esportiva, Organização, Outro) e mensagem. A validação continua no navegador: nome, e-mail, perfil e mensagem são obrigatórios.

Não há código no servidor. O envio é um `POST` para o FormSubmit:

- `action`: `https://formsubmit.co/atendimento@bracca.com.br`
- `_subject`: Novo contato pelo site Bracca
- `_template`: `table`
- `_captcha`: `true`
- `_next`: `https://bracca-2026.uqbitz.dev/obrigado/` (prévia; no cutover, `https://bracca.com.br/obrigado/` — ver `CUTOVER.md`)
- `_honey`: campo escondido (honeypot)

O endereço de `_next` é absoluto porque, depois da verificação, o visitante sai de `formsubmit.co`. A página `/obrigado/` confirma o envio e volta para a home. Ela não entra no `sitemap.xml`.

Na primeira mensagem, o FormSubmit envia um e-mail de ativação para `atendimento@bracca.com.br`. Esse link precisa ser clicado uma vez.

## Medição

A tag `GT-TQR2W6WJ` está em `js/analytics.js` e só entra depois do aceite de cookies. Na prévia (`*.uqbitz.dev`) a tag não dispara. O padrão do Consent Mode v2 fica no `<head>` de cada página. Detalhe do GTM e dos eventos: `CUTOVER.md`.

## URLs antigas

| De | Para |
|---|---|
| `/hello-world` e `/hello-world/` | `/` |
| `/category/uncategorized` e com barra | `/` |
| `/author/braccaco` e com barra | `/bracca/` |

## Imagens e fontes

Fotos em WebP. Fraunces e Outfit estão em `assets/fonts/` sob a SIL Open Font License (`assets/fonts/OFL.txt`). Não há chamada ao Google Fonts em tempo de execução.
