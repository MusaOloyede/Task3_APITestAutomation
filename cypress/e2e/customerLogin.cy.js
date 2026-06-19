describe('Customer Login API', () => {
    const testUser = {
      email: 'joyjoy@yopmail.com',
      password: 'Qwerty123@'           
    };
  
    it('should log in a registered customer', () => {
      cy.request({
        method: 'POST',
        url: '/integration/customer/token',
        headers: {
          'Content-Type': 'application/json',
        },
        body: {
          username: testUser.email,
          password: testUser.password,
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.a('string');
    });
});
  
    it('should not log in with incorrect password', () => {
      cy.request({
        method: 'POST',
        url: '/integration/customer/token',
        failOnStatusCode: false,
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: 'joyjoy@yopmail.com',
          password: 'Qwerty12@'
        }
      }).then((response) => {
        expect(response.status).to.eq(401);
      });
    });
  
    it('should not log in with unregistered email', () => {
      cy.request({
        method: 'POST',
        url: '/integration/customer/token',
        failOnStatusCode: false,
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: 'joy123@yopmail.com',
          password: 'Qwerty123@'
        }
      }).then((response) => {
        expect(response.status).to.eq(401);
      });
    });
  
  });