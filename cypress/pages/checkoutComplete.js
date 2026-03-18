import * as url_data from "../fixtures/frontend/urls.json"

export class CheckoutCompletePage{
    get titleText(){
        return cy.get('[data-test="title"]')
    }
    get successImg(){
        return cy.get('[data-test="pony-express"]')
    }
    get successMessageText(){
        return cy.get('[data-test="complete-header"]')
    }
    get successMessageDescriptionText(){
        return cy.get('[data-test="complete-text"]')
    }
    get backHomeButton(){
        return cy.get('[data-test="back-to-products"]')
    }

    correct_url() {
        cy.url().should('include', url_data.checkout_complete_url)
    }

    correct_elements_are_visible() {
        this.titleText.should('be.visible').and('have.text', 'Checkout: Complete!')
        this.successImg.should('be.visible')
        this.successMessageText.should('be.visible').and('have.text', 'Thank you for your order!')
        this.successMessageDescriptionText.should('be.visible').and('have.text', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!')
        this.backHomeButton.should('be.visible').and('have.text', 'Back Home')
    }

    click_back_home_button(){
        this.backHomeButton.click()
    }
}

export const onCheckoutCompletePage = new CheckoutCompletePage()