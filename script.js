// ========================================
// CALCULADORA DE IMC
// ========================================

const formIMC = document.getElementById("formIMC");

formIMC.addEventListener("submit", function(event) {

    // Impede o formulário de recarregar a página
    event.preventDefault();

    // Pega os valores digitados
    const peso = Number(document.getElementById("pesoIMC").value);

    const alturaCM = Number(document.getElementById("alturaIMC").value);

    // Converte centímetros para metros
    const altura = alturaCM / 100;

    // Verifica se os valores são válidos
    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Digite um peso e uma altura válidos.");
        return;
    }

    // Calcula o IMC
    const imc = peso / (altura * altura);

    // Define a classificação
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    // Exibe o resultado
    const resultado = document.getElementById("resultadoIMC");

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Seu resultado</h3>

        <p>
            Seu IMC é:
            <strong>${imc.toFixed(2)}</strong>
        </p>

        <p>
            Classificação:
            <strong>${classificacao}</strong>
        </p>

        <p>
            O IMC é um indicador geral e não substitui
            uma avaliação profissional.
        </p>
    `;

});


// ========================================
// CALCULADORA DE TAXA METABÓLICA BASAL
// ========================================

const formTMB = document.getElementById("formTMB");

formTMB.addEventListener("submit", function(event) {

    event.preventDefault();

    // Pega os valores
    const sexo = document.getElementById("sexo").value;

    const idade = Number(document.getElementById("idade").value);

    const peso = Number(document.getElementById("pesoTMB").value);

    const altura = Number(document.getElementById("alturaTMB").value);

    // Verifica os valores
    if (
        !Number.isFinite(idade) ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        idade <= 0 ||
        peso <= 0 ||
        altura <= 0 ||
        !Number.isInteger(idade) ||
        !sexo
    ) {
        alert("Preencha todos os campos corretamente.");
        return;
    }

    // Variável que vai guardar a TMB
    let tmb = 0;

    // Fórmula de Mifflin-St Jeor
    if (sexo === "masculino") {

        tmb = (10 * peso) + (6.25 * altura) - (5 * idade) + 5;

    } else {

        tmb = (10 * peso) + (6.25 * altura) - (5 * idade) - 161;

    }

    // Exibe o resultado
    const resultado = document.getElementById("resultadoTMB");

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Seu resultado</h3>

        <p>
            Sua TMB é de:
            <strong>${tmb.toFixed(0)} kcal por dia</strong>
        </p>

        <p>
            Esse valor representa uma estimativa de
            energia utilizada pelo corpo em repouso.
        </p>

        <p>
            Para estimar seu gasto calórico total,
            também é necessário considerar seu nível
            de atividade física.
        </p>
    `;

});


// ========================================
// CALCULADORA DE SALÁRIO LÍQUIDO
// ========================================


// Calcula o desconto progressivo do INSS
function calcularINSS(salario) {

    let desconto = 0;

    // Primeira faixa: 7,5%
    if (salario > 0) {

        const faixa = Math.min(salario, 1621);

        desconto += faixa * 0.075;

    }

    // Segunda faixa: 9%
    if (salario > 1621) {

        const faixa = Math.min(salario, 2902.84) - 1621;

        desconto += faixa * 0.09;

    }

    // Terceira faixa: 12%
    if (salario > 2902.84) {

        const faixa = Math.min(salario, 4354.27) - 2902.84;

        desconto += faixa * 0.12;

    }

    // Quarta faixa: 14%
    if (salario > 4354.27) {

        const faixa = Math.min(salario, 8475.55) - 4354.27;

        desconto += faixa * 0.14;

    }

    // Retorna o desconto limitado ao teto
    return desconto;

}


// Calcula o desconto do Imposto de Renda
function calcularIRRF(salario, inss, dependentes) {

    // Dedução por dependente em 2026
    const deducaoDependentes = dependentes * 189.59;

    // Desconto simplificado mensal de 2026
    const descontoSimplificado = 607.20;

    // Compara as deduções disponíveis
    const deducoesLegais = inss + deducaoDependentes;

    const deducao = Math.max(
        deducoesLegais,
        descontoSimplificado
    );

    // Calcula a base do imposto
    const baseIR = Math.max(0, salario - deducao);

    let imposto = 0;

    // Calcula o IR pela tabela progressiva de 2026
    if (baseIR <= 2428.80) {

        imposto = 0;

    } else if (baseIR <= 2826.65) {

        imposto = (baseIR * 0.075) - 182.16;

    } else if (baseIR <= 3751.05) {

        imposto = (baseIR * 0.15) - 394.16;

    } else if (baseIR <= 4664.68) {

        imposto = (baseIR * 0.225) - 675.49;

    } else {

        imposto = (baseIR * 0.275) - 908.73;

    }

    // Garante que o imposto não seja negativo
    imposto = Math.max(0, imposto);

    // Redução adicional de IRRF em 2026
    if (salario <= 5000) {

        imposto = Math.max(0, imposto - 312.89);

    } else if (salario <= 7350) {

        const reducao = 978.62 - (0.133145 * salario);

        imposto = Math.max(0, imposto - reducao);

    }

    // Retorna o imposto calculado
    return imposto;

}


// Formata valores em reais
function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// Executa o cálculo do salário
const formSalario = document.getElementById("formSalario");

formSalario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Pega os valores do formulário
    const salario = Number(
        document.getElementById("salarioBruto").value
    );

    const dependentes = Number(
        document.getElementById("dependentes").value
    );

    // Validação
    if (
        !Number.isFinite(salario) ||
        !Number.isFinite(dependentes) ||
        salario <= 0 ||
        dependentes < 0 ||
        !Number.isInteger(dependentes)
    ) {
        alert("Digite valores válidos para o salário e dependentes.");
        return;
    }

    // Calcula os descontos
    const inss = calcularINSS(salario);

    const irrf = calcularIRRF(salario, inss, dependentes);

    // Calcula o salário líquido
    const salarioLiquido = salario - inss - irrf;

    // Exibe os resultados
    const resultado = document.getElementById("resultadoSalario");

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Resultado do salário</h3>

        <p>
            Salário bruto:
            <strong>${formatarMoeda(salario)}</strong>
        </p>

        <p>
            Desconto de INSS:
            <strong>${formatarMoeda(inss)}</strong>
        </p>

        <p>
            Desconto de IRRF:
            <strong>${formatarMoeda(irrf)}</strong>
        </p>

        <p>
            Salário líquido:
            <strong>${formatarMoeda(salarioLiquido)}</strong>
        </p>

        <p>
            Cálculo estimado com as tabelas de 2026.
        </p>
    `;

});