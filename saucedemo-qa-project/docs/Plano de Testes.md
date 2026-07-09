# Plano de Testes

- Especificação do projeto

Realizar testes na aplicação Sauce Demo, simulando o fluxo de compra de um usuário desde o acesso ao sistema até a finalização do checkout. O objetivo é validar as principais funcionalidades da aplicação, identificar possíveis falhas e documentar os resultados obtidos durante a execução dos testes.

---

- Tipos de testes

Inicialmente serão executados testes manuais, com o objetivo de compreender o funcionamento da aplicação, suas regras de negócio, fluxos de navegação e comportamento esperado. Durante essa etapa também serão realizados testes funcionais e exploratórios para validar as funcionalidades principais e identificar possíveis inconsistências. Após a conclusão e documentação dos testes manuais, será desenvolvida uma suíte de testes automatizados utilizando Cypress, automatizando os cenários mais críticos da aplicação.

---

- Estratégia de testes

Os testes serão executados seguindo o fluxo principal do usuário dentro da aplicação, priorizando as funcionalidades essenciais para a conclusão de uma compra.

1. Validar o acesso ao sistema utilizando credenciais válidas, verificando se o usuário é autenticado corretamente.

2. Validar a listagem de produtos, garantindo que as informações sejam exibidas corretamente.

3. Adicionar um ou mais produtos ao carrinho e verificar se os itens selecionados, quantidades e valores são apresentados corretamente.

4. Acessar o carrinho de compras e validar a integridade das informações antes de prosseguir para o checkout.

5. Realizar o processo de checkout, preenchendo os dados obrigatórios do comprador e verificando se o sistema permite avançar corretamente para a etapa de confirmação.

Após a execução dos testes manuais, os cenários críticos serão automatizados utilizando Cypress para possibilitar futuras execuções de regressão.

---

---

- Estimativa de tempo

| Atividade | Tempo estimado |
| --- | --- |
| Análise da aplicação | 30 minutos |
| Elaboração do plano de testes | 30 minutos |
| Criação dos casos de teste | 1 hora |
| Execução dos testes manuais | 1 a 2 horas |
| Registro de evidências e bugs | 30 minutos |
| Automação dos cenários com Cypress | 3 a 5 horas |
