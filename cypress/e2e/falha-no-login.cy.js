describe('Pagina de Loguin', ()=>{
    beforeEach(()=>{
        cy.visit('https://adopet-frontend-cypress.vercel.app')
        cy.get('[data-test="login-button"]').click();
        cy.intercept('POST','https://adopet-api-i8qu.onrender.com/adotante/login',{
            statusCode:400, }).as('stubPost')
    })
    it('Deve preencher os campos de login incorretamente e deve retornar mensagens de erro',()=>{

      cy.get('[data-test="input-loginEmail"]').type('teste.teste1@teste');
      cy.get('[data-test="input-loginPassword"]').type('teste');
      cy.get('[data-test="submit-button"]').click();

      cy.contains('Por favor, verifique o email digitado').should('be.visible');
      cy.contains('A senha deve conter pelo menos uma letra maiúscula, um número e ter entre 6 e 15 caracteres').should('be.visible');
    })

    it('Login Deve falhar mesmo que os campos estejam corretos', ()=>{
        cy.login('jef.teste1@teste.com.br','Teste123')
        cy.wait('@stubPost')
        cy.contains('Falha no login. Consulte suas credenciais.').should('be.visible')
    })
  })