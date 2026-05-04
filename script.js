function simular() {
    let nome = document.getElementById("nome").value;
    let valor_imovel = document.getElementById("valor").value;
    let juros_mes = (document.getElementById("taxa").value/100)/12;
    let salario = document.getElementById("salario").value;
    let num_parcelas = document.getElementById("tempo").value * 12;
    let resultado = ""

    let = parcela = valor_imovel * (juros_mes * (1 + juros_mes)**num_parcelas) / ((1 + juros_mes)**num_parcelas - 1);

    if (!nome || !valor_imovel || !juros_mes || !salario || !num_parcelas) resultado = "Porfavor, preencha todos os campos!";
    else if((parcela.toFixed(2)/salario)>=0.3) resultado = `Olá, ${nome}, o seu financiamento NÃO FOI APROVADO! A parcela do financiamento excete 30% do seu salário!`
    else resultado = `Olá, ${nome}, o seu financiamento FOI APROVADO, parabéns!`
    
    alert(resultado);

}
