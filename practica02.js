const numeros = [1,2,3,4,5,6]

const pares = numeros.filter(n => n % 2 === 0);
const cuadrados = pares.map(n => n * n);
const suma = cuadrados.reduce((acc, n) => acc + n,0)


