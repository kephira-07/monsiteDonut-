<?php
$servername = "localhost";
$username = "root";
$password = ""; // ou ton mot de passe MySQL
$dbname = "nom_de_ta_base";

// Connexion à la base
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connexion échouée: " . $conn->connect_error);
}

// Récupération des données
$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

// Insertion dans la base
$sql = "INSERT INTO contact (name, email, message) VALUES ('$name', '$email', '$message')";
if ($conn->query($sql) === TRUE) {
    echo "Message envoyé avec succès !";
} else {
    echo "Erreur : " . $sql . "<br>" . $conn->error;
}
$conn->close();
?>
<!-- CREATE TABLE contact (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  message TEXT
); -->