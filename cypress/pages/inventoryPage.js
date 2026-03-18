import * as url_data from "../fixtures/frontend/urls.json"

export class InventoryPage {

    get appLogo() {
        return cy.get('.app_logo')
    }
    get inventoryList() {
        return cy.get('.inventory_list')
    }
    get optionsButton() {
        return cy.get('#react-burger-menu-btn')
    }
    get cartButton() {
        return cy.get('.shopping_cart_link')
    }
    get sortSelect() {
        return cy.get('[data-test="product-sort-container"]')
    }
    get titleText(){
        return cy.get('[data-test="title"]')
    }

    addItemToCartByIndexButton(index){
        return this.itemByIndex(index).find('button')
    }

    itemByIndex(index){
        return cy.get(`[data-test="inventory-list"] > :nth-child(${index})`)
    }

    correct_url() {
        cy.url().should('include', url_data.inventory_url)
    }

    correct_elements_are_visible() {
        this.appLogo.should('be.visible').and('have.text', 'Swag Labs')
        this.optionsButton.should('be.visible')
        this.cartButton.should('be.visible')
        this.sortSelect.should('be.visible')
        this.inventoryList.should('be.visible')
        this.titleText.should('be.visible').and('have.text', 'Products')
    }

    click_add_item_to_cart_by_index(index){
        this.itemByIndex(index).find('button').click()
    }

    correct_add_cart_message_by_item_index(index){
        this.addItemToCartByIndexButton(index)
            .should('be.visible')
            .and('have.text', 'Add to cart')
    }

    correct_remove_cart_message_by_item_index(index){
        this.addItemToCartByIndexButton(index)
            .should('be.visible')
            .and('have.text', 'Remove')
    }

    click_cart_button(){
        this.cartButton.click()
    }

} 


export const onInventoryPage = new InventoryPage()