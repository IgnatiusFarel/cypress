````markdown
# Cypress Bootstrap Guide

<p align="left">
  <img src="https://img.shields.io/badge/Cypress-Test-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/POM-Pattern-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Stable-success?style=for-the-badge" />
</p>

## Problem and Solution

Many Cypress tests look messy and hard to read.

```js
describe('Test', () => {
  it('login test', () => {
    cy.get('[data-test="username"]').type('user');
    cy.get('[data-test="password"]').type('pass');
    cy.get('[data-test="login-button"]').click();
    cy.get('.inventory_item').should('have.length.greaterThan', 0);
  });
});
````

This code is hard to read and hard to maintain. If one selector changes, you must update many files.

Use **Page Object Model (POM)** with `cypress-bootstrap` to fix this.

```js
import InventoryPage from "../../pages/InventoryPage";

describe('Inventory Test', () => {
  it('check items', () => {
    InventoryPage.inventoryItems()
      .should('have.length.greaterThan', 0);
  });
});
```

Now the test is clean and easy to understand.

## Page Object

```js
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
```

This pattern helps you reuse code and keep tests simple.

## Arrow Function and Dynamic Locator

Arrow function example:

```js
title = () => cy.get('[data-test="title"]');
```

Why use this:

* Run only when called
* Always get fresh element
* Avoid old or broken reference

Dynamic locator example:

```js
InventoryPage.inventoryItem('Backpack');
InventoryPage.inventoryItem('Bike Light');
```

One function can work for many items. No need to copy code.

## Singleton and Structure

```js
export default new InventoryPage();
```

This creates one shared object. It is simple and consistent.

You can also group UI components:

```js
sideMenu = {
  closeButton: () => cy.get('#close'),
  logoutButton: () => cy.get('#logout'),
};
```

Use it like this:

```js
InventoryPage.sideMenu.logoutButton();
```

## Benefits

* Easy to maintain
* Easy to read
* Easy for new team members
* Easy to debug
* Reusable code

## Installation

```bash
npm init -y
npm install cypress-bootstrap
npx cypress-bootstrap-setup
```

## Folder Structure

```
cypress/
  pages/
  tests/
  testbase/
  testdata/
  support/
  reports/
```

## Summary

Use:

* Page Object Model
* Arrow functions
* Dynamic locators
* Singleton pattern

Your tests will be clean, simple, and easy to manage.

<p align="center">
  <img src="https://img.shields.io/badge/Code-Clean-blue?style=flat-square" />
  <img src="https://img.shields.io/badge/Maintenance-Easy-success?style=flat-square" />
  <img src="https://img.shields.io/badge/Tests-Stable-brightgreen?style=flat-square" />
</p>

