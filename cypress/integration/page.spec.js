'use strict';

describe('Page', () => {
  it('shows the header and a working phone link on mobile', () => {
    cy.viewport(320, 480);
    cy.visit('/');

    cy.contains('h1', 'Take the Streets').should('be.visible');
    cy.get('.icon--phone').should('have.attr', 'href', 'tel:+12345555555');
    cy.get('#menu').should('have.css', 'visibility', 'hidden');

    cy.get('html').should(($page) => {
      expect($page[0].scrollWidth).to.equal($page[0].clientWidth);
    });
  });

  it('opens the menu and moves focus to the selected section', () => {
    cy.viewport(1280, 800);
    cy.visit('/');

    cy.get('.icon--menu').click();
    cy.location('hash').should('equal', '#menu');
    cy.get('#menu').should('be.visible');
    cy.get('html').should('have.css', 'overflow', 'hidden');
    cy.get('.icon--menu').should('have.attr', 'aria-expanded', 'true');
    cy.focused().should('have.class', 'icon--close');

    cy.contains('.nav__link', 'Compare bikes').click();
    cy.location('hash').should('equal', '#compare-bikes');
    cy.get('#menu').should('have.css', 'visibility', 'hidden');
    cy.get('html').should('have.css', 'overflow', 'visible');
    cy.focused().should('have.attr', 'id', 'compare-bikes');
  });

  it('keeps the close control available when scrolling a short menu', () => {
    cy.viewport(568, 320);
    cy.visit('/#menu');

    cy.focused().should('have.class', 'icon--close');
    cy.get('#menu').scrollTo('bottom');
    cy.get('.icon--close').should('be.visible').click();
    cy.get('#menu').should('have.css', 'visibility', 'hidden');
    cy.focused().should('have.class', 'icon--menu');

    cy.focused().click();
    cy.focused().should('have.class', 'icon--close');
    cy.focused().type('{esc}');
    cy.get('#menu').should('have.css', 'visibility', 'hidden');
    cy.focused().should('have.class', 'icon--menu');
  });
});
