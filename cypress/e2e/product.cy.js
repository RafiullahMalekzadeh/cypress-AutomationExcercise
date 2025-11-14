describe('AutomationExercise - Products Page Test', () => {

  it('Should open the Products page successfully', () => {
    cy.visit('https://automationexercise.com/');
    cy.contains('Products').click();
    cy.url().should('include', '/products');
    cy.contains('All Products').should('be.visible');
  });

  it('Should search for a product', () => {
    cy.visit('https://automationexercise.com/products');

    cy.get('#search_product').type('Dress');
    cy.get('#submit_search').click();

    cy.contains('Searched Products').should('be.visible');
    cy.get('.productinfo').should('have.length.greaterThan', 0);
  });

});
