class LoginPage {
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

    login(email, password) {
        this.visit();
        this.fillEmail(email);
        this.fillPassword(password);
        this.clickLoginButton();
    }
}       

export default new LoginPage()