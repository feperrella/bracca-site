# Bracca — site estático

Site institucional da [Bracca](https://bracca.com.br/) em HTML, CSS e JavaScript puro, em português (pt-BR). Sem WordPress, sem framework e sem passo de build no servidor: qualquer nginx ou Apache serve a pasta.

O texto segue o direcionamento de 25 de novembro de 2026 (*Negócios no esporte*). Bios e conquistas vêm do `Briefing atletas.docx` de 4 de dezembro de 2026, que prevalece sobre o WhatsApp e sobre notas mais antigas. O portfólio 2027 entra só onde não contradiz novembro: a Bracca continua uma empresa de negócios esportivos, não uma agência, e o método publicado segue Entender → Conectar → Construir → Executar.

Ficam de fora: Mineirinho, Vinicius Palma, Esperia, Casa Hyundai e CEDAS.

## Ver localmente

Na raiz do repositório:

```bash
python3 -m http.server 8080
```

Abra `http://127.0.0.1:8080/`. Use um servidor estático: os links são caminhos de diretório (`/bracca/`, `/atletas/`), que o nginx e o Apache resolvem para `index.html`. Abrir os arquivos direto no disco (`file://`) quebra esses links.

Para regerar o HTML depois de editar `tools/build.mjs`:

```bash
node tools/build.mjs
```

O `node` só é necessário na edição. O que sobe para o ar são os arquivos já gerados.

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
| `css/site.css` | Estilo |
| `js/main.js` | Menu, cookies e validação do formulário |
| `js/analytics.js` | Tag Google `GT-TQR2W6WJ` |
| `assets/` | Logo, fotos, fontes, clientes |
| `sitemap.xml`, `robots.txt` | SEO |
| `_redirects` | Redirects no formato Cloudflare Pages |
| `.htaccess` | Os mesmos redirects no Apache |
| `deploy/nginx-bracca.conf` | Os mesmos redirects no nginx |

## Publicar no VPS (nginx)

A raiz do repositório é o document root. Exemplo para o Shabti Nano:

```bash
sudo mkdir -p /var/www/bracca
sudo rsync -a --delete \
  --exclude '.git' --exclude 'tools' --exclude 'deploy' --exclude 'docs' --exclude 'README.md' \
  ./ /var/www/bracca/
sudo cp deploy/nginx-bracca.conf /etc/nginx/sites-available/bracca
sudo ln -s /etc/nginx/sites-available/bracca /etc/nginx/sites-enabled/bracca
sudo nginx -t && sudo systemctl reload nginx
```

Ajuste `root` e `server_name` no snippet se o caminho for outro. O bloco já:

- serve `index.html` de cada diretório (`try_files`);
- responde 301 nas URLs velhas do WordPress;
- devolve `404.html`;
- manda `www` para o apex, no mesmo esquema (http ou https).

TLS, quando for a hora: `certbot --nginx -d bracca.com.br -d www.bracca.com.br`.

## Publicar no Apache

Aponte o `DocumentRoot` para esta pasta. O `.htaccess` precisa de `AllowOverride FileInfo` (ou `All`) e do `mod_rewrite`. Ele faz os mesmos 301 e esconde `README.md`, `tools/`, `deploy/` e `docs/`.

## Cloudflare Pages

O `_redirects` na raiz repete os 301. O diretório de publicação é a raiz do repositório. Não há comando de build.

## Formulário

O formulário pede nome, e-mail, organização, perfil (Marca, Atleta, Propriedade esportiva, Organização, Outro) e mensagem. A validação continua no navegador: nome, e-mail, perfil e mensagem são obrigatórios.

Não há código no servidor. O envio é um `POST` para o FormSubmit:

- `action`: `https://formsubmit.co/atendimento@bracca.com.br`
- `_subject`: Novo contato pelo site Bracca
- `_template`: `table`
- `_captcha`: `true`
- `_next`: `https://bracca---site.uqbitz.dev/obrigado/` (prévia no Shabti Nano; ver nota abaixo)
- `_honey`: campo escondido (honeypot)

O endereço de `_next` é absoluto porque, depois da verificação, o visitante sai de `formsubmit.co`. A página `/obrigado/` confirma o envio e volta para a home. Ela não entra no `sitemap.xml`.

**Prévia UQBITZ:** `_next` aponta para `https://bracca---site.uqbitz.dev/obrigado/` para o formulário voltar à prévia, não ao site WordPress ainda no ar. No cutover do domínio `bracca.com.br`, trocar de volta para `https://bracca.com.br/obrigado/` em `contato/index.html` e neste README, e publicar de novo.

Na primeira mensagem, o FormSubmit envia um e-mail de ativação para `atendimento@bracca.com.br`. Esse link precisa ser clicado uma vez. Sem esse clique, os envios seguintes não chegam. A ativação é da conta do FormSubmit, não do site.

## Medição

A tag `GT-TQR2W6WJ` está só em `js/analytics.js`. O `js/main.js` insere esse arquivo depois que a pessoa aceita o aviso de cookies. Recusar não carrega o Google.

Para remover de vez: apague `js/analytics.js` e o atributo `data-analytics` em `tools/build.mjs`, rode o build de novo.

## URLs antigas

| De | Para |
|---|---|
| `/hello-world` e `/hello-world/` | `/` |
| `/category/uncategorized` e com barra | `/` |
| `/author/braccaco` e com barra | `/bracca/` |

## O que ficou de fora ou foi assumido

Nada disso aparece como rascunho na página. Está aqui, e em comentários HTML onde ajuda a achar depois.

1. **Instagram e LinkedIn.** Não há URL na conversa de WhatsApp nem no briefing de novembro. O PDF de agosto cita `@braccamkt`, sem confirmação. Ícones e links de rede não entram.
2. **Razão social, CNPJ e endereço.** Não publicados. A privacidade trata a Bracca como responsável e usa `atendimento@bracca.com.br`.
3. **Encarregado (DPO).** Sem nome. Pedidos vão para o mesmo e-mail.
4. **Contatos.** E-mail público: `atendimento@bracca.com.br`. `marcus@bracca.com.br` aparece na página de contato, em segundo plano. O WhatsApp `+55 11 94266-7839` permanece porque está no site no ar e na assinatura de novembro — a conversa de WhatsApp de dezembro não trouxe telefone, mas o número já existia. Não há ícone de rede social.
5. **Bios e conquistas.** Texto do `Briefing atletas.docx` (4/12/2026). Onde o WhatsApp de 26/11 divergia, o docx venceu: Yasmin é Top 08 da Liga MEO Surf 2026 (não Top 10) e campeã de Melhor Onda (não bicampeã). Não publicamos valores, cotas nem a linha comercial “em busca do tricampeonato”.
6. **Fotos.** As de 4/12/2026 são as finais: Juliana (retrato), Rodrigo com o certificado Guinness, Yasmin no campo. As de 26/11 ficaram de fora. Não há texto sobreposto nas fotos. O cliente pediu fotos da pessoa; a de Yasmin enviada como final inclui a prancha, e foi essa que entrou.
7. **OLAS.** Não há vetor do logo (os arquivos ficam em Portugal, segundo o Marcus). Entraram os JPEGs de 4/12, emoldurados, com legenda fora da imagem. O texto de etapas, Imbituba, Laguna, Cabo Blanco e a parceria com o Movimento Big Waves Brasil vem do portfólio 2027 e da própria arte. Calendário do Pro Tour marcado como sujeito a confirmação, como no deck. Sem cotas nem valores.
8. **Portfólio 2027.** Usado no que combina com novembro: esporte como plataforma de negócios, OLAS, valor para marcas em posicionamento e relacionamento. Não entrou o rótulo “agência”, nem “Marketing · Business e Sports” como arquitetura de marca, nem o método de três passos (Entender / Construir / Entregar), que cede ao de quatro passos de novembro.
9. **Logos de clientes.** SPSURF, IC Group, Hawaii Eco Divers, Afinder e PreparaSurf. PreparaSurf segue sem vetor (JPG de 400×400). Esperia e a foto do Mineirinho não entram. A autorização é a do site atual.
10. **Parceiros financeiros.** Disclaimer genérico. Nenhum nome.
11. **Marcus Braccaioli.** Citado como quem conduz a empresa, e como CEO no fecho do portfólio. Sem biografia.
12. **Outras modalidades.** A frase sobre corrida, futebol, esportes urbanos, aquáticos e automobilismo é possibilidade, não case. Não há foto desses esportes.
13. **Crédito.** Rodapé “Site por UQBITZ”, com link para `https://uqbitz.com`.
14. **Wordmark.** Script `bracca-clean.svg`. Selos “Marketing / Business e Sports” não entram no header.
15. **Formulário.** Destino `atendimento@bracca.com.br`, via FormSubmit. A primeira submissão dispara um e-mail de ativação que precisa ser clicado. Ver a seção Formulário.
16. **Hero.** Tipográfico. As fotos reais ficam nos atletas e nas artes OLAS. Não há still multiesporte autorizado.

## Imagens e fontes

Fotos em WebP, na largura do original ou menor. O SVG da marca e o da SP Surf foram simplificados (de ~23 KB e ~18 KB para ~8 KB). Fraunces e Outfit estão em `assets/fonts/` sob a SIL Open Font License (`assets/fonts/OFL.txt`). Não há chamada ao Google Fonts em tempo de execução.
