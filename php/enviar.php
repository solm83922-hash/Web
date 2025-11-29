<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $nombre = $_POST['use'];
    $email = $_POST['email'];
    $telefono = $_POST['telefono'];
    $modelo = $_POST['modelo'];
    $mensaje = $_POST['message'];

    $destino = "montespaola230@gmail.com"; 
    $asunto = "Nuevo mensaje de MotoShop";

    $contenido = "
    Nombre: $nombre \n
    Correo: $email \n
    Teléfono: $telefono \n
    Modelo de Moto: $modelo \n
    Mensaje: $mensaje
    ";

    mail($destino, $asunto, $contenido);

    echo "<script>alert('Mensaje enviado correctamente.'); window.location.href='index.html';</script>";
}
?>
