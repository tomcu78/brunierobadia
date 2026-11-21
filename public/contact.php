<?php
// Formulaire de contact BrunierObadia : envoie le message à tous les associés.
// Fonctionne sur l'hébergement OVH (PHP + mail()). Sur Vercel (preview statique), ce fichier n'est pas exécuté.

// --- destinataires : tous les associés
$TO = [
  // TEMPORAIRE (tests du formulaire) : Jonas et Jean-Paul retirés, à remettre avant la mise en ligne
  // 'jonasobadia@brunierobadia.com',
  // 'jeanpaulbrunier@brunierobadia.com',
  'cottutom@outlook.fr',
];
$FROM = 'contact@brunierobadia.com';   // adresse d'envoi : doit appartenir au domaine hébergé chez OVH

header('X-Robots-Tag: noindex');
$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
$lang = (isset($_POST['lang']) && $_POST['lang'] === 'en') ? 'en' : 'fr';
$back = $lang === 'en' ? '/en/contact' : '/contact';

function reply($ok, $msg, $wantsJson, $back) {
  if ($wantsJson) {
    http_response_code($ok ? 200 : 400);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok, 'message' => $msg]);
  } else {
    header('Location: ' . $back . ($ok ? '?envoye=1' : '?erreur=1') . '#formulaire', true, 303);
  }
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(false, 'Méthode non autorisée.', $wantsJson, $back);

// --- anti-spam : champ piège (invisible pour un humain) et délai minimal de remplissage
if (!empty($_POST['site_web'])) reply(true, 'OK', $wantsJson, $back);
$t = isset($_POST['t']) ? intval($_POST['t']) : 0;
if ($t > 0 && (time() * 1000 - $t) < 3000) reply(false, 'Envoi trop rapide, merci de réessayer.', $wantsJson, $back);

$clean = function ($k, $max) {
  $v = isset($_POST[$k]) ? trim((string) $_POST[$k]) : '';
  $v = str_replace(["\r", "\0"], '', $v);
  return mb_substr($v, 0, $max);
};
$name    = $clean('nom', 120);
$company = $clean('societe', 160);
$email   = $clean('email', 200);
$phone   = $clean('telephone', 40);
// sujets : plusieurs cases possibles (sujet[]) ; repli sur un champ simple
$subjects = isset($_POST['sujet']) ? (array) $_POST['sujet'] : [];
$subjects = array_slice(array_filter(array_map(function ($v) { return mb_substr(trim(str_replace(["\r", "\n", "\0"], '', (string) $v)), 0, 80); }, $subjects), 'strlen'), 0, 5);
$subject = implode(' + ', $subjects);
$message = $clean('message', 5000);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  reply(false, $lang === 'en' ? 'Please fill in your name, a valid e-mail and your message.' : 'Merci d’indiquer votre nom, un e-mail valide et votre message.', $wantsJson, $back);
}
// aucune injection d'en-tête possible : pas de retour à la ligne dans les champs courts
foreach ([$name, $company, $email, $phone, $subject] as $f) {
  if (preg_match('/[\n\r]/', $f)) reply(false, 'Champ invalide.', $wantsJson, $back);
}

$title = 'Site BrunierObadia · ' . ($subject !== '' ? $subject : 'Nouveau message') . ' · ' . $name;
$body  = "Nouveau message depuis le formulaire de contact de brunierobadia.com\n\n"
       . "Nom : $name\n"
       . ($company !== '' ? "Société : $company\n" : '')
       . "E-mail : $email\n"
       . ($phone !== '' ? "Téléphone : $phone\n" : '')
       . ($subject !== '' ? "Sujet : $subject\n" : '')
       . "\n$message\n";

$headers = [
  'From: BrunierObadia <' . $FROM . '>',
  'Reply-To: ' . $name . ' <' . $email . '>',
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];
$encodedTitle = '=?UTF-8?B?' . base64_encode($title) . '?=';
$sent = mail(implode(', ', $TO), $encodedTitle, $body, implode("\r\n", $headers), '-f' . $FROM);

reply($sent, $sent
  ? ($lang === 'en' ? 'Thank you, your message has been sent to the partners.' : 'Merci, votre message a bien été envoyé aux associés.')
  : ($lang === 'en' ? 'Sending failed. Please call us at +33 1 89 71 33 00.' : 'L’envoi a échoué. Appelez-nous au 01 89 71 33 00.'),
  $wantsJson, $back);
