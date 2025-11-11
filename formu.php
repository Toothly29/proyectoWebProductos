<?php
$host = "localhost";      
$usuario = "root";         
$contrasena = "";         
$base_datos = "formularioweb";

$conn = new mysqli($host, $usuario, $contrasena, $base_datos);

if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}

$nombre = $_POST['nombre'] ?? '';
$email = $_POST['email'] ?? '';
$comentario = $_POST['comentario'] ?? '';

if ($nombre && $email && $comentario) {
    $stmt = $conn->prepare("INSERT INTO formulario (nombre, email, comentario) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $nombre, $email, $comentario);
}

$conn->close();
?>