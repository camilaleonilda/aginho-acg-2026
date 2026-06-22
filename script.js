 function responder(correto){

    const resultado =
    document.getElementById("resultado");

    if(correto){
        resultado.innerHTML =
        "✅ Parabéns! O drone é uma tecnologia muito usada no agronegócio moderno.";
        resultado.style.color = "green";
    }

    else{
        resultado.innerHTML =
        "❌ Resposta incorreta. Drones ajudam a monitorar plantações.";
        resultado.style.color = "red";
    }

}