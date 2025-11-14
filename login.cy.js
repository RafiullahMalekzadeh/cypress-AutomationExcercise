describe('AutomationExercise - Login Test', () => {

  it('Should navigate to Login page successfully', () => {
    cy.visit('https://automationexercise.com/');
    cy.contains('Signup / Login').click();
    cy.contains('Login to your account').should('be.visible');
  });

  it('Should show error for invalid login', () => {
    cy.visit('https://automationexercise.com/login');

    cy.get('input[data-qa="login-email"]').type('wrongemail@test.com');
    cy.get('input[data-qa="login-password"]').type('wrongpassword');
    cy.get('button[data-qa="login-button"]').click();

    cy.contains('Your email or password is incorrect!').should('be.visible');
  });

});

