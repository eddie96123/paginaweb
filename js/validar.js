function validar() {
    //Creacion de variables
    var nombre, usuario,contra, contrase;
    //Asignacion de variables a los valores de los campos del formulario
    nombre = document.getElementById('nom').value;
    usuario = document.getElementById('usu').value;
    contra = document.getElementById('contra').value;
    //email = document.getElementById('correo').value;

    //Expreciones regulares paravalidacion de email y contraseña

    //email = /\w+@\w+\.\w+/; //Formato de correo
    contrase = /[A-Z]{1}[a-z]{5}[0-9]{2}/; //1 mayuscula, 5 minusculas, 2 numeros

    //validar qu elos campos esten llenos
    if (nombre == "" || usuario == "" || contra == ""){
        alert("Todos los campos son obligatorios");
        return false;
    }

    //Validar que los campos de nombre no contenga numeros
    if (!/^[A-Za-z\s]+$/.test(nombre)){
        alert("El nombre no es valido, ingresa solamente letras");
        return false;
    }

    //Validar lonjitud de nombre y apellidos
    if(nombre.length > 45 || usuario.length > 45 || contra.length > 12){
        alert("Estos campos exeden el numero de caracteres permitidos");
        return false;
    }

    //validarel correo electronico
    //if(!email.test(correo)){
      //  alert("Formato de correo electronico incorrexto");
        //return false;
    //}

    //Validar contraseña con el formato
    if (!contrase.test(contra)){
        alert("La contraseña debe de contener al menos una mayuscula, cisco minusculas y dos numeros.");
        return false;
    }
    //Si todas las validacines pasan, permite el envio de datos del formulario a la base
return True;

}
