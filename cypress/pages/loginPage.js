export class LoginPage{
    get usernameInput() { 
        return cy.get('#user-name') 
    }
    get passwordInput() { 
        return cy.get('#password') 
    }
    get loginButton()   { 
        return cy.get('#login-button') 
    }
    get errorMessage()  { 
        return cy.get('[data-test="error"]') 
    }
    get errorImageUsername(){
        return cy.get('form > div:nth-child(1) > svg > path')
    }
    get errorImagePassword(){
        return cy.get('form > div:nth-child(2) > svg > path')
    }

    visit(){
        cy.visit("/")
    }

    login(username, password){
        this.usernameInput.type(username)
        this.passwordInput.type(password)
        this.loginButton.click()
    }

    login_with_empty_username(password){
        this.passwordInput.type(password)
        this.loginButton.click()
    }

    login_with_empty_password(username){
        this.usernameInput.type(username)
        this.loginButton.click()
    }

    click_login_button(){
        this.loginButton.click()
    }

    correct_elements_are_visible(){
        this.usernameInput
            .should("be.visible")
            .and("have.attr", "placeholder", "Username")
        this.passwordInput
            .should("be.visible")
            .and("have.attr", "placeholder", "Password")
        this.loginButton
            .should("be.visible")
            .and("have.attr", "value", "Login")
        this.errorMessage.should("not.exist")
    }

    correct_elements_invalid_user_are_visible(){
        this.errorMessage.should("be.visible")
        this.errorImageUsername.should("be.visible")
        this.errorImagePassword.should("be.visible")
    }

    correct_invalid_username_message(){
        this.errorMessage.should("have.text", "Epic sadface: Username and password do not match any user in this service")
    }

    correct_locked_out_user_message(){
        this.errorMessage.should("be.visible")
        this.errorMessage.should("have.text", "Epic sadface: Sorry, this user has been locked out.")
    }

    correct_empty_username_message(){
        this.errorMessage.should("have.text", "Epic sadface: Username is required")
    }

    correct_empty_password_message(){
        this.errorMessage.should("have.text", "Epic sadface: Password is required")
    }
} 

export const onLoginPage = new LoginPage()