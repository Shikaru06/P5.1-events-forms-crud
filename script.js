
let pets = [];
let editando = false; 

const form = document.getElementById("petForm");
const lista = document.getElementById("petList");
const error = document.getElementById("error");
const boton = document.getElementById("submitBtn");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const pet = {
        name: document.getElementById("name").value,
        description: document.getElementById("description").value,
        image: document.getElementById("image").value,
        birthdate: document.getElementById("birthdate").value,
        price: Number(document.getElementById("price").value),
        code: document.getElementById("code").value,
        sold: document.getElementById("sold").checked
    };

    // Validaciones
    if (!pet.name || !pet.description || !pet.image || !pet.birthdate || !pet.price || !pet.code) {
        error.textContent = "Rellena todos los campos.";
        return;
    }
    if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif)$/i.test(pet.image)) {
        error.textContent = "La imagen debe acabar en .jpg, .jpeg, .png o .gif";
        return;
    }
    if (new Date(pet.birthdate) > new Date()) {
        error.textContent = "La fecha no puede ser futura.";
        return;
    }
    if (pet.price <= 0) {
        error.textContent = "El precio debe ser mayor que 0.";
        return;
    }
    if (!/^[A-Za-z]{3}[0-9]{3}$/.test(pet.code)) {
        error.textContent = "El código debe ser 3 letras y 3 números (ej. CAT123).";
        return;
    }

    error.textContent = "";

    if (editando === false) {
        pets.push(pet);
    } else {
        pets[editando] = pet;
        editando = false;
        boton.textContent = "Añadir mascota";
    }

    form.reset();
    mostrar();
});

function mostrar() {
    lista.innerHTML = "";

    for (let i = 0; i < pets.length; i++) {
        const p = pets[i];
        const vendido = p.sold ? '<span class="sold-label">VENDIDO</span>' : "";

        lista.innerHTML +=
            '<div class="pet">' +
            '<img src="' + p.image + '" alt="' + p.name + '">' +
            "<h3>" + p.name + " " + vendido + "</h3>" +
            "<p>" + p.description + "</p>" +
            "<p>Nacimiento: " + p.birthdate + "</p>" +
            "<p>Precio: " + p.price + " €</p>" +
            "<p>Código: " + p.code + "</p>" +
            '<button onclick="editar(' + i + ')">Editar</button> ' +
            '<button onclick="cambiarVendido(' + i + ')">Cambiar vendido</button> ' +
            '<button onclick="eliminar(' + i + ')">Eliminar</button>' +
            "</div>";
    }
}

function editar(i) {
    const p = pets[i];
    document.getElementById("name").value = p.name;
    document.getElementById("description").value = p.description;
    document.getElementById("image").value = p.image;
    document.getElementById("birthdate").value = p.birthdate;
    document.getElementById("price").value = p.price;
    document.getElementById("code").value = p.code;
    document.getElementById("sold").checked = p.sold;

    editando = i;
    boton.textContent = "Guardar cambios";
}

function cambiarVendido(i) {
    pets[i].sold = !pets[i].sold;
    mostrar();
}

function eliminar(i) {
    pets.splice(i, 1);
    mostrar();
}
