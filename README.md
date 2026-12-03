# Pedro Fonseca — site pessoal

Perfil profissional interativo desenvolvido com React, TypeScript e Vite. Apresenta a atuação de Pedro Henrique Silveira Fonseca em programação, desenvolvimento de sistemas, APIs e automação, além das empresas que coordena, formação e contatos.

## Estrutura

- `src/sections/`: apresentação, sobre, empresas, experiência, projetos, formação e contato em componentes independentes.
- `src/components/`: elementos compartilhados de navegação e rodapé.
- `src/data/profile.ts`: links e dados públicos em um único lugar.
- `src/styles/`: estilos por seção, navegação lateral no desktop, menu no celular e movimentos com suporte a movimento reduzido.
- `public/`: marcas e imagens otimizadas que entram no build estático.

## Desenvolvimento

```sh
npm install
npm run dev
```

Para validar o build:

```sh
npm run build
```

O Vite gera a versão estática em `docs/`, com caminho base `/` para o endereço pessoal [phsfxx.github.io](https://phsfxx.github.io/). A publicação usa a pasta `docs` da branch `main`.

A seção de projetos consulta os repositórios públicos do GitHub em tempo real e oferece um botão para atualizar a lista. Em caso de indisponibilidade da API, o link para o perfil permanece visível.

## Marca para redes sociais

- `public/brand/mark.svg`: marca vetorial
- `public/brand/avatar.png`: avatar quadrado 1080 × 1080
- `public/brand/avatar-transparent.png`: versão sem fundo

Os PNGs podem ser regenerados com `python tools/generate_brand.py` (Pillow).

## Fontes do conteúdo

As descrições das empresas e os contatos públicos foram conferidos nos sites do [Sabor Caparaó](https://sabor-caparao-site.web.app/) e da [Aurelabs](https://www.aurelabs.com.br/). A formação na UEMG, a atuação como analista de sistemas e a pesquisa acadêmica foram conferidas no [Currículo Lattes](https://busca-cv-lattes.cnpq.br/curriculo/8707674908868752). O cargo de sócio-gerente foi informado por Pedro.
