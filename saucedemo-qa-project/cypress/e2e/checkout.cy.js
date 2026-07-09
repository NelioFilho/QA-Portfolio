describe('Fluxo de compra', () => {
  beforeEach(() => {
    cy.visit('https://sauce-demo.myshopify.com/')
  })

  it('Adicionar produto ao carrinho e iniciar o checkout', () => {
    cy.contains('a', 'Catalog').should('be.visible').click()
    cy.url().should('include', '/collections')

    cy.get('a[href*="/products/"]')
      .first()
      .should('be.visible')
      .click()

    cy.url().should('include', '/products')

    cy.get('#add')
      .should('be.visible')
      .and('not.be.disabled')
      .click()

    cy.get('.toggle-drawer')
      .should('be.visible')
      .click()

    cy.get('[name="checkout"]')
      .should('be.visible')
      .and('not.be.disabled')
      .click()

    cy.url().should('include', '/checkout')
  })
})
