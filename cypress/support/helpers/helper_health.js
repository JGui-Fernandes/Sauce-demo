import url_data from '../../fixtures/backend/url_data.json';

export function request_health() {
    return cy.request({
        method: 'GET',
        url: url_data.base_url + url_data.health_url
    });
}