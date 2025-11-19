function calcularLitros(){
    //Agarramos el elemento input donde escribimos los km
    var elementoKm = document.getElementById("textoKM");
    //Agarramos el elemento donde vamos a mostrar el resultado
    var resultado = document.getElementById("textoResultado");
    //Guardamos el texto que escribio el usuario
    var textoKM = elementoKm.value;
    //Convertimos el texto a numero para poder hacer operaciones matematicas
    var cantkm = Number(textoKM); 

    //Calculamos cuantos litros d¿se necesitan
    //Dividimos los km entre 15 (dependiendo el auto)
    //Math.ceil redondea hacia arriba para no quedarnos cortos de gasolina

    var cantidadLts = Math.ceil(cantkm / 15);

    resultado.textContent = "Carga " + cantidadLts + " litros de gasolina"


}