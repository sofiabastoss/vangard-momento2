<?php

//no me funciona :(
// Datos de conexión
$servername = "localhost";
$username = "root";       // usuario por defecto en XAMPP
$password = "";           // sin contraseña por defecto
$dbname = "vangard";  // nombre de la base de datos

// Crear conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
  die("Error de conexión: " . $conn->connect_error);
}

// Capturar los datos del formulario con método POST
$nombre = $_POST['name'];
$email = $_POST['email'];
$mensaje = $_POST['message'];

// Insertar en la base de datos
$sql = "INSERT INTO contactos (nombre, email, mensaje) VALUES ('$nombre', '$email', '$mensaje')";

if ($conn->query($sql) === TRUE) {
  echo "<p style='font-family: Arial; font-size: 18px; color: green; text-align:center; margin-top:50px;'>
          Gracias por tu consulta. Estaremos analizando tu mensaje y te enviaremos una respuesta.
        </p>";
} else {
  echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>