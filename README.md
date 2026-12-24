# Plataforma de Apostas para Amigos - Lutadores

## Visão Geral
Uma plataforma completa de apostas para lutadores amigos, com:
- Criar e gerenciar apostas entre amigos
- Integração com gateway de pagamento Asaas (PIX)
- Deploy fácil no Vercel
- Interface responsiva e moderna

## Estrutura do Projeto

```
/bet/
├── src/
│   ├── app/           # Routes e páginas Next.js 14+ (app directory)
│   ├── components/    # Componentes React reutilizáveis
│   │   ├── bets/      # Componentes de apostas (BetCard, CreateBetForm)
│   │   └── payments/  # Componentes de pagamento (PaymentForm)
│   └── pages/api/     # Routes da API (endpoint Asaas)
├── package.json       # Dependências do projeto
├── tailwind.config.ts # Configuração do TailwindCSS
├── tsconfig.json      # Configuração TypeScript
└── next.config.ts     # Configuração Next.js
```

## Funcionalidades

### 1. Criar Apostas
- Acesse a página Dashboard
- Preencha o formulário "Nova Aposta":
  - Título da aposta
  - Valor (em R$)
  - Nome do oponente
  - Descrição opcional
- Clique em "Criar Aposta"

### 2. Pagamentos via Asaas (PIX)
- Na lista de apostas, clique no botão de visualizar pagamento
- Informe o e-mail para recebimento do PIX
- O pagamento será processado via Asaas
- Após aprovação, a aposta será marcada como "ativa"

### 3. Gerenciamento
- Todas as apostas são salvas no localStorage
- Status das apostas: Pending, Active, Won, Lost
- Interface moderna com TailwindCSS e Geist fonts

## Deploy no Vercel

### Passo 1: Preparar variáveis de ambiente
1. Crie uma conta em https://vercel.com
2. Conecte seu repositório GitHub
3. Configure as variáveis de ambiente no painel do Vercel:

```
NEXT_PUBLIC_ASAAS_API_KEY=sua_chave_api_aaas_aqui
```

### Passo 2: Deploy
1. No Vercel, clique em "New Project"
2. Import o repositório `bet`
3. Framework Detection: Next.js (detectado automaticamente)
4. Click "Deploy"

### Passo 3: Configurar domínio (opcional)
- Adicione seu domínio nas configurações do Vercel
- Configure os DNS records conforme instruções

## Configuração do Gateway Asaas

### 1. Cadastro
1. Acesse https://www.asaas.com/ e crie uma conta
2. Vá até "Configurações" > "API"
3. Gere uma nova chave de API
4. Copie a chave para as variáveis de ambiente do Vercel

### 2. Funcionamento
- O sistema cria um cliente Asaas automaticamente com o e-mail informado
- Gera um pagamento PIX com vencimento em 24 horas
- Retorna link de pagamento, QR Code e link do boleto
- O pagamento deve ser aprovado para a aposta ficar ativa

### 3. Testes
- Use a chave de teste da Asaas para desenvolvimento
- Chave de teste começa com `test_`
- Pagamentos de teste podem ser feitos pelo sandbox da Asaas

## Tecnologias Utilizadas

- **Next.js 16** - Framework React
- **React 19** - Biblioteca UI
- **TailwindCSS 4** - Styling
- **TypeScript** - Tipagem segura
- **Asaas API** - Gateway de pagamentos (PIX)
- **LocalStorage** - Persistência de dados (demo)

## Próximos Passos

1. Substituir o `localStorage` por banco de dados real (Supabase, Firebase, etc.)
2. Implementar autenticação de usuários
3. Adicionar mais tipos de pagamento (Cartão, Boleto)
4. Criar sistema de resultados de apostas
5. Implementar withdrawal/ saque de ganhos

## Licença
Este projeto está under development para plataforma de apostas entre lutadores.