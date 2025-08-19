const nombre = prompt("Ingrese su nombre completo.");
let edad = Number(prompt("Ingrese su edad."));
const ocupacion = prompt("Ingrese su profesión.");
edad = Number(prompt("Ingresa de nuevo tu edad."));

console.log({ nombre, edad, ocupacion });

if (isNaN(edad) || edad < 18) {
    throw new Error("Edad inválida o menor de 18. Debes ser mayor de edad.");
}

function crearPerfilHTML(usuario) {
    if (usuario.nombre === "") {
        return "Este campo no puede estar vacío.";
    } else {
        return "Hola, " + usuario.nombre + ". Tienes " + usuario.edad + " años y eres un/a " + usuario.ocupacion + ".";
    }
}

console.log(crearPerfilHTML({ nombre, edad, ocupacion }));

let hobbies = []
for (let i = 1; i <= 3; i++) {
  let hobby = prompt("Ingresa el hobby " + i + ":");
  hobbies.push(hobby); 
}

console.log("Tus hobbies son:");

hobbies.forEach(function(hobby, index) {
  console.log((index + 1) + ". " + hobby);
});

let perfilUsuario = {
  nombre: nombre,
  edad: edad,
  ocupacion: ocupacion,
  hobbies: hobbies
};


let perfilContainer = document.getElementById("perfil-container");

perfilContainer.innerHTML = `
  <h2>Perfil de Usuario</h2>
  <p><strong>Nombre:</strong> ${perfilUsuario.nombre}</p>
  <p><strong>Edad:</strong> ${perfilUsuario.edad}</p>
  <p><strong>Ocupación:</strong> ${perfilUsuario.ocupacion}</p>
  <p><strong>Hobbies:</strong></p>
  <ul>
    ${perfilUsuario.hobbies.map(hobby => `<li>${hobby}</li>`).join("")}
  </ul>
`;



