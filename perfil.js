const contenedor= document.getElementById("imagenes");
const totalimagenes= 11;

for (let i = 1; i <= totalimagenes; i++){
    const img = document.createElement ("img");
    img.src =`imsperfil/img${i}.jpg` ;
    img.alt = "imagen${i}";
    contenedor.appendChild(img); 
}
// esto es para poder subirt imagenes desde el selector de archivos local
document.addEventListener("DOMContentLoaded", function(){
    const enlace = document.getElementById("abrirArchivo");
    const inputArchivo = document.getElementById("inputArchivo");

    enlace.addEventListener("click", function (e){
         e.preventDefault();  // Esto evita que el <a> recargue la pagina
        inputArchivo.click();  // Esto me abre el selector de archivos
    }
)});


inputArchivo.addEventListener("change", function() {
    const archivo = inputArchivo.files[0];
    if (archivo){
        console.log("afrchivo seleccionado:", archivo.name)
    }
});

