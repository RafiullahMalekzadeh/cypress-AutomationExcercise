describe('Add to Cart Test', () => {
  it('Should add a product to the cart successfully', () => {

    // Visit products page
    cy.visit('https://automationexercise.com/products');

    // Hover and click 'Add to cart' on the first product
    cy.get('.product-image-wrapper').first().trigger('mouseover');
    cy.contains('Add to cart').first().click();

    // Click the "View Cart" button in popup
    cy.contains('View Cart').click();

    // Verify the cart is not empty
    cy.get('.cart_info').should('be.visible');
    cy.get('.cart_description').should('have.length.greaterThan', 0);

  });
});


