import booking_data from '../../../fixtures/backend/booking_data.json';
import * as helper_booking from '../../../support/helpers/helper_booking';

describe('Create booking', () => {

    it('Create a new booking', () => {
        const request_body = helper_booking.genereate_booking_data();
        
        helper_booking.create_booking(request_body).then((response) => {
            helper_booking.expect_create_booking_response(response, request_body);
        });
    });

    it('Create a new booking with blank name', () => {
        const request_body = helper_booking.genereate_booking_data();
        request_body.firstname = "";
        helper_booking.create_booking(request_body).then((response) => {
            expect(response.status).to.eq(200);
            helper_booking.expect_create_booking_response(response, request_body);
        });
    });

    it('Create a new booking with zero price', () => {
        const request_body = helper_booking.genereate_booking_data();
        request_body.totalprice = 0;
        helper_booking.create_booking(request_body).then((response) => {
            expect(response.status).to.eq(200);
            helper_booking.expect_create_booking_response(response, request_body);
        });
    });

    it('Create a new booking big additional needs', () => {
        const request_body = helper_booking.genereate_booking_data();
        request_body.additionalneeds = "A".repeat(10000);
        helper_booking.create_booking(request_body).then((response) => {
            expect(response.status).to.eq(200);
            helper_booking.expect_create_booking_response(response, request_body);
        });
    });
});