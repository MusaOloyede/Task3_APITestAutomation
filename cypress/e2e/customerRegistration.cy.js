import { faker } from '@faker-js/faker';

describe('Customer Registration API', () => {
  it('should register a new customer successfully', () => {
    const firstName = faker.name.firstName();
    const lastName = faker.name.lastName();
    const email = faker.internet.email(firstName, lastName).toLowerCase();
    const password = faker.internet.password(12) + '1!';

    cy.request({
      method: 'POST',
      url: '/customers',
      headers: {
        'Content-Type': 'application/json',
      },
      body: {
        customer: {
          firstname: firstName,
          lastname: lastName,
          email: email,
          addresses: [
            {
              defaultBilling: true,
              defaultShipping: true,
              firstname: firstName,
              lastname: lastName,
              region: {
                regionCode: 'CA',
                region: 'California',
                regionId: 12,
              },
              postcode: faker.address.zipCode('#####'),
              street: [faker.address.streetAddress()],
              city: faker.address.city(),
              telephone: faker.phone.number('##########'),
              countryId: 'US',
            },
          ],
        },
        password: password,
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body.email).to.eq(email);
    });
  });
});     