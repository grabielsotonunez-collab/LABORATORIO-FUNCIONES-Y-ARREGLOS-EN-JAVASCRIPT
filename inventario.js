// FASE 1: ARREGLO DE PRODUCTOS

const productos = [
    { id: 1, nombre: "Mouse optico", precio: 25.99, categoria: "Perifericos", stock: 10 },
    { id: 2, nombre: "Teclado mecanico", precio: 45.0, categoria: "Perifericos", stock: 8 },
    { id: 3, nombre: "Monitor 24 pulgadas", precio: 180.5, categoria: "Tecnologia", stock: 4 },
    { id: 4, nombre: "Laptop Lenovo", precio: 850.0, categoria: "Tecnologia", stock: 3 },
    { id: 5, nombre: "Impresora multifuncional", precio: 320.0, categoria: "Tecnologia", stock: 2 },
    { id: 6, nombre: "Silla ergonomica", precio: 120.0, categoria: "Muebles", stock: 6 },
    { id: 7, nombre: "Escritorio compacto", precio: 260.0, categoria: "Muebles", stock: 2 },
    { id: 8, nombre: "Audifonos bluetooth", precio: 75.5, categoria: "Audio", stock: 12 },
    { id: 9, nombre: "Webcam HD", precio: 60.0, categoria: "Perifericos", stock: 5 },
    { id: 10, nombre: "Microfono USB", precio: 110.0, categoria: "Audio", stock: 3 },
    { id: 11, nombre: "Cable HDMI", precio: 12.0, categoria: "Accesorios", stock: 20 },
    { id: 12, nombre: "Memoria USB 16GB", precio: 9.5, categoria: "Accesorios", stock: 15 },
    { id: 13, nombre: "Disco SSD 480GB", precio: 240.0, categoria: "Tecnologia", stock: 7 },
    { id: 14, nombre: "Router WiFi", precio: 95.0, categoria: "Redes", stock: 4 },
    { id: 15, nombre: "Tablet Android", precio: 410.0, categoria: "Tecnologia", stock: 2 },
    { id: 16, nombre: "Parlante portatil", precio: 55.0, categoria: "Audio", stock: 0 },
    { id: 17, nombre: "Proyector LED", precio: 620.0, categoria: "Tecnologia", stock: 1 },
    { id: 18, nombre: "Mochila para laptop", precio: 35.0, categoria: "Accesorios", stock: 10 },
    { id: 19, nombre: "Papel bond A4", precio: 8.0, categoria: "Oficina", stock: 30 },
    { id: 20, nombre: "Estabilizador 1000VA", precio: 70.0, categoria: "Tecnologia", stock: 6 }
];

console.log("================ FASE 1: ARREGLO PRODUCTOS ================");
console.log(`Cantidad de productos registrados: ${productos.length}`);
console.log("Cada producto contiene: id, nombre, precio, categoria y stock.");


// FASE 2: IMPLEMENTACION Y ANALISIS

console.log("\n========== FASE 2: IMPLEMENTACION Y ANALISIS ===============");
console.log("\n==== 1. USE.FOREACH TRADICIONAL =====");

const resultadoForEachTradicional = productos.forEach(function (producto) {
    console.log(`ID ${producto.id} | ${producto.nombre} | $${producto.precio} | ${producto.categoria} | stock: ${producto.stock}`);
});

console.log("Resultado al asignar forEach a una variable:", resultadoForEachTradicional);


console.log("\n===== 1. USE.FOREACH FLECHA =====");

const resultadoForEachFlecha = productos.forEach((producto) => {
    console.log(`Producto: ${producto.nombre} - Categoria: ${producto.categoria}`);
});

console.log("Resultado al asignar forEach flecha a una variable:", resultadoForEachFlecha);


console.log("\n======== 2. USE.MAP =========");

const etiquetas = productos.map((producto) => `PRODUCTO: ${producto.nombre} - $${producto.precio}`);

console.log(etiquetas);


console.log("\n======== 3.USE.FILTER=========");

const categoriaBuscada = "Tecnologia";
const cantidadOriginal = productos.length;

const productosFiltrados = productos.filter((producto) => {
    return producto.categoria === categoriaBuscada && producto.stock > 0;
});

console.log(`Categoria buscada: ${categoriaBuscada}`);
console.log(productosFiltrados);
console.log(`Cantidad original antes/despues: ${cantidadOriginal} / ${productos.length}`);
console.log("¿filter devolvio el mismo arreglo original?", productosFiltrados === productos);


console.log("\n======= 4: USE FIND =====");

const idBuscado = 7;

const productoEncontrado = productos.find((producto) => producto.id === idBuscado);

console.log(`ID buscado: ${idBuscado}`);
console.log(productoEncontrado);


console.log("\n======== 5: USE.REDUCE  =======");

const tablaTraza = [];

const valorTotalStock = productos.reduce((acumulador, producto, indice) => {
    const valorActual = producto.precio * producto.stock;
    const resultadoParcial = acumulador + valorActual;

    tablaTraza.push({
        iteracion: indice + 1,
        acumulador: Number(acumulador.toFixed(2)),
        precioActual: producto.precio,
        stockActual: producto.stock,
        valorActual: Number(valorActual.toFixed(2)),
        resultadoParcial: Number(resultadoParcial.toFixed(2))
    });

    return resultadoParcial;
}, 0);

console.table(tablaTraza);
console.log(`Valor monetario total del stock disponible: $${valorTotalStock}`);


console.log("\n======= 6:USE.SOME ======");

const existeProductoMayorA500 = productos.some((producto) => producto.precio > 500);

console.log("¿Existe algun producto con precio mayor a $500?", existeProductoMayorA500);

const productosMayoresA500 = productos.filter((producto) => producto.precio > 500);

console.log("Productos que cumplen la condicion con filter:", productosMayoresA500);



// FASE 3: DESAFIO DEL CONTEXTO 

console.log("\n================ FASE 3: DESAFIO DEL CONTEXTO  ================");

const productoConMetodoFlecha = { ...productos[0] };

productoConMetodoFlecha.mostrarNombreFlecha = () => {
    console.log("Nombre usando funcion flecha:", this.nombre);
};

productoConMetodoFlecha.mostrarNombreTradicional = function () {
    console.log("Nombre usando funcion tradicional:", this.nombre);
};

productoConMetodoFlecha.mostrarNombreFlecha();
productoConMetodoFlecha.mostrarNombreTradicional();

