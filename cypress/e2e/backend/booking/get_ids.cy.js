import booking_data from '../../../fixtures/backend/booking_data.json';
import * as helper_booking from '../../../support/helpers/helper_booking';

describe('Get booking ids', () => {
    it('Get all booking ids', () => {
        helper_booking.get_booking_ids().then((response) => {
            helper_booking.expect_array_of_booking_ids(response);
            helper_booking.expect_booking_ids_response(response.body);

        });
    });

    it('Get booking ids by first name', () => {
        const first_name = booking_data.firtsname_only;
        helper_booking.get_booking_ids(first_name).then((response) => {  
            helper_booking.expect_array_of_booking_ids(response);
            helper_booking.expect_booking_ids_response(response.body);
        });
    });

    it('Get booking ids by last name', () => {
        const last_name = booking_data.lastname_only;
        helper_booking.get_booking_ids(last_name).then((response) => {  
            helper_booking.expect_array_of_booking_ids(response);
            helper_booking.expect_booking_ids_response(response.body);
        });
    });

    it('Get booking ids by invalid name', () => {
        const full_name = booking_data.invalid_name_only;
        helper_booking.get_booking_ids(full_name).then((response) => {  
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an('array');
            expect(response.body.length).to.eq(0);
        });
    });
});