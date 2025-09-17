describe('Api Adopet',() => {
    const tempoEsperado = Math.random() *1000
const authorization = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1OTljNmFlYy1jYWNiLTQyZDItYWFhNC0wYjVhY2M0MTFlNTQiLCJhZG9wdGVyTmFtZSI6ImoxIiwiaWF0IjoxNzU4MDc4OTk2LCJleHAiOjE3NTgzMzgxOTZ9.XglmaZm5y73yzQpnM57fa7slvpf65AWSwdnqbmNNMe0'
  
    it('mensagem da API', ()=>{
        cy.request({
            method:'GET',
            url:'https://adopet-api-i8qu.onrender.com/mensagem/11643cd6-7112-415b-95d2-07904b0d1a1c',
            headers:{authorization}
        }).then((res)=>{
            expect(res.status).to.be.equal(200)
            expect(res.body).is.not.empty
            expect(res.body).to.have.property('msg')
            /*expect(res.duration).to.be.lte(tempoEsperado)*/
        })
    })
})
