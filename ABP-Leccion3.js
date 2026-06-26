const listaApellidos = ["Albornoz", "Tapia", "Rebolledo", "Toro", "Rojas", "Santibañez", "Acevedo", "Romo", "Valdebenito", "ST-Fort", "Zapata", "Correa"];


// USO DE FOR PARA ITERAR CADA ELEMENTO DEL ARRAY, Y UN CONDICIONAL DENTRO DE LA ITERACIÓN.

/*let apellidosCortos = [];
for (let cantApellidos = 0; cantApellidos < listaApellidos.length; cantApellidos++) {
    const apellidos = listaApellidos[cantApellidos];
    if (apellidos.length < 6) {
        apellidosCortos.push(apellidos);
    }
};
*/
//USO DE .FILTER() PARA OBTENER INFORMACION DESEADA.

const apellidosCortos = listaApellidos.filter(apellidos => apellidos.length <= 5)

console.log("Existen " + apellidosCortos.length + " apellidos de 5 letras o menos");
console.log(apellidosCortos);

