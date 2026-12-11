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
  <link href="https://fonts.googleapis.com/css2?family=Antonio:wght@500;700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <meta name="description" content="Get in touch with Will Houston, Senior Software Engineer and Team Lead.">
  <link rel="canonical" href="https://jawsnapper.com/will/contact.php">
  <link rel="icon" href="favicon.ico" sizes="any">
  <link rel="icon" href="img/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="img/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Will Houston">
  <meta property="og:title" content="Contact | Will Houston">
  <meta property="og:description" content="Get in touch with Will Houston, Senior Software Engineer and Team Lead.">
  <meta property="og:url" content="https://jawsnapper.com/will/contact.php">
  <meta property="og:image" content="https://jawsnapper.com/will/img/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Will Houston, Senior Software Engineer / Team Lead">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Contact | Will Houston">
  <meta name="twitter:description" content="Get in touch with Will Houston, Senior Software Engineer and Team Lead.">
  <meta name="twitter:image" content="https://jawsnapper.com/will/img/og-image.jpg">
  <link rel="stylesheet" href="site.css?v=20261211a">
</head>
<body>
  <nav class="nav">
    <a class="brand" href="index.html">Will Houston</a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <div class="links"><a href="index.html">Home</a><a href="work.html">Work</a><a href="journey.html">Tech Journey</a><a href="games.html">Games</a><a class="on" href="contact.php">Contact</a></div>
  </nav>
  <main class="wrap">
    <section class="band" style="margin-top:28px">
      <h1>Contact</h1>
      <p>Hiring, a project, or a question? Send a note below or email me directly. I read both.</p>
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
  <footer class="site-footer">
    <span>Will Houston · Senior Software Engineer / Team Lead · Lakeland, Florida</span>
    <div class="social"><a href="https://github.com/whoustondev" rel="me noopener" target="_blank"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg><span>GitHub</span></a><a href="https://www.linkedin.com/in/houstonwilliam" rel="me noopener" target="_blank"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6a3.7 3.7 0 0 1 3.3-1.8c3.6 0 4.3 2.4 4.3 5.4v6.2zM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1zM7.1 20.4H3.6V9h3.5v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.7c0-.9-.8-1.7-1.8-1.7z"/></svg><span>LinkedIn</span></a></div>
  </footer>
  <script src="nav.js?v=20261211a"></script>
</body>
</html>
