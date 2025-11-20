function bienvenida() {
    alert("Buenas, registra tu informacion para continuar");
    
}
bienvenida();

let nombre;
let edad;
function registro() {
    nombre = prompt("Ingresa tu nombre:");
    edad = parseInt(prompt("Ingresa tu edad:"));
    alert("Tu nombre es " + nombre)
    alert("Tu edad es " + edad)
    
}


do {
    registro();
} while (!confirm("¿Son correctos estos datos?"));



let totalDeCompra = 0;
let productos;


if(edad >=18) {
do {
    
    productos = prompt("Bienvenido a ConOndaUrbana, elija entre las siguientes opciones indicando el numero: \n1. Mosquitero \n2. Mate \n3. Termo \n4. Auriculares \n5. Finalizar compra" )

    switch (productos) {
        case "1":
            totalDeCompra = totalDeCompra + 1000
            break;

        case "2":
            totalDeCompra = totalDeCompra + 500
            break;

        case "3":
            totalDeCompra = totalDeCompra + 600
            break;

        case "4":
            totalDeCompra = totalDeCompra + 700
            break;

        case "5":
            alert("Tu total es $" +totalDeCompra) 
            break;
        
        default:
            alert("Opcion invalida")
            break;
    }


} while (productos != "5");
} else{
    alert("Lo siento, debes ser mayor de edad para realizar una compra.")
}