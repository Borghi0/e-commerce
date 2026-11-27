# E-commerce — Sistema de Gerenciamento

## 1. Saaron

**Comércio eletrônico (E-commerce)**

## 2. Integrantes da equipe

- João Pedro Trevisan Borghi

## 3. Descrição da aplicação

Este projeto consiste no desenvolvimento de uma aplicação de e-commerce utilizando Node.js, Express.js e MongoDB.

O sistema permite o cadastro, a consulta, a atualização e a exclusão de categorias, produtos e vendedores. Também possui um sistema de cadastro e autenticação de usuários, com gerenciamento de sessões para controlar o acesso às funcionalidades da aplicação.

O código segue o padrão MVC, faz validação de campos obrigatórios e realiza tratamento de exceções. As senhas dos usuários são armazenadas de forma criptografada utilizando bcrypt.

## 4. Entidades

O sistema possui as seguintes entidades:

- **Categoria:** armazena informações sobre as categorias dos produtos.
- **Produto:** representa os produtos disponíveis no sistema.
- **Vendedor:** representa os vendedores cadastrados.
- **Usuário:** armazena os dados dos usuários cadastrados.

## 5. Principais funcionalidades

- Cadastro de categorias, produtos e vendedores.
- Consulta dos registros cadastrados.
- Atualização de registros existentes.
- Exclusão de registros.
- Cadastro de usuários.
- Login e logout de usuários.
- Gerenciamento de sessões para manter a autenticação.
- Proteção de páginas e rotas que exigem autenticação.
- Armazenamento de senhas utilizando hash com bcrypt.
- Validação de campos obrigatórios.
- Integração com o banco de dados MongoDB.
- Tratamento de exceções.
- Registro de erros em arquivo de log.
- Interface web para interação com as funcionalidades do sistema.

## 6. Tecnologias e requisitos necessários

Para executar o projeto, é necessário ter instalado:

- **Node.js**
- **MongoDB**

O projeto utiliza as seguintes dependências:

- **Express**

- **MongoDB Driver**

- **Express-session**

- **bcrypt**

## 7. Instalação das dependências

Clone o repositório ou extraia os arquivos do projeto para uma pasta local.

Abra o terminal na pasta raiz do projeto e execute:

```bash
npm install
```

Quando executado, esse comando deve instalar as dependências declaradas no arquivo `package.json`.

## 8. Configuração do MongoDB

O projeto utiliza o MongoDB para armazenar os dados das categorias, dos produtos dos vendedores e dos usuários.

### Opção A — MongoDB local

1. Instale o MongoDB Community Server.
2. Inicie o serviço do MongoDB.
3. Configure a aplicação para utilizar a conexão local:

```text
mongodb://127.0.0.1:27017
```

4. Configure a URI no projeto na linha 3 do arquivo ```src/database.js```.

### Opção B — MongoDB Atlas

1. Crie uma conta no MongoDB Atlas.
2. Crie um cluster e configure um usuário de banco de dados.
3. Autorize o endereço IP utilizado para a conexão.
4. Copie a URI de conexão fornecida pelo Atlas.
5. Cole a URI na string da linha 3 do arquivo ```src/database.js```.

O banco de dados utilizado pela aplicação é denominado "e-commerce".

## 9. Execução do projeto

Após instalar as dependências e configurar o MongoDB, execute a aplicação a partir da pasta raiz:

```bash
node src/app.js
```
ou
```bash
npm start
```

Aguarde a inicialização e acesse a seguinte URL no navegador:

```text
http://localhost:8080
```

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

## 10. Registro de erros

Os erros ocorridos durante o processamento das requisições são registrados no arquivo:

```text
logs/errors.log
```

O arquivo contém informações como data e horário, tipo de erro, operação realizada e mensagem correspondente.