//OBJETO Y METODOS DEL OBJETO
/*
const alumnos = {
    id: 1,
    nombre: "Diego",
    apellido: "Toro",
    rut: "167487122",
    edad: 38,
}
 alumnos.edad = 35;
 alumnos.rut = "154789024";
 console.log(alumnos);

*/

//OBJETO DE ARRAY ITERADO CON FOREACH
const alumnos = [

    {
        id: 1,
        nombre: "Diego",
        apellido: "Toro",
        rut: "167487122",
        edad: 38,
    }
];

alumnos.push({
    id: 2,
    nombre: "Carla",
    apellido: "Montenegro",
    rut: "137854100",
    edad: 25,
});
console.log(alumnos);

alumnos.forEach(alumno => {
    console.log("*".repeat(30));
    console.log(alumno);

});