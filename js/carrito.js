function consultarWhatsApp(producto, precio) {
    let numero = "59162011734"

    let mensaje = `Hola, estoy interesado en este producto:
Producto: ${producto}
Precio: Bs ${precio}
¿Está disponible?`;

    let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
}