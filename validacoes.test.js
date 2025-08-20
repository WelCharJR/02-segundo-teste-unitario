const validacoes = require('./validacoes');

test('Verifica se a pessoa é maior de idade', () => {

    const resultado = validacoes.maioridade(18);

    expect(resultado).toBe(true);

    expect(resultado).toBeTruthy();
    
})

test('Verifica se a pessoa é menor de idade', () => {

    const resultado = validacoes.maioridade(17);

    expect(resultado).toBe(false);

    expect(resultado).toBeFalsy();
    
})

test('Lista de alunos', () => {

    const resultado = validacoes.listaAlunos();

    expect(resultado).toContain('João');
    expect(resultado).toContain('Maria');
    expect(resultado).toContain('Pedro');
    expect(resultado).toContain('Wel');
    expect(resultado).toContain('leo');

})

test('Verifica a senha do admin', () => {

    const resultado = validacoes.verificarSenhaAdmin('admin123');

    expect(resultado).toBe("A senha está correta");

})

