 function verificar(resposta){

let resultado =
document.getElementById("resultado");

if(resposta === "certo"){
    resultado.innerHTML =
    "✅ Correto! Os drones ajudam no monitoramento das lavouras.";
}
else{
    resultado.innerHTML =
    "❌ Incorreto. A resposta correta é Drone.";
}

}