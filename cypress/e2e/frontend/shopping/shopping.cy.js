import * as helper from "../../../support/helpers/helper.js"

import * as user_data from "../../../fixtures/frontend/users_data.json"
import { onLoginPage } from "../../../pages/LoginPage"
import { onInventoryPage } from "../../../pages/inventoryPage"
import { onCartPage } from "../../../pages/cartPage";
import { onCheckoutStepOnePage } from "../../../pages/checkoutStepOnePage";
import { onCheckoutStepTwoPage } from "../../../pages/checkoutStepTwoPage";
import { onCheckoutCompletePage } from "../../../pages/checkoutComplete";

describe("Shopping tests", () => {
    var item_index = helper.random_item_index()
    var item_index2 = helper.random_item_index()
    if(item_index2 === item_index){
        item_index2 = helper.random_item_index()
    }

    const checkout_information = helper.generate_checkout_information()

    beforeEach(() => {
        onLoginPage.visit()
        onLoginPage.login(user_data.standard_user, user_data.password)
    });

    it("Add and remove items to cart", () => {
        onInventoryPage.correct_elements_are_visible()
        onInventoryPage.correct_add_cart_message_by_item_index(item_index)
        onInventoryPage.correct_add_cart_message_by_item_index(item_index2)

        onInventoryPage.click_add_item_to_cart_by_index(item_index)
        onInventoryPage.click_add_item_to_cart_by_index(item_index2)

        onInventoryPage.correct_remove_cart_message_by_item_index(item_index)
        onInventoryPage.correct_remove_cart_message_by_item_index(item_index2)

        onInventoryPage.click_add_item_to_cart_by_index(item_index)
        onInventoryPage.click_add_item_to_cart_by_index(item_index2)

        onInventoryPage.correct_add_cart_message_by_item_index(item_index)
        onInventoryPage.correct_add_cart_message_by_item_index(item_index2)
    });

    it.only('Complete order', () => {
        onInventoryPage.correct_elements_are_visible()
        onInventoryPage.click_add_item_to_cart_by_index(item_index)
        onInventoryPage.click_add_item_to_cart_by_index(item_index2)
        onInventoryPage.click_cart_button()
        
        onCartPage.correct_url()
        onCartPage.correct_elements_are_visible()
        onCartPage.click_checkout_button()

        onCheckoutStepOnePage.correct_url()
        onCheckoutStepOnePage.correct_elements_are_visible()
        onCheckoutStepOnePage.fill_checkout_information(checkout_information.first_name, checkout_information.last_name, checkout_information.postal_code)
        onCheckoutStepOnePage.click_continue_button()

        onCheckoutStepTwoPage.correct_url()
        onCheckoutStepTwoPage.correct_elements_are_visible()
        onCheckoutStepTwoPage.click_finish_button()

        onCheckoutCompletePage.correct_url()
        onCheckoutCompletePage.correct_elements_are_visible()
        onCheckoutCompletePage.click_back_home_button()

        onInventoryPage.correct_url()
    });
});