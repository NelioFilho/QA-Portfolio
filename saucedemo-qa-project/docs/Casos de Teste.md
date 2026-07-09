# Caso de Teste 01 - Login com usuário válido

### Objetivo do teste:

Validar que um usuário com credenciais válidas consegue acessar o sistema.

### Pré-condições:

- Usuário está na tela de login.
- Possuir um usuário e senha válidos.

### Steps & Results:

- Informar um usuário válido ⇒ Campo preenchido corretamente.
- Informar uma senha válida ⇒ Campo preenchido corretamente.
- Clicar no botão **Login** ⇒ Sistema autentica o usuário e redireciona para a página de produtos.

---

# Caso de Teste 02 - Visualização da lista de produtos

### Objetivo do teste:

Validar que os produtos são exibidos corretamente após o login.

### Pré-condições:

- Usuário autenticado no sistema.

### Steps & Results:

- Acessar a página de produtos ⇒ Sistema exibe a listagem de produtos.
- Verificar nome, descrição e preço dos produtos ⇒ Informações exibidas corretamente.
- Verificar botão "Add to cart" ⇒ Botão disponível para todos os produtos.

---

# Caso de Teste 03 - Adicionar produto ao carrinho

### Objetivo do teste:

Validar que um produto pode ser adicionado ao carrinho.

### Pré-condições:

- Usuário autenticado.
- Estar na página de produtos.

### Steps & Results:

- Clicar em **Add to cart** de um produto ⇒ Produto adicionado ao carrinho.
- Verificar o contador do carrinho ⇒ Quantidade atualizada corretamente.
- Acessar o carrinho ⇒ Produto selecionado é exibido corretamente.

---

# Caso de Teste 04 - Remover produto do carrinho

### Objetivo do teste:

Validar que um produto pode ser removido do carrinho.

### Pré-condições:

- Possuir pelo menos um produto no carrinho.

### Steps & Results:

- Acessar o carrinho ⇒ Sistema exibe os produtos adicionados.
- Clicar em **Remove** ⇒ Produto removido do carrinho.
- Verificar contador do carrinho ⇒ Contador atualizado corretamente.

---

# Caso de Teste 05 - Iniciar Checkout

### Objetivo do teste:

Validar que o usuário consegue iniciar o processo de checkout.

### Pré-condições:

- Possuir pelo menos um produto no carrinho.

### Steps & Results:

- Acessar o carrinho ⇒ Sistema exibe os produtos adicionados.
- Clicar em **Checkout** ⇒ Sistema abre a tela de informações do comprador.

---

# Caso de Teste 06 - Preencher informações do comprador

### Objetivo do teste:

Validar o preenchimento das informações obrigatórias para o checkout.

### Pré-condições:

- Estar na tela de Checkout.

### Steps & Results:

- Informar Nome ⇒ Campo preenchido corretamente.
- Informar Sobrenome ⇒ Campo preenchido corretamente.
- Informar CEP ⇒ Campo preenchido corretamente.
- Clicar em **Continue** ⇒ Sistema avança para a tela de revisão do pedido.

---

# Caso de Teste 07 - Revisar pedido

### Objetivo do teste:

Validar que as informações do pedido são exibidas corretamente antes da finalização.

### Pré-condições:

- Informações do comprador preenchidas.

### Steps & Results:

- Verificar produtos listados ⇒ Produtos exibidos corretamente.
- Verificar valores dos produtos ⇒ Valores corretos.
- Verificar valor total da compra ⇒ Total calculado corretamente.
- Clicar em **Finish** ⇒ Sistema finaliza a compra.

---

# Resultado

## ✅Caso de Teste 01 - Login com usuário válido - Aprovado

## ✅Caso de Teste 02 - Visualização da lista de produtos - Aprovado

## ❌Caso de Teste 03 - Adicionar produto ao carrinho - Reprovado

- **Passos:**

Adicionar itens no carrinho e clicar no carrinho para conferir se foi adicionado corretamente

- **Resultado esperado:**

Abrir o menu do carrinho com os dados do item e a quantidade correta

- **Resultado obtido:**

A tela entra em um loop de load da tela e não retorna nenhuma informação.

- **Severidade:**

Alta, a tela do carrinho não carregando faz com que o cliente possa desistir da compra

- **Prioridade**:

Urgente

- **Evidência**
    
    ![1. Quando clico no carrinho.png](..\evidencias\1. Quando clico no carrinho.png)
    
    ![1. Erro retornado.png](..\evidencias\1. Erro retornado.png)
    

## ✅Caso de Teste 04 - Remover produto do carrinho

## ✅Caso de Teste 05 - Iniciar Checkout

## ✅Caso de Teste 06 - Preencher informações do comprador

## ✅Caso de Teste 07 - Revisar pedido