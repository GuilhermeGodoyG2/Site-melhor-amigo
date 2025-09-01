# Petshop Melhor Amigo - Documentação Técnica

## 📋 Descrição do Projeto
Este é um site web responsivo para o Petshop Melhor Amigo, desenvolvido como uma aplicação de página única (SPA) para apresentar serviços de petshop, produtos e informações de contato.

## 🛠️ Tecnologias Utilizadas

### Framework e Linguagens
- **React 19.1.0** - Biblioteca JavaScript para construção de interfaces de usuário
- **JavaScript (ES6+)** - Linguagem de programação principal
- **HTML5** - Estruturação do conteúdo
- **CSS3** - Estilização com pré-processamento

### Ferramentas de Desenvolvimento
- **Vite 6.3.5** - Ferramenta de build e servidor de desenvolvimento rápido
- **ESLint 9.25.0** - Linting e análise de código
- **pnpm 10.4.1** - Gerenciador de pacotes (alternativa ao npm)

### Estilização e UI
- **Tailwind CSS 4.1.7** - Framework CSS utilitário
- **shadcn/ui** - Biblioteca de componentes React acessíveis
- **Lucide React 0.510.0** - Biblioteca de ícones
- **Framer Motion 12.15.0** - Animações e transições

### Dependências Principais
- **React DOM 19.1.0** - Renderização do React no navegador
- **React Router DOM 7.6.1** - Roteamento para aplicações React
- **React Hook Form 7.56.3** - Gerenciamento de formulários
- **Zod 3.24.4** - Validação de dados
- **@radix-ui** - Componentes primitivos acessíveis

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior) - [Download](https://nodejs.org/)
- **pnpm** (recomendado) ou **npm**
- **Git** (opcional, para clonar o repositório)

### Verificando as versões instaladas:
```bash
node --version
pnpm --version
# ou
npm --version
```

## 🚀 Instalação e Execução

### 1. Clonando o Repositório (se aplicável)
```bash
git clone <url-do-repositorio>
cd petshop-melhor-amigo
```

### 2. Instalando Dependências

#### Usando pnpm (recomendado):
```bash
pnpm install
```

#### Ou usando npm:
```bash
npm install
```

### 3. Executando em Modo de Desenvolvimento
```bash
# Usando pnpm
pnpm dev

# Ou usando npm
npm run dev
```

O servidor de desenvolvimento será iniciado em `http://localhost:5173` (porta padrão do Vite).

### 4. Build para Produção
```bash
# Usando pnpm
pnpm build

# Ou usando npm
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

### 5. Preview do Build de Produção
```bash
# Usando pnpm
pnpm preview

# Ou usando npm
npm run preview
```

### 6. Executando o Site Offline

Após gerar o build de produção, você pode servir os arquivos estáticos localmente:

#### Opção 1: Usando um servidor HTTP simples
```bash
# Instalar um servidor HTTP global
npm install -g http-server

# Navegar para a pasta dist
cd dist

# Servir os arquivos
http-server -p 8080
```

#### Opção 2: Usando Python (se instalado)
```bash
# Python 3
cd dist
python -m http.server 8080

# Python 2
cd dist
python -m SimpleHTTPServer 8080
```

#### Opção 3: Usando PHP (se instalado)
```bash
cd dist
php -S localhost:8080
```

O site estará disponível em `http://localhost:8080`.

## 📁 Estrutura do Projeto

```
petshop-melhor-amigo/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── happy-pets.png
│   │   ├── pet-grooming.jpg
│   │   ├── pet-food.jpg
│   │   ├── racaopremium.png
│   │   ├── tosa.png
│   │   ├── banho.png
│   │   ├── brinquedos.png
│   │   └── produtos.png
│   ├── components/
│   │   └── ui/          # Componentes shadcn/ui
│   ├── hooks/
│   ├── lib/
│   │   └── utils.js
│   ├── App.css
│   ├── App.jsx         # Componente principal
│   ├── index.css
│   └── main.jsx        # Ponto de entrada
├── index.html
├── package.json
├── pnpm-lock.yaml
├── vite.config.js
└── README.md
```

## 🎨 Funcionalidades do Site

- **Página Inicial**: Hero section, serviços em destaque, seção "Sobre Nós"
- **Produtos e Serviços**: Lista de produtos com imagens e preços
- **Galeria**: Exibição de fotos dos pets atendidos
- **Contato**: Formulário de contato e informações
- **Navegação Responsiva**: Menu adaptável para mobile e desktop
- **Design Responsivo**: Otimizado para todos os dispositivos

## 🔧 Scripts Disponíveis

- `dev` - Inicia o servidor de desenvolvimento
- `build` - Gera build de produção
- `preview` - Preview do build de produção
- `lint` - Executa análise de código com ESLint

## 🌐 Navegadores Suportados

- Chrome/Chromium (recomendado)
- Firefox
- Safari
- Edge
- Outros navegadores modernos com suporte a ES6+

## 📞 Suporte

Para dúvidas sobre o desenvolvimento ou execução do projeto, consulte a documentação do Vite e React, ou verifique os arquivos de configuração no projeto.

## 📄 Licença

Este projeto é propriedade Guilherme Godoy "g2fullstack@gmail.com Todos os direitos reservados © 2025.