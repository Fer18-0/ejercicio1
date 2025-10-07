const numero1=document.getElementById("numero1")
const numero2=document.getElementById("numero2")
const resultado=document.getElementById("resultado")

function sumar(){
	var n1=parseFloat(numero1.value)||0
	var n2=parseFloat(numero2.value)||0
	var suma= n1+n2 
	console.log("La suma es", + suma)
	resultado.innerHTML="La suma es:" +suma
}

numero1.addEventListener("input", sumar)
numero2.addEventListener("input", sumar)
