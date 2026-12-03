# HemoVida - Plataforma de Campanhas e Doações de Sangue

## Sobre o projeto

Está é uma aplicação web desenvolvida como trabalho avaliativo da disciplina de Desenvolvimento Front-end do curso de Sistemas de Informação.

O sistema tem como objetivo divulgar campanhas de doação de sangue, permitindo que usuários realizem agendamentos e acompanhem seu histórico de doações.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- TanStack Query
- Supabase
- PostgreSQL
- Git e GitHub

## Funcionalidades

### Visitante

- Visualizar campanhas ativas.
- Realizar cadastro.
- Realizar login.

### Usuário comum

- Consultar campanhas.
- Realizar agendamentos.
- Acompanhar seus agendamentos.
- Consultar seu histórico de doações.

### Administrador

- Cadastrar, consultar, editar e excluir campanhas.
- Gerenciar agendamentos.
- Cadastrar, consultar, editar e excluir registros de doações dos usuários.

## Banco de dados

O banco de dados foi desenvolvido utilizando Supabase e PostgreSQL, contendo cinco tabelas:

- perfis
- locais_coletas
- campanhas
- doacoes
- agendamentos

As permissões são controladas por políticas de Row Level Security (RLS).

## Como executar o projeto

1. Clone o repositório.
2. Abra a pasta do projeto.
3. Execute `npm install`.
4. Crie um arquivo `.env` utilizando o `.env.example` como referência.
5. Configure a URL e a chave publicável do Supabase.
6. Execute `npm run dev`.
7. Acesse o endereço informado no terminal.

## Scripts SQL

A pasta `database` contém os scripts utilizados na configuração do banco de dados:

- `schema.sql`: criação das tabelas.
- `seed.sql`: inserção dos dados de exemplo.
- `auth.sql`: criação automática de perfis e políticas de acesso.

Para configurar um novo banco de dados vazio, execute os scripts na ordem schema, seed e auth.
