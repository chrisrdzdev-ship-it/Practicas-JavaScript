const usuario = { nombre: "Chris", edad: 24, pais: "México" };

const { nombre, edad } = usuario;
const usuarioActivo = { ...usuario, activo: true };

console.log(`El usuario ${nombre} tiene ${edad} años y está activo.`);
