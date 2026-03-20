//Arreglo de habilidades
const habilidades = [
  "JavaScript",
  "CSS",
  "APIs",
  "HTML",
  "Git",
  "DOM",
  "Fetch"
];

// Función que renderiza etiquetas
const mostrarEtiquetas = (lista) => {
  const contenedor = document.querySelector("#etiquetas");
  contenedor.innerHTML = "";

  lista.forEach((habilidad) => {
    const span = document.createElement("span");
    span.classList.add("etiqueta");
    span.textContent = habilidad;
    contenedor.appendChild(span);
  });
};

//construir un objeto de perfil
const construirPerfil = (datos) => {
  return {
    nombre:  datos.name,
    usuario: "@" + datos.login,
    email:   datos.email    || "No disponible",
    ciudad:  datos.location || "Sin ubicación",
    avatar:  datos.avatar_url
  };
};

// Actualizar el DOM
const renderizarPerfil = (perfil) => {
  document.querySelector("#nombre").textContent  = perfil.nombre;
  document.querySelector("#usuario").textContent = perfil.usuario;
  document.querySelector("#email").textContent   = perfil.email;
  document.querySelector("#ciudad").textContent  = perfil.ciudad;
  document.querySelector("#avatar").src          = perfil.avatar;
};

// Fetch API
const cargarUsuario = async () => {
  const mensaje = document.querySelector("#mensaje");

  try {
    //Mostrar mensaje de carga
    mensaje.textContent = "Cargando...";

    //Hacer el fetch con await
    const lista = await fetch("https://api.github.com/users");
    const usuarios = await lista.json();
    const datos = usuarios[Math.floor(Math.random() * usuarios.length)];

    //Construir el objeto de perfil
    const perfil = construirPerfil(datos);

    //Renderizar el perfil en el DOM
    renderizarPerfil(perfil);

    //Mostrar las etiquetas de habilidades
    mostrarEtiquetas(habilidades);

    //Limpiar el mensaje
    mensaje.textContent = "";

  } catch (error) {
    //Mostrar error si algo falla
    mensaje.textContent = "Error al cargar usuario";
  }
};

//Conectar el botón
document.querySelector("#btn").addEventListener("click", cargarUsuario);