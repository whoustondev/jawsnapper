<?php
$sent = false;
$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $name = trim($_POST["name"] ?? "");
  $email = trim($_POST["email"] ?? "");
  $message = trim($_POST["message"] ?? "");
  if ($name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === "") {
    $error = "Need a name, a real email, and a message.";
  } else {
    $body = "Name: $name\nEmail: $email\n\n$message\n";
    $headers = "From: info@jawsnapper.com\r\nReply-To: $email\r\n";
    $sent = mail("whoustondev@gmail.com", "Will Houston site: $name", $body, $headers);
    if (!$sent) $error = "The host did not accept the mail. Use the email link.";
  }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact | Will Houston</title>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="site.css">
</head>
<body>
  <nav class="nav">
    <a class="brand" href="index.html">Will Houston</a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <div class="links"><a href="index.html">Home</a><a href="work.html">Work</a><a href="games.html">Games</a><a class="on" href="contact.php">Contact</a></div>
  </nav>
  <main class="wrap">
    <section class="band" style="margin-top:28px">
      <h1>Contact</h1>
      <p>The old template form was never hooked up. This one sends through the host. If the host blocks it, the email link still works.</p>
    </section>
    <?php if ($sent): ?><p class="ok">Sent. I will reply from whoustondev@gmail.com.</p><?php endif; ?>
    <?php if ($error): ?><p class="note"><?php echo htmlspecialchars($error); ?></p><?php endif; ?>
    <form method="post" action="contact.php">
      <input name="name" placeholder="Name" required>
      <input name="email" type="email" placeholder="Email" required>
      <textarea name="message" rows="6" placeholder="What do you need built?" required></textarea>
      <button class="button" type="submit">Send</button>
    </form>
    <p><a href="mailto:whoustondev@gmail.com">whoustondev@gmail.com</a></p>
  </main>
  <footer>Draft for willhouston.net.</footer>
  <script src="nav.js"></script>
</body>
</html>
