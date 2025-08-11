function Ingreso (){
    const ValidarUsuario= document.getElementById("Usuario").value;
    const ValidarPassword= document.getElementById("Password").value;

    if 
        (ValidarUsuario== "andres" && ValidarPassword== "1234"){
        window.location.href= "perfil.html";
    }
    else {
        alert("datos incorrectos")
    }

    
}