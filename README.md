# KOPCODE — Página de Vendas

Landing page institucional e comercial da **KOPCODE**, desenvolvida para ser usada no link da bio do Instagram. Design escuro, responsivo e original, com animações leves e carregamento rápido.

## Produtos

- **Agenda KOPCODE:** https://agenda.kopcode.com.br
- **KOPCODE Menu:** https://menu.kopcode.com.br
- **Desenvolvimento sob medida:** formulário de briefing na própria página.

## Arquivos

- `index.html` — conteúdo, SEO e estrutura semântica.
- `styles.css` — identidade visual, responsividade e animações.
- `script.js` — rolagem, menu, interações e briefing de orçamento.
- `favicon.svg` — marca vetorial.
- `vercel.json` — configuração para hospedagem na Vercel.

Sem dependências de JavaScript, sem build e sem necessidade de banco de dados. As fontes são obtidas do Google Fonts; há fontes alternativas locais.

## Publicação na Vercel

1. Na Vercel, clique em **Add New > Project** e importe `KOPSELL/KOPCODE-PAGINA-DE-VENDAS`.
2. Framework Preset: **Other**.
3. Build Command: deixe vazio. Output Directory: deixe vazio (raiz do repositório).
4. Clique em **Deploy**.
5. Use o domínio publicado como link da bio do Instagram. Você também pode configurar um domínio próprio posteriormente.

O site é estático, portanto pode ser hospedado também no Netlify ou GitHub Pages (ajustando paths absolutos se publicar em subdiretório).

## Contato e geração de orçamento

No arquivo `script.js`, no início, existe:

```js
const CONTACT = Object.freeze({
  whatsapp: "",
  instagram: ""
});
```

Preencha apenas **contatos verificados da KOPCODE**:

- `whatsapp`: número com código do país + DDD + telefone, só dígitos. Ex.: `5551999999999` (apenas exemplo, não é número da empresa).
- `instagram`: endereço HTTPS real do perfil da empresa. Ex.: `https://www.instagram.com/seu_perfil/`.

Depois disso, o resultado do formulário oferece links diretos para os canais configurados. Enquanto não são fornecidos, o formulário oferece **Copiar mensagem** e **Compartilhar** (se suportado pelo dispositivo). **Não são coletados nem enviados leads para servidor**; o cliente deve compartilhar a mensagem.

## Sobre as imagens dos sistemas

Os painéis e celulares apresentados na página são **representações ilustrativas**, criadas com HTML/CSS. Não são capturas reais dos produtos e não prometem funções específicas em todos os planos. Os produtos podem ser visitados nos links oficiais acima.

## Qualidade

- Layout responsivo para telas pequenas e grandes.
- Menu acessível, navegação por teclado, foco visível, campos com rótulos.
- Respeito a `prefers-reduced-motion`.
- Animações via CSS e IntersectionObserver, sem bibliotecas pesadas.
- Metadados Open Graph para compartilhamento e estrutura semântica.
- Formulário sem dependência de servidor, com saída segura usando `textContent`.

© KOPCODE.