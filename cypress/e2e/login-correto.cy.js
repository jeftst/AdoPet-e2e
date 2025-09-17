describe('Pagina de Loguin', ()=>{
    beforeEach(()=>{
        cy.visit('https://adopet-frontend-cypress.vercel.app/')
        cy.get('[data-test="login-button"]').click();
    })
    it('Deve preencher os campos de login corretamente e autenticar o usuario na pagina',()=>{
        cy.login('jef.teste1@teste.com.br','Teste123')

    })
  })