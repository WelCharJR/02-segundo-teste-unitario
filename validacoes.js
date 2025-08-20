function maioridade(idade) {
    if (idade >= 18) {
        return true;
    } else {
        return false;
    }
}

function listaAlunos() {
    return ['João', 'Maria', 'Pedro', 'Wel', 'leo'];
}

function verificarSenhaAdmin(senha) {
    if (senha === 'admin123') {
        return "A senha está correta";
    } else {
        return "A senha está incorreta";
    }
}

function validarNome(nome) {
    const regex = !/\d/.test(nome);
}

module.exports = {
    maioridade,
    listaAlunos,
    verificarSenhaAdmin,
    validarNome}