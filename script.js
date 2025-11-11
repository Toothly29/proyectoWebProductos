document.addEventListener("DOMContentLoaded", function () {

    /* ========== VALIDACIÓN DEL FORMULARIO ========== */
    if (window.location.pathname.includes("contacto.html")) {
        const form = document.getElementById("formulario");
        if (form) {
            form.addEventListener("submit", function (e) {
                e.preventDefault();

                const nombre = document.getElementById("nombre").value.trim();
                const email = document.getElementById("email").value.trim();
                const comentario = document.getElementById("comentario").value.trim();
                const mensaje = document.getElementById("mensaje");

                if (!nombre || !email || !comentario) {
                    mensaje.textContent = "Por favor, completa todos los campos.";
                    mensaje.style.color = "red";
                } else {
                    mensaje.textContent = "Formulario enviado correctamente. Nos pondremos en contacto contigo lo antes posible!";
                    mensaje.style.color = "green";
                }
            });
        }
    }


    /* ========== PRODUCTOS INDIVIDUALES ========== */
    if (window.location.pathname.includes("producto.html")) {
        const params = new URLSearchParams(window.location.search);
        const idProducto = params.get("id");

        const productos = [
            {
                id: "set-animales-marinos",
                nombre: "Set de animales marinos",
                precio: "8,25€",
                imagen: "imgProductos/8_producto1.jpg",
                descripcion: "Un conjunto educativo de figuras de animales marinos, ideal para juegos de aprendizaje y decoración temática oceánica."
            },
            {
                id: "set-figuritas-marinas",
                nombre: "Set de figuritas marinas",
                precio: "10,15€",
                imagen: "imgProductos/10_producto2.jpg",
                descripcion: "Incluye una colección de pequeñas figuras marinas con gran detalle, perfectas para proyectos escolares, acuarios o coleccionismo."
            },
            {
                id: "set-animales-vegetacion",
                nombre: "Set de animales y vegetación marina",
                precio: "10,70€",
                imagen: "imgProductos/10_producto3.jpg",
                descripcion: "Este set combina figuras de animales marinos y plantas acuáticas, fomentando el juego imaginativo y la educación ambiental."
            },
            {
                id: "peluche-nutria",
                nombre: "Peluche de nutria",
                precio: "17,10€",
                imagen: "imgProductos/17_producto5.jpg",
                descripcion: "Suave peluche con forma de nutria marina, hecho con materiales reciclados, ideal como regalo o compañero de sueños."
            },
            {
                id: "peluche-tiburon",
                nombre: "Peluche de tiburón ballena",
                precio: "18,05€",
                imagen: "imgProductos/18_producto6.jpg",
                descripcion: "Un tierno tiburón ballena de peluche de gran tamaño, perfecto para abrazos y decoración temática marina."
            },
            {
                id: "peluche-orca",
                nombre: "Peluche de orca",
                precio: "10,15€",
                imagen: "imgProductos/10_procucto11.jpg",
                descripcion: "Orca de peluche con acabados realistas y textura ultra suave. Un juguete ideal para los amantes del mar."
            },
            {
                id: "peluche-foca",
                nombre: "Peluche de foca",
                precio: "9,60€",
                imagen: "imgProductos/9_producto12.jpg",
                descripcion: "Esta adorable foca de peluche tiene un diseño simpático y es perfecta para decorar o como juguete infantil."
            },
            {
                id: "set-peluches-animales",
                nombre: "Set de peluches animales marinos",
                precio: "8,25€ (antes 17,15€)",
                imagen: "imgProductos/29_producto13.jpg",
                descripcion: "Pack de varios peluches marinos a precio promocional. Incluye un pez payaso, un delfín y una orca. Ideal como regalo para niños amantes del océano."
            },
            {
                id: "peluche-manatí",
                nombre: "Peluche de manatí",
                precio: "6,45€ (antes 13,10€)",
                imagen: "imgProductos/15_producto4.jpg",
                descripcion: "Manatí de peluche con diseño realista y mirada tierna. Perfecto para fomentar el amor por la fauna marina."
            },
            {
                id: "pinzas-marinas",
                nombre: "Pinzas marinas",
                precio: "10,20€",
                imagen: "imgProductos/10_producto10.jpg",
                descripcion: "Pinzas decoradas con motivos marinos, ideales para recoger objetos pequeños o complementar juegos sensoriales."
            },
            {
                id: "conjunto-tiburon",
                nombre: "Conjunto de tiburón ballena",
                precio: "15,00€",
                imagen: "imgProductos/15_producto7.jpg",
                descripcion: "Incluye figura articulada de tiburón ballena y accesorios marinos. Un set perfecto para pequeños exploradores."
            },
            {
                id: "conjunto-tortuga",
                nombre: "Conjunto de tortuga + Gafas de sol",
                precio: "15,20€",
                imagen: "imgProductos/15_producto8.jpg",
                descripcion: "Original combinación de peluche de tortuga con gafas de sol infantiles. Ideal para días de playa o excursiones."
            },
            {
                id: "collar-marino",
                nombre: "Collar marino variado",
                precio: "9,20€",
                imagen: "imgProductos/9_producto9.jpg",
                descripcion: "Collar con colgantes inspirados en el océano, hecho a mano. Perfecto para quienes aman el estilo náutico."
            }
        ];

        const producto = productos.find(p => p.id === idProducto);

        if (!producto) return;

        document.getElementById("nombreProducto").textContent = producto.nombre;
        document.getElementById("descripcionProducto").textContent = producto.descripcion;
        document.getElementById("imagenProducto").src = producto.imagen;
        document.getElementById("imagenProducto").alt = producto.nombre;

        const precioDiv = document.getElementById("precioProducto");

        if (producto.precio.includes("antes")) {
            const partes = producto.precio.split("(antes");
            const precioFinal = partes[0].trim();
            const precioOriginal = partes[1].replace(")", "").trim();

            precioDiv.innerHTML = `
            <p class="precio-descuento">${precioFinal}</p>
            <p class="precio-original" style="text-decoration: line-through; color: gray;">${precioOriginal}</p>
        `;
        } else {
            precioDiv.innerHTML = `<p class="precio-normal">${producto.precio}</p>`;
        }
    }

    /* ========== SCROLL REVEAL ========== */
    function revealOnScroll() {
        const reveals = document.querySelectorAll(".reveal");
        const windowHeight = window.innerHeight;

        reveals.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            const visible = 150;

            if (elementTop < windowHeight - visible) {
                el.classList.add("active");
            } else {
                el.classList.remove("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

});