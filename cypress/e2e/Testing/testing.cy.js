/// <reference types="cypress" />

import LoginPage from '../../pages/LoginPage'



describe('Coffee Shop Login', () => {
  beforeEach(() => {
      cy.visit('https://media-mess-maker.lovable.app/cypress/login')
  })

  it.only('Postive Login Test', () => {
   LoginPage.login('dapssyola@gmail.com', 'Olayinka1')
    cy.contains('Select Your Coffee').should('be.visible')
  })


    it('Negative Login Test Right email, Wrong password', () => {
   cy.get('#login-email').type('dapssyola@gmail.com')
    cy.get('#login-password').type('Olayinka')
    cy.get('#login-submit').click()
    cy.contains('Invalid login credentials').should('be.visible')
  

  })

   it('Negative Login Test Wrong email, Right password', () => {
   cy.get('[name="email"]').type('dapssyoa@gmail.com')
    cy.get('[name="password"]').type('Olayinka1')
    cy.get('#login-submit').click()
    cy.contains('Invalid login credentials').should('be.visible')

  })

   it('Postive Order Flow', () => {
   cy.get('#login-email').type('dapssyola@gmail.com')
    cy.get('#login-password').type('Olayinka1')
    cy.get('#login-submit').click()
    cy.get('#coffee-price-espresso').click()
    cy.get('#btn-size-small').click()
    cy.get('[name="deliveryAddress"]').type('123 Main Street')
    cy.get('#btn-place-order').click()
    cy.contains('Order placed')
  
  })
    });

it('LogOut', function() {
  cy.visit('https://media-mess-maker.lovable.app/cypress/login')
  
  cy.get('[name="email"]').type('dapssyola@gmail.com');
  cy.get('[name="password"]').type('Olayinka1');
  cy.get('#login-submit').click();
  cy.get('#btn-logout').click();
  cy.contains('Oladapo').should('be.visible');
}); 
      