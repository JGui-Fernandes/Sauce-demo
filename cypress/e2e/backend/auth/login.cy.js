import login_data from '../../../fixtures/backend/login_data.json'
import * as helper_login from '../../../support/helpers/helper_login'

describe('Login API Test', () => {

    it('Login with valid credentials', () => {
        const loginUser = login_data.admin
        helper_login.request_login(loginUser)
        .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('token')
        })
    })

    it('Login with empty credentials', () => {
        const loginUser = login_data.empty_credentials
        helper_login.request_login(loginUser)
        .then((response) => {
            helper_login.expect_login_bad_credentials_response(response)
        })
    })

    it('Login with incorrect password', () => {
        const loginUser = login_data.incorrect_password
        helper_login.request_login(loginUser)
        .then((response) => {
            helper_login.expect_login_bad_credentials_response(response)
        })
    })

    it('Login with missing username', () => {
        const loginUser = login_data.missing_username
        helper_login.request_login(loginUser)
        .then((response) => {
            helper_login.expect_login_bad_credentials_response(response)
        })
    })

    it('Login with missing password', () => {
        const loginUser = login_data.missing_password
        helper_login.request_login(loginUser)
        .then((response) => {
            helper_login.expect_login_bad_credentials_response(response)
        })
    })

    it('Login with missing user', () => {
        const loginUser = login_data.missing_user
        helper_login.request_login(loginUser)
        .then((response) => {
            helper_login.expect_login_bad_credentials_response(response)
        })
    })
})