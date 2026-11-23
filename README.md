# Projeto Minha ONG

## Sobre o projeto

Projeto desenvolvido como parte da atividade Projeto Integrador Extensionista II.

O objetivo é criar uma aplicação web para uma ONG, utilizando Vite+ no frontend e Express no backend.

## Tecnologias utilizadas

- JavaScript
- Vite+
- Node.js
- Express
- Dotenv

## Como executar o projeto

### 1. Instalar as dependências

vp install

### 2. Configurar o ambiente

Crie um arquivo `.env` na raiz do projeto com:

PORT=3000

### 3. Iniciar a API

vp run api

### 4. Iniciar o site

Em outro terminal:

vp dev

### 5. Acessar a aplicação

http://localhost:5173

## Endpoint da API

GET /api/health

A API retorna o status de funcionamento e a data e horário da consulta.

## Funcionalidades

- Página inicial da ONG.
- API desenvolvida com Express.
- Verificação de saúde da API.
- Exibição automática do status e horário da consulta.
- Integração entre frontend e backend utilizando proxy do Vite.
