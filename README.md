# FinanControl

Aplicativo de gestão financeira pessoal desenvolvido em React + TypeScript.

## Funcionalidades

- Dashboard com saldo, entradas, saídas e gráficos interativos
- Gerenciamento completo de transações (CRUD)
- Filtros por tipo, categoria e busca textual
- Tema claro e escuro
- Dados persistidos no navegador (LocalStorage)
- Layout responsivo para desktop e mobile

## Tecnologias

- React 18
- TypeScript
- Styled-components
- React Router 6
- Recharts
- React Icons
- Vite

## Como executar

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passos

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/financontrol.git

# Entre no diretório
cd financontrol

# Instale as dependências
npm install

# Execute em modo desenvolvimento
npm run dev
```

O aplicativo será aberto em `http://localhost:5173`.

### Build para produção

```bash
npm run build
npm run preview
```

Os arquivos de produção serão gerados na pasta `dist/`.

## Estrutura do projeto

```
src/
├── assets/          # Recursos estáticos
├── components/      # Componentes reutilizáveis
├── context/         # Contextos React (Theme, Finance)
├── hooks/           # Custom hooks
├── pages/           # Páginas da aplicação
├── routes/          # Configuração de rotas
├── services/        # Serviços (LocalStorage)
├── styles/          # Temas e estilos globais
└── utils/           # Utilitários (formatação, categorias)
```

## Licença

MIT
