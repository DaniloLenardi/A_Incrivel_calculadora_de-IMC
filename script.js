function calcular(){
    let altura = document.getElementById("altura").value 
    let peso = document.getElementById("peso").value
    let tabela = document.getElementById("tabela")
    let clasific = document.getElementById("classificacao")
    let resultado = document.getElementById("resultado")
    let recomendado = document.getElementById("recomendacao")

    let imc = peso / (altura * altura)
    let pesoMin = 18.5 * (altura * altura)
    let pesoMax = 24.9 * (altura * altura)
    let pesoMed = 22 * (altura * altura)



    if(imc < 18.5){
        clasific.innerText = "Magreza"
        document.getElementById("tr1").style.backgroundColor = "#ff8b8be4"
    } else {
        if(imc > 18.5 && imc < 24.9){
            clasific.innerText = "Normal"
            document.getElementById("tr2").style.backgroundColor = "#00ff00c2"
            recomendado.innerText = "Seu peso está dentro da Normalidade"
        } else{
            if (imc > 25 && imc < 29.9){
                clasific.innerText = "Sobrepeso"
                document.getElementById("tr3").style.backgroundColor = "#ff8b8be4"
            } else {
                if(imc > 30 && imc < 39.9){
                    clasific.innerText = "Obesidade"
                    document.getElementById("tr4").style.backgroundColor = "#ff8b8be4"
                } else{
                    if(imc > 40){
                       clasific.innerText = "Obesidade Grave"
                       document.getElementById("tr5").style.backgroundColor = "#ff8b8be4" 
                    }
                }
            }
        }
    }
    if(imc > 25 || imc < 18.5){
        recomendado.innerText = `Veríicando a sua altura (${altura}m) e o seu peso (${peso}Kg) vemos que o seu IMC é ${imc.toFixed(2)}
        Mas para sua Saúde seria melhor que você pesasse entre ${pesoMin.toFixed(2)}Kg ou ${pesoMax.toFixed(2)}Kg, o peso ideal seria ${pesoMed.toFixed(2)}Kg`

        document.getElementById("tr2").style.backgroundColor = "#00ff00c2"
    }

    resultado.innerText = `O seu IMC é: ${imc.toFixed(2)}`

    tabela.style.display = "flex"


}