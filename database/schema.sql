
SET NAMES utf8mb4;

DROP DATABASE IF EXISTS minha_ong;

CREATE DATABASE minha_ong
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE minha_ong;

-- 1. Tabela de doadores
CREATE TABLE doador (
    id_doador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE,
    telefone VARCHAR(20),
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabela de categorias
CREATE TABLE categoria (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(80) NOT NULL UNIQUE,
    descricao VARCHAR(255)
);

-- 3. Tabela de famílias beneficiadas
CREATE TABLE familia (
    id_familia INT AUTO_INCREMENT PRIMARY KEY,
    nome_responsavel VARCHAR(150) NOT NULL,
    telefone VARCHAR(20),
    bairro VARCHAR(100),
    quantidade_pessoas INT NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_familia_pessoas
        CHECK (quantidade_pessoas > 0)
);

-- 4. Tabela de doações
CREATE TABLE doacao (
    id_doacao INT AUTO_INCREMENT PRIMARY KEY,
    id_doador INT NOT NULL,
    data_doacao DATE NOT NULL,
    observacao VARCHAR(255),
    CONSTRAINT fk_doacao_doador
        FOREIGN KEY (id_doador)
        REFERENCES doador(id_doador)
);

-- 5. Tabela de itens
CREATE TABLE item (
    id_item INT AUTO_INCREMENT PRIMARY KEY,
    id_categoria INT NOT NULL,
    nome VARCHAR(120) NOT NULL,
    unidade VARCHAR(30) NOT NULL,
    CONSTRAINT fk_item_categoria
        FOREIGN KEY (id_categoria)
        REFERENCES categoria(id_categoria),
    CONSTRAINT uq_item_categoria
        UNIQUE (id_categoria, nome)
);

-- 6. Tabela de doações financeiras recebidas
CREATE TABLE doacao_financeira (
    id_doacao_financeira INT AUTO_INCREMENT PRIMARY KEY,
    id_doacao INT NOT NULL UNIQUE,
    valor DECIMAL(10,2) NOT NULL,
    forma_pagamento ENUM(
        'PIX', 'DINHEIRO', 'TRANSFERENCIA', 'CARTAO', 'OUTRO'
    ) NOT NULL,
    data_recebimento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_doacao_valor
        CHECK (valor > 0),
    CONSTRAINT fk_financeira_doacao
        FOREIGN KEY (id_doacao)
        REFERENCES doacao(id_doacao)
);

-- 7. Tabela associativa entre doações e itens
CREATE TABLE doacao_item (
    id_doacao INT NOT NULL,
    id_item INT NOT NULL,
    quantidade INT NOT NULL,
    PRIMARY KEY (id_doacao, id_item),
    CONSTRAINT chk_doacao_item_quantidade
        CHECK (quantidade > 0),
    CONSTRAINT fk_doacao_item_doacao
        FOREIGN KEY (id_doacao)
        REFERENCES doacao(id_doacao)
        ON DELETE CASCADE,
    CONSTRAINT fk_doacao_item_item
        FOREIGN KEY (id_item)
        REFERENCES item(id_item)
);

-- 8. Tabela de entregas às famílias
CREATE TABLE entrega (
    id_entrega INT AUTO_INCREMENT PRIMARY KEY,
    id_familia INT NOT NULL,
    data_entrega DATE NOT NULL,
    observacao VARCHAR(255),
    CONSTRAINT fk_entrega_familia
        FOREIGN KEY (id_familia)
        REFERENCES familia(id_familia)
);

-- 9. Tabela associativa entre entregas e itens
CREATE TABLE entrega_item (
    id_entrega INT NOT NULL,
    id_item INT NOT NULL,
    quantidade INT NOT NULL,
    PRIMARY KEY (id_entrega, id_item),
    CONSTRAINT chk_entrega_item_quantidade
        CHECK (quantidade > 0),
    CONSTRAINT fk_entrega_item_entrega
        FOREIGN KEY (id_entrega)
        REFERENCES entrega(id_entrega)
        ON DELETE CASCADE,
    CONSTRAINT fk_entrega_item_item
        FOREIGN KEY (id_item)
        REFERENCES item(id_item)
);

-- 10. Tabela de auxílios financeiros às famílias
CREATE TABLE auxilio_financeiro (
    id_auxilio INT AUTO_INCREMENT PRIMARY KEY,
    id_familia INT NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    data_auxilio DATE NOT NULL,
    forma_pagamento ENUM(
        'PIX', 'DINHEIRO', 'TRANSFERENCIA', 'OUTRO'
    ) NOT NULL,
    observacao VARCHAR(255),
    CONSTRAINT chk_auxilio_valor
        CHECK (valor > 0),
    CONSTRAINT fk_auxilio_familia
        FOREIGN KEY (id_familia)
        REFERENCES familia(id_familia)
);

-- Fim do schema da ONG
