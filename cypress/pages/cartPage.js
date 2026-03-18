import * as url_data from "../fixtures/frontend/urls.json"

export class CartPage{
    get cartList(){
        return cy.get('.cart_list')
    }
    get titleText(){
        return cy.get('[data-test="title"]')
    }
    get qtyText(){
        return cy.get('[data-test="cart-quantity-label"]')
    }
    get descriptionText(){
        return cy.get('[data-test="cart-desc-label"]')
    }
    get continueShoppingButton(){
        return cy.get('[data-test="continue-shopping"]')
    }
    get checkoutButton(){
        return cy.get('[data-test="checkout"]')
    }

    correct_url() {
        cy.url().should('include', url_data.cart_url)
    }

    correct_elements_are_visible() {
        this.titleText.should('be.visible').and('have.text', 'Your Cart')
        this.qtyText.should('be.visible').and('have.text', 'QTY')
        this.descriptionText.should('be.visible').and('have.text', 'Description')
        this.continueShoppingButton.should('be.visible').and('have.text', 'Continue Shopping')
        this.checkoutButton.should('be.visible').and('have.text', 'Checkout')
        this.cartList.should('be.visible')
    }

    click_continue_shopping_button(){
        this.continueShoppingButton.click()
    }

    click_checkout_button(){
        this.checkoutButton.click()
    }
}

export const onCartPage = new CartPage()