describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  })
});

it('divek_megjelenese', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  cy.get('div').should('have.length', 9)
});

it('1.katt_"X"', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')

  let rnd = Math.floor(Math.random() * 9);
  cy.get('div').eq(rnd).click()
  cy.get('div').eq(rnd).should('contain', "X")
  
});

it('1.katt_"X"', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')

  let rnd = Math.floor(Math.random() * 9);
  let RND = Math.floor(Math.random() * 9);
  while(rnd == RND){
    RND = Math.floor(Math.random() * 9);
  }
  
  cy.get('div').eq(rnd).click()
  cy.get('div').eq(rnd).should('contain', "X")
  cy.get('div').eq(RND).click()
  cy.get('div').eq(RND).should('contain', "O")
});