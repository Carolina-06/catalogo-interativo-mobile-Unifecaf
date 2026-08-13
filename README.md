# Catálogo Interativo Mobile — Listagem de Produtos por Categoria

Aplicativo mobile desenvolvido em **React Native** com **Expo**, para a disciplina de Mobile Development. O app simula o catálogo de uma loja online, com login (com validação), listagem de produtos por categoria (masculino/feminino), tela de detalhes e logout.

## 🚀 Tecnologias utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Axios](https://axios-http.com/) — consumo da API REST
- [Redux Toolkit](https://redux-toolkit.js.org/) — gerenciamento de estado (autenticação)
- [React Navigation](https://reactnavigation.org/) — Stack Navigator + Material Top Tabs
- API pública: [DummyJSON](https://dummyjson.com/docs)

## 📱 Funcionalidades

- **Login**: validação de e-mail (formato válido) e senha (mínimo 4 caracteres e ao menos 2 números), com dados do usuário armazenados temporariamente via Redux Toolkit.
- **Listagem de produtos por categoria**: abas "Masculino" e "Feminino", cada uma com filtro por subcategoria (camisas, sapatos, relógios / bolsas, vestidos, joias, sapatos, relógios).
- **Consumo de API real**: requisições via Axios para `https://dummyjson.com/products/category/{categoria}`.
- **Tela de detalhes do produto**: nome, descrição, preço (convertido para R$), desconto e imagem, buscados via `https://dummyjson.com/products/{id}`.
- **Tratamento de estados**: loading (spinner), erro (com botão "Tentar novamente") e lista vazia.
- **Logout**: com confirmação, limpa os dados armazenados no Redux e retorna à tela de login.

## 📂 Estrutura do projeto

Estudo_de_Caso/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── screens/
    ├── LoginScreen.tsx
    ├── MasculinoScreen.tsx
    ├── FemininoScreen.tsx
    ├── CategoryProductList.tsx
    └── ProductDetailScreen.tsx
├── services/
│   └── api.ts            # instância do Axios, chamadas à API e conversão de moeda
├── store/
│   ├── store.ts            # configuração do Redux Toolkit
│   └── slices/
│       └── authSlice.ts    # slice de autenticação (login/logout)
└── navigation/
    ├── AppNavigator.tsx    # Stack principal (Login <-> App)
    └── ProductsTabs.tsx    # Abas Masculino/Feminino + botão de logout
    

Essa organização separa claramente **lógica de negócio** (`services`, `store`), **navegação** (`navigation`), **estilização/renderização** (`screens`), seguindo boas práticas de arquitetura em React Native.

## 🔧 Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS, 18 ou superior)
- App **Expo Go** instalado no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Passo a passo

```bash
# 1. Clonar o repositório
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO

# 2. Instalar as dependências
npm install

# 3. Rodar o projeto
npx expo start
```

Após o `npx expo start`, um QR code aparecerá no terminal:

- **Celular físico**: abra o app Expo Go e escaneie o QR code (celular e computador precisam estar na mesma rede Wi-Fi).
- **Emulador Android**: pressione `a` no terminal.
- **Simulador iOS**: pressione `i` no terminal (necessário macOS).


Trabalho desenvolvido para a disciplina **Mobile Development** — UniFECAF.
