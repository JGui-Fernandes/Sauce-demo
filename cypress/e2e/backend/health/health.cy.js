import * as helper_health from '../../../support/helpers/helper_health'

describe('HealthCheck API Test', () => {

    it('Check API health', () => {
        helper_health.request_health()
        .then((response) => {
            expect(response.status).to.eq(201)
        })
    })
});