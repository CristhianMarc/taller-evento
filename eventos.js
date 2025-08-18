document.addEventListener('DOMContentLoaded',() => {
    const contenedor = document.getElementById('contenedor');
    const boton = document.getElementById('btn-saludar');
    
    contenedor.addEventListener('click', () => {
        alert('Hola! Soy el div');


    
    });

    boton.addEventListener('click', (e) => {
        e.stopPropagation();
        alert('Hola!')
    });
});