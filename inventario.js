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