import * as user_data from "../../../fixtures/frontend/users_data.json"
import { onLoginPage } from "../../../pages/LoginPage"
import { onInventoryPage } from "../../../pages/InventoryPage"

describe("Login tests", () => {

    it("should login successfully with valid credentials", () => {
        onLoginPage.visit()
        onLoginPage.correct_elements_are_visible()
        onLoginPage.login(user_data.standard_user, user_data.password)
        onInventoryPage.correct_url()
    });

    it("invalid user should not login", () => {
        onLoginPage.visit()
        onLoginPage.correct_elements_are_visible()
        onLoginPage.login(user_data.invalid_user.username, user_data.invalid_user.password)
        onLoginPage.correct_elements_invalid_user_are_visible()
        onLoginPage.correct_invalid_username_message()
    });

    it("locked out user should not login", () => {
        onLoginPage.visit()
        onLoginPage.correct_elements_are_visible()
        onLoginPage.login(user_data.locked_out_user, user_data.password)
        onLoginPage.correct_elements_invalid_user_are_visible()
        onLoginPage.correct_locked_out_user_message()
    });

    it("empty username should not login", () => {
        onLoginPage.visit()
        onLoginPage.correct_elements_are_visible()
        onLoginPage.login_with_empty_username(user_data.password)
        onLoginPage.correct_elements_invalid_user_are_visible()
        onLoginPage.correct_empty_username_message()
    });

    it("empty password should not login", () => {
        onLoginPage.visit()
        onLoginPage.correct_elements_are_visible()
        onLoginPage.login_with_empty_password(user_data.standard_user)
        onLoginPage.correct_elements_invalid_user_are_visible()
        onLoginPage.correct_empty_password_message()
    });
});