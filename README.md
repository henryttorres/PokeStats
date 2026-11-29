# PokeStats

Aplicativo mobile desenvolvido com **Ionic + Angular (NgModules)** que consulta a **PokéAPI** para sortear e exibir informações de Pokémon aleatórios em duas telas independentes.

## Objetivo

Permitir que o usuário sorteie Pokémon aleatórios (IDs inteiros de `1` a `100`) a partir de duas telas distintas e independentes, exibindo a imagem oficial (sprite), o nome e o peso convertido de hectogramas para quilogramas (`kg`), com indicação de carregamento e tratamento de falhas de conexão.

## Funcionalidades

- **Tela 1 — Pokémon Aleatório**: botão **Buscar Pokémon** que sorteia um ID entre `1` e `100`, consulta a PokéAPI e exibe sprite oficial (`sprites.front_default`), nome e peso em `kg`.
- **Tela 2 — Outro Pokémon Aleatório**: segunda tela acessível pela barra de abas inferior, com botão **Buscar Outro Pokémon** e estado totalmente independente da Tela 1.
- **Conversão automática de peso**: converte o campo `weight` (hectogramas) para quilogramas (`weight / 10`).
- **Estados de interface**: indicador de carregamento (`ion-spinner`) durante as requisições e mensagem amigável em caso de erro de rede ou consulta.

## Tecnologias utilizadas

- Ionic Framework (`@ionic/angular`)
- Angular (arquitetura baseada em **NgModules**, sem componentes standalone)
- TypeScript
- RxJS (`Observable`) e `HttpClient` (`HttpClientModule`)
- HTML5 e SCSS
- [PokéAPI](https://pokeapi.co/) (`GET https://pokeapi.co/api/v2/pokemon/{id}`)

## Estrutura principal do projeto

```text
src/
└── app/
    ├── services/
    │   └── pokemon.service.ts
    ├── home/
    │   ├── home.module.ts
    │   ├── home-routing.module.ts
    │   ├── home.page.ts
    │   ├── home.page.html
    │   └── home.page.scss
    ├── outro-pokemon/
    │   ├── outro-pokemon.module.ts
    │   ├── outro-pokemon-routing.module.ts
    │   ├── outro-pokemon.page.ts
    │   ├── outro-pokemon.page.html
    │   └── outro-pokemon.page.scss
    ├── tabs/
    │   ├── tabs.module.ts
    │   ├── tabs-routing.module.ts
    │   ├── tabs.page.ts
    │   ├── tabs.page.html
    │   └── tabs.page.scss
    ├── app.module.ts
    └── app-routing.module.ts
```

## Como executar o projeto

### Pré-requisitos

- Node.js (v18 ou superior recomendado)
- npm
- Ionic CLI (opcional se usar `npx ionic serve`, ou instale globalmente com `npm install -g @ionic/cli`)

### Passo a passo

1. Clone o repositório:
   ```bash
   git clone https://github.com/henryttorres/PokeStats.git
   cd PokeStats
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o aplicativo em modo de desenvolvimento:
   ```bash
   ionic serve
   ```
   > Caso não tenha o Ionic CLI instalado globalmente, execute `npx ionic serve` ou `npm start` (o `@ionic/cli` já faz parte das dependências de desenvolvimento do projeto).
   >
   > **Windows PowerShell:** se aparecer erro de permissão de execução de scripts ao rodar `ionic serve`, execute `ionic.cmd serve` ou libere scripts locais com `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

4. Para gerar o build de produção:
   ```bash
   npm run build
   ```
