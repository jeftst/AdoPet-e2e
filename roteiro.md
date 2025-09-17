Funcionalidade: Cadastro no site Adopet

Cenário: Realizar um cadastro no site com sucesso

Passos:

O usuário acessa a página de cadastro.
O usuário preenche o campo "Nome".
O usuário preenche o campo "E-mail" com um endereço de e-mail válido.
O usuário preenche o campo "Senha" com uma senha válida.
O usuário preenche o campo "Confirmação de Senha" com a mesma senha inserida no passo anterior.
O usuário clica no botão "Cadastrar".

Resultados Esperados:
O sistema processa as informações fornecidas.

Regra de Negócio:
E-mail e senha são campos obrigatórios para o cadastro.

Cenario: Falha na tentativa de cadastro

Passos:

O usuario acessa a pagina de cadastro.
O usuario deixa os campos obrigatorios (nome, email, senha e confirmação de senha) em branco.
O usuario clica no botao "Cadastrar".

Resultados esperados:

O sistema valida os campos obrigatorios em branco.
Osistema exibe mensagens de erro indicando que os campos obrigatorios devem ser preenchidos.


Funcionalidade: Login no site Adopet
Cenario: Login no sistema com sucesso

Passos:

o usuario acessa a pagina do login.
O usuario insere seu email "jef.teste2@teste.com.br" e senha "Teste123" nos campos correspondentes.
o usuario clica no botão "entrar"

Resultados esperados:

O sistema autentica as credenciais fornecidas.
O sistema redireciona o usuario para a pagina "/home".

Funcionalidade: Login no site Adopet
Cenario: Falha no Login do sistema