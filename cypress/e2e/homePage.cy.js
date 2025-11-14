describe('AutomationExercise - Home Page Test', () => {
  it('Should load the homepage successfully', () => {
    cy.visit('https://automationexercise.com/')

    cy.get('body').should('be.visible')

    // Example check
    cy.contains('Home').should('be.visible')
  })
})

