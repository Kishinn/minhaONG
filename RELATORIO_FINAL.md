# PIE II – RELATÓRIO FINAL

## 1. Identificação

- **Seu Nome Completo:** Kayky Baptista
- **ONG/Empresa:** Minha ONG
- **Link do repositório:** https://github.com/Kishinn/minhaONG

## 2. Como rodar o projeto

1. Clonar o repositório:

```bash
git clone https://github.com/Kishinn/minhaONG.git
cd minhaONG
```

2. Instalar as dependências:

```bash
vp install
```

3. Iniciar o XAMPP e ligar o MySQL.

4. Criar o banco de dados `minha_ong` e importar os arquivos SQL do projeto.

5. Configurar o arquivo `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=minha_ong
```

6. Terminal 1 – iniciar a API:

```bash
vp exec node server/index.js
```

7. Terminal 2 – iniciar o frontend:

```bash
vp dev
```

8. Abrir no navegador:

```text
http://localhost:5173
```

**Usuário de demonstração:** Não possui, pois o projeto ainda não conta com login implementado.

## 3. O que funciona e o que ficou pendente

### Funciona

- Estrutura do projeto com Vite+ e Node.js.
- Conexão com o banco de dados MySQL.
- Verificação de funcionamento da API.
- Cadastro e listagem de doadores.
- Edição e exclusão de doadores.
- Listagem de itens e categorias.
- Cadastro de doações vinculadas a doadores.
- Registro de itens e quantidades.
- Listagem de doações cadastradas.
- Persistência dos dados no banco de dados.

### Pendente

- Edição e exclusão de doações.
- Cadastro de vários itens em uma mesma doação.
- Implementação de login e autenticação.
- Proteção das rotas da API.
- Melhorias visuais e adaptação para celulares.
- Mensagens mais detalhadas para erros e operações realizadas.
