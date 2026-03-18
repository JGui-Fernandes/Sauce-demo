import { faker } from "@faker-js/faker"

export function random_item_index() {
  return Math.floor(Math.random() * 6) + 1
}

export function generate_checkout_information() {
  return {
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    postal_code: faker.location.zipCode("#####"),
  }
}