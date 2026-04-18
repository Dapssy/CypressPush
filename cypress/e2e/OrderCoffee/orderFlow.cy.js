/// <reference types="cypress" />

import OrderPage from '../../PagesOrder/OrderPage'

describe('Login Test', () => {

  it.only('Order Flow', () => {
    
    OrderPage.order('dapssyola@gmail.com', 'Olayinka1')
    //cy.contains('Invalid login credentials')
  })

   
})



