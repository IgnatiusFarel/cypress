Cypress Bootstrap Guide
<p align="left"> <img src="https://img.shields.io/badge/Cypress-Test-green?style=for-the-badge" /> <img src="https://img.shields.io/badge/POM-Pattern-blue?style=for-the-badge" /> <img src="https://img.shields.io/badge/Status-Stable-success?style=for-the-badge" /> </p>
Problem

Many Cypress tests look messy and hard to read.

describe('Test', () => {
  it('login test', () => {
    cy.get('[data-test="username"]').type('user');
    cy.get('[data-test="password"]').type('pass');
    cy.get('[data-test="login-button"]').click();
    cy.get('.inventory_item').should('have.length.greaterThan', 0);
  });
});
Issues
Hard to read
Hard to maintain
If selector changes → update many files
Solution

Use Page Object Model (POM) with cypress-bootstrap.

import InventoryPage from "../../pages/InventoryPage";

describe('Inventory Test', () => {
  it('check items', () => {
    InventoryPage.inventoryItems()
      .should('have.length.greaterThan', 0);
  });
});
Benefits
Clean code
Easy to read
Easy to update
Page Object Example
class InventoryPage {
  inventoryItems = () => cy.get('[data-test="inventory-item"]');

  inventoryItem = (name) =>
    cy.get('[data-test="inventory-item-name"]').contains(name);

  addToCartButton = (name) =>
    cy.get('[data-test="inventory-item-name"]')
      .contains(name)
      .closest('div')
      .find('button');
}

export default new InventoryPage();
Arrow Function
title = () => cy.get('[data-test="title"]');
Why
Run when called
Always fresh element
No stale data
Dynamic Locator
InventoryPage.inventoryItem('Backpack');
InventoryPage.inventoryItem('Bike Light');
Why
One function
Many items
No duplicate code
Singleton Pattern
export default new InventoryPage();
Why
One instance only
Easy import
Consistent behavior
Component Structure
sideMenu = {
  closeButton: () => cy.get('#close'),
  logoutButton: () => cy.get('#logout'),
};

Usage:

InventoryPage.sideMenu.logoutButton();
Advantages
Easy maintenance
Better readability
Faster testing
Easy onboarding
Simple debugging
Installation
1. Init project
npm init -y
2. Install package
npm install cypress-bootstrap
3. Run setup
npx cypress-bootstrap-setup
Folder Structure
cypress/
  pages/
  tests/
  testbase/
  testdata/
  support/
  reports/
Summary
Use POM
Use arrow functions
Use dynamic locators
Use singleton
<p align="center"> <img src="https://img.shields.io/badge/Code-Clean-blue?style=flat-square" /> <img src="https://img.shields.io/badge/Maintenance-Easy-success?style=flat-square" /> <img src="https://img.shields.io/badge/Tests-Stable-brightgreen?style=flat-square" /> </p>
