const funcoes = require('./funcoes');

test('Verifica se o aluno está aprovado', () => {
    const resultadoVerdadeiro = funcoes.alunoAprovado(7);
    const resultadoFalso = funcoes.alunoAprovado(6);

    expect(resultadoVerdadeiro).toBe(true);
    expect(resultadoFalso).toBe(false);
});

test('Lista de professores', () => {
    const resultado = funcoes.listaProfessores();

    expect(resultado).toContain('Joana');
});

test('Valida o email', () => {
    const resultadoValido = funcoes.validarEmail('teste@emai.com');
    const resultadoInvalido = funcoes.validarEmail('teste.com');

    expect(resultadoValido).toBe(true);
    expect(resultadoInvalido).toBe(false);
});

test('Calcula as faltas', () => {
    const resultado = funcoes.calcularFaltas(20, 5);

    expect(resultado).toBe('25.00');
});

test('Verifica se o usuário está logado', () => {
    const resultadoVerdadeiro = funcoes.verificarUsuarioLogado('admin');
    const resultadoFalso = funcoes.verificarUsuarioLogado('Kaique');

    expect(resultadoVerdadeiro).toBe(true);
    expect(resultadoFalso).toBe(false);
});