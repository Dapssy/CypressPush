class OrderPage {
    visit() {
        cy.visit('https://media-mess-maker.lovable.app/cypress/login');
    }

    fillEmail(email) {
        cy.get('[name="email"]').type(email);
    }   

    fillPassword(password) {
        cy.get('[name="password"]').type(password);
    }

    clickLoginButton() {
        cy.get('#login-submit').click();
    }

    SelectCoffee() {
       cy.get('#coffee-card-cappuccino div.mb-2').click();  
    }
     changeQuantity() {
        cy.get('#order-quantity')
    .click()
    .type('{selectall}3');
    }

    FillAddress() {
        cy.get('[name="deliveryAddress"]').type('Kent street')
    }
   
     PlaceOrderButton() {
        cy.get('#btn-place-order').click()  
    }
    

    order(email, password) {
        this.visit();
        this.fillEmail(email);
        this.fillPassword(password);
        this.clickLoginButton();
        this.SelectCoffee();
        this.changeQuantity();
        this.FillAddress(); 
        this.PlaceOrderButton();
    }
}       

export default new OrderPage()