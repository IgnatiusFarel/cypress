import { apiEndpoints } from '../../testbase/apiEndpoints';
import { HttpMethod, StatusCodes } from '../../support/Enums';
import { ProductTypeResponses } from '../../testbase/modals/responses/ProductTypeResponses';

describe('Product Type API Test Suite', () => {
  it('Get all product types', { tags: ['@product-types', '@smoke'] }, () => {
    cy.sendApiRequestDef(apiEndpoints.productTypes, HttpMethod.GET, 'null', StatusCodes.OK).then(
      response => {
        expect(response).to.be.an('array');
        expect(response).to.have.length.greaterThan(0);
        Cypress.env('productTypeId', response[0].id);
      }
    );
  });

  it('Get product type by Id', { tags: ['@product-types', '@smoke'] }, () => {
    cy.sendApiRequestDef(
      apiEndpoints.productTypeById(Cypress.env('productTypeId')),
      HttpMethod.GET,
      'null',
      StatusCodes.OK
    ).then(response => {
      const responseBody = response as ProductTypeResponses.ProductTypeResponse;
      expect(responseBody).to.have.property('id');
      expect(responseBody.id).to.eq(Cypress.env('productTypeId'));
      expect(responseBody).to.have.property('name');
      expect(responseBody).to.have.property('description');
      expect(responseBody).to.have.property('createdAt');
    });
  });
});
