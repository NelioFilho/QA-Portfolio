describe('Login', () => {
  beforeEach(() => {
    cy.visit('https://sauce-demo.myshopify.com/account/login')
    cy.fixture('user').as('user')
  })

  it('Login realizado com sucesso', function () {
    cy.get('form#customer_login').should('be.visible')

    cy.get('[name="customer[email]"]')
      .should('be.visible')
      .type(this.user.email)

    cy.get('[name="customer[password]"]')
      .should('be.visible')
      .type(this.user.password)

    cy.get('form#customer_login')
      .find('[type="submit"]')
      .should('be.visible')
      .click()

    cy.url().should('include', '/account')
    cy.get('body').should('not.contain', 'Incorrect email or password')
  })
})
