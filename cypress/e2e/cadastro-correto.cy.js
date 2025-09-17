describe('Pagina de cadastro', () => {
  it('Preencher os campos do formulario com dados corretos para cadastro de novo usuario', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="register-button"]').click();
    cy.get('[data-test="input-name"]').type('Jefferson M1');
    cy.get('[data-test="input-email"]').type('jef.teste1@teste.com.br');
    cy.get('[data-test="input-password"]').type('Teste123');
    cy.get('[data-test="input-confirm-password"]').type('Teste123');
    cy.get('[data-test="submit-button"]').click();

  })
})

describe('Pagina pets disponiveis', ()=> {
  it('Visitar pagina de pets disponiveis para adoção', ()=> {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.contains('a', 'Ver pets disponíveis para adoção').click();

  })
})
describe('Botoes do Header',()=>{
  it('Testar botoes do Header.', ()=> {
  cy.visit('https://adopet-frontend-cypress.vercel.app/');
  cy.get('.header__home').click();
  cy.get('.header__message').click();
  })
})
describe('pagina de Loguin', ()=>{
  it('Visitar paginade login',()=>{
    cy.visit('https://adopet-frontend-cypress.vercel.app/login')
  })
})
describe('Pagina Home',()=>{
  it('Visitar pagina Home.', ()=>{
    cy.visit('https://adopet-frontend-cypress.vercel.app/home')
  })
})

describe('Falar com responsavel',()=>{
  it('Visitar pagina Home e acessar Falar com responsavel.',()=>{
    cy.visit('https://adopet-frontend-cypress.vercel.app/home');
    cy.contains('a','Falar com responsável').click()
  })
})