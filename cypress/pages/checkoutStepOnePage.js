import * as url_data from "../fixtures/frontend/urls.json"

export class CheckoutStepOnePage{
    get titleText(){
        return cy.get('[data-test="title"]')
    }
    get firstNameInput(){
        return cy.get('[data-test="firstName"]')
    }
    get lastNameInput(){
        return cy.get('[data-test="lastName"]')
    }
    get postalCodeInput(){
        return cy.get('[data-test="postalCode"]')
    }
    get continueButton(){
        return cy.get('[data-test="continue"]')
    }
    get cancelButton(){
        return cy.get('[data-test="cancel"]')
    }

    correct_url() {
        cy.url().should('include', url_data.checkout_step_one_url)
    }

    correct_elements_are_visible(){
        this.titleText.should('be.visible').and('have.text', 'Checkout: Your Information')
        this.firstNameInput.should('be.visible')
        this.lastNameInput.should('be.visible')
        this.postalCodeInput.should('be.visible')
        this.continueButton.should('be.visible').and('have.attr', 'value', 'Continue')
        this.cancelButton.should('be.visible').and('have.text', 'Cancel')
    }

    fill_checkout_information(first_name, last_name, postal_code){
        this.firstNameInput.type(first_name)
        this.lastNameInput.type(last_name)
        this.postalCodeInput.type(postal_code)
    }

    click_continue_button(){
        this.continueButton.click()
    }
}

export const onCheckoutStepOnePage = new CheckoutStepOnePage()