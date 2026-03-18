import url_data from '../../fixtures/backend/url_data.json';

export function request_login(data_login) {
    const request_body = data_login;
    return cy.request({
        method: 'POST',
        url: url_data.base_url + url_data.login_url,
        body: request_body
    });
}

export function expect_login_bad_credentials_response(response) {
    expect(response.body).to.have.property('reason', 'Bad credentials')
}