import url_data from '../../fixtures/backend/url_data.json';
import { faker } from '@faker-js/faker';

export function genereate_booking_data() {
    const checkinDate = faker.date.soon({ days: 30 });
    const checkoutDate = faker.date.soon({ days: 14, refDate: checkinDate });

    const booking_data = {
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        totalprice: faker.number.int({ min: 50, max: 500 }),
        depositpaid: faker.datatype.boolean(),
        bookingdates: {
            checkin: checkinDate.toISOString().split('T')[0],
            checkout: checkoutDate.toISOString().split('T')[0]
        },
        additionalneeds: faker.lorem.sentence()
    };
    return booking_data;
}

export function get_booking_ids(booking_data) {
    const request_params = booking_data;
    return cy.request({
        method: 'GET',
        url: url_data.base_url + url_data.booking_url,
        qs: request_params
    });
}

export function expect_array_of_booking_ids(response) {
    expect(response.status).to.eq(200);
    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
}

export function expect_booking_ids_response(response) {
    response.forEach((booking) => {
        expect(booking).to.have.property('bookingid');
        expect(booking.bookingid).to.be.a('number');
    });
}

export function create_booking(body) {
    const request_body = body;
    return cy.request({
        method: 'POST',
        url: url_data.base_url + url_data.booking_url,
        body: request_body
    });
}

export function expect_create_booking_response(response, request_body) {
    expect(response.status).to.eq(200);
    expect(response.body).to.have.property('bookingid');
    expect(response.body.bookingid).to.be.a('number');
    expect(response.body).to.have.property('booking');
    expect(response.body.booking).to.be.an('object');
    expect_booking_details_response(response);
    expect(response.body.booking).to.deep.equal(request_body);
}

function expect_booking_details_response(response) {
    expect(response.body.booking).to.have.property('firstname');
    expect(response.body.booking.firstname).to.be.a('string');
    expect(response.body.booking).to.have.property('lastname');
    expect(response.body.booking.lastname).to.be.a('string');
    expect(response.body.booking).to.have.property('totalprice');
    expect(response.body.booking.totalprice).to.be.a('number');
    expect(response.body.booking).to.have.property('depositpaid');
    expect(response.body.booking.depositpaid).to.be.a('boolean');
    expect(response.body.booking).to.have.property('bookingdates');
    expect(response.body.booking.bookingdates).to.be.an('object');
    expect(response.body.booking.bookingdates).to.have.property('checkin');
    expect(response.body.booking.bookingdates.checkin).to.be.a('string');
    expect(response.body.booking.bookingdates).to.have.property('checkout');
    expect(response.body.booking.bookingdates.checkout).to.be.a('string');
    expect(response.body.booking).to.have.property('additionalneeds');
    expect(response.body.booking.additionalneeds).to.be.a('string');
}