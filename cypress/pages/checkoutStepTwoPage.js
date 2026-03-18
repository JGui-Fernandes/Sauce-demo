import * as url_data from "../fixtures/frontend/urls.json"

export class CheckoutStepTwoPage{
    get titleText(){
        return cy.get('[data-test="title"]')
    }
    get finishButton(){
        return cy.get('[data-test="finish"]')
    }
    get cancelButton(){
        return cy.get('[data-test="cancel"]')
    }
    get qtyText(){
        return cy.get('[data-test="cart-quantity-label"]')
    }
    get descriptionText(){
        return cy.get('[data-test="cart-desc-label"]')
    }
    get cartList(){
        return cy.get('.cart_list')
    }
    get paymentInformationText(){
        return cy.get('[data-test="payment-info-label"]')
    }
    get shippingInformationText(){
        return cy.get('[data-test="shipping-info-label"]')
    }
    get priceTotalText(){
        return cy.get('[data-test="total-info-label"]')
    }    
    get totalPriceText(){
        return cy.get('[data-test="total-label"]')
    }

    correct_url() {
        cy.url().should('include', url_data.checkout_step_two_url)
    }

    correct_elements_are_visible() {
        this.titleText.should('be.visible').and('have.text', 'Checkout: Overview')
        this.qtyText.should('be.visible').and('have.text', 'QTY')
        this.descriptionText.should('be.visible').and('have.text', 'Description')
        this.cartList.should('be.visible')
        this.paymentInformationText.should('be.visible').and('have.text', 'Payment Information:')
        this.shippingInformationText.should('be.visible').and('have.text', 'Shipping Information:')
        this.priceTotalText.should('be.visible').and('have.text', 'Price Total')
        this.totalPriceText.should('be.visible')
        this.finishButton.should('be.visible').and('have.text', 'Finish')
        this.cancelButton.should('be.visible').and('have.text', 'Cancel')
    }

    click_finish_button(){
        this.finishButton.click()
    }
}

export const onCheckoutStepTwoPage = new CheckoutStepTwoPage()