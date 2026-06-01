function mostrarMensagem() {

    alert(
        "O Agro Forte une tecnologia, produção e sustentabilidade para construir um futuro melhor!"
    );

}

function contador(id, limite){

    let numero = 0;

    let intervalo = setInterval(() => {

        numero += Math.ceil(limite / 100);

        if(numero >= limite){
            numero = limite;
            clearInterval(intervalo);
        }

        document.getElementById(id).innerText =
        numero.toLocaleString();

    },30);

}

contador("num1", 50000);
contador("num2", 12000);
contador("num3", 300000);
