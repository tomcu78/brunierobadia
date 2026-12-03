<?php
// Formulaire de contact BrunierObadia : envoie le message aux associés concernés par la demande.
// Fonctionne sur l'hébergement OVH (PHP + mail()), gratuit, sans service extérieur.
// Sur Vercel (préversion statique), ce fichier n'est pas exécuté.

// --- destinataires
// toujours : Jean-Paul et Jonas
$TO_ALWAYS = [
  'jonasobadia@brunierobadia.com',
  'jeanpaulbrunier@brunierobadia.com',
];
// en plus, selon l'offre cochée (on reconnaît l'offre à un mot de son intitulé, en français comme en anglais)
$TO_BY_OFFER = [
  'AI Endorsement' => ['cottutom@outlook.fr'],   // Tom
  'Andaman'        => [],                        // adresse Andaman Signal à ajouter ici plus tard
];
$FROM = 'contact@brunierobadia.com';   // adresse d'envoi : du domaine, autorisée par le SPF (include:mx.ovh.com)
$SITE_HOSTS = ['brunierobadia.com', 'www.brunierobadia.com', 'test.brunierobadia.com'];

date_default_timezone_set('Europe/Paris');               // heure de Paris dans le mail
header('X-Robots-Tag: noindex');
$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
$lang = (isset($_POST['lang']) && $_POST['lang'] === 'en') ? 'en' : 'fr';
$back = $lang === 'en' ? '/en/contact' : '/contact';
$L = function ($fr, $en) use ($lang) { return $lang === 'en' ? $en : $fr; };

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
// un robot repéré reçoit un « merci » : il ne sait pas qu'il a été filtré, et rien n'est envoyé
$silentDrop = function () use ($L, $wantsJson, $back) {
  reply(true, $L('Merci, votre message a bien été envoyé aux associés.', 'Thank you, your message has been sent to the partners.'), $wantsJson, $back);
};

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(false, 'Méthode non autorisée.', $wantsJson, $back);

// ---------------------------------------------------------------------------
// ANTI-SPAM (sans service extérieur, sans cookie, sans case « je ne suis pas un robot »)
// ---------------------------------------------------------------------------
// 1. le formulaire doit venir du site lui-même
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : (isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : '');
$originHost = $origin !== '' ? strtolower((string) parse_url($origin, PHP_URL_HOST)) : '';
$selfHost = strtolower(preg_replace('/:\d+$/', '', isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : ''));
if ($originHost !== '' && $originHost !== $selfHost && !in_array($originHost, $SITE_HOSTS, true)) $silentDrop();

// 2. champ piège, invisible pour un humain : un robot le remplit
if (!empty($_POST['site_web'])) $silentDrop();

// 3. temps passé sur le formulaire (mesuré par la page) : moins de 4 secondes, c'est un robot
//    (sans JavaScript, la valeur est absente : les autres contrôles s'appliquent quand même)
$elapsed = isset($_POST['t']) && $_POST['t'] !== '' ? (int) $_POST['t'] : -1;
if ($elapsed >= 0 && $elapsed < 4000) reply(false, $L('Envoi trop rapide, merci de réessayer.', 'Sent too quickly, please try again.'), $wantsJson, $back);

$clean = function ($k, $max) {
  $v = isset($_POST[$k]) ? trim((string) $_POST[$k]) : '';
  $v = str_replace(["\r", "\0"], '', $v);
  return mb_substr($v, 0, $max);
};
$name    = $clean('nom', 120);
$company = $clean('societe', 160);
$email   = $clean('email', 200);
$phone   = $clean('telephone', 40);
$subjects = isset($_POST['sujet']) ? (array) $_POST['sujet'] : [];
$subjects = array_slice(array_filter(array_map(function ($v) { return mb_substr(trim(str_replace(["\r", "\n", "\0"], '', (string) $v)), 0, 80); }, $subjects), 'strlen'), 0, 5);
$subject = implode(' + ', $subjects);
// destinataires de ce message : Jean-Paul et Jonas, plus ceux des offres cochées
$TO = $TO_ALWAYS;
foreach ($TO_BY_OFFER as $key => $extra) {
  foreach ($subjects as $sj) {
    if (stripos($sj, $key) !== false) { $TO = array_merge($TO, $extra); break; }
  }
}
$TO = array_values(array_unique($TO));
$message = $clean('message', 5000);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  reply(false, $L('Merci d’indiquer votre nom, un e-mail valide et votre message.', 'Please fill in your name, a valid e-mail and your message.'), $wantsJson, $back);
}
// aucune injection d'en-tête : pas de retour à la ligne dans les champs courts
foreach ([$name, $company, $email, $phone, $subject] as $f) {
  if (preg_match('/[\n\r]/', $f)) $silentDrop();
}
// 4. contenu typique du spam : liens à la chaîne, liens dans le nom, balises de forum, message vide de sens
$links = preg_match_all('~(https?://|www\.)~i', $message);
if ($links > 2) $silentDrop();
if (preg_match('~(https?://|www\.|\.ru\b|\.xyz\b)~i', $name . ' ' . $company)) $silentDrop();
if (preg_match('~\[(url|link)=|<a\s+href~i', $message)) $silentDrop();
if (mb_strlen($message) < 10) reply(false, $L('Votre message est un peu court : dites-nous en quelques mots votre projet.', 'Your message is a bit short: tell us about your project in a few words.'), $wantsJson, $back);
// adresse e-mail jetable (liste courte des services les plus utilisés par les robots)
$domain = strtolower(substr(strrchr($email, '@'), 1));
$disposable = ['mailinator.com', 'yopmail.com', 'guerrillamail.com', 'tempmail.com', 'temp-mail.org', '10minutemail.com', 'trashmail.com', 'sharklasers.com', 'getnada.com', 'dispostable.com'];
if (in_array($domain, $disposable, true)) $silentDrop();

// 5. limite d'envoi par visiteur (adresse IP hachée, jamais conservée en clair, effacée après 24 h)
//    3 messages par heure et 6 par jour ; un même message renvoyé deux fois n'est envoyé qu'une fois
$store = sys_get_temp_dir() . '/bo-contact-' . substr(hash('sha256', __DIR__), 0, 12) . '.json';
$now = time();
$ipKey = hash('sha256', (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '') . '|' . __DIR__);
$msgKey = hash('sha256', mb_strtolower($email . '|' . $message));
$db = is_file($store) ? json_decode((string) @file_get_contents($store), true) : [];
if (!is_array($db)) $db = [];
$db = array_filter($db, function ($e) use ($now) { return isset($e['at']) && $now - $e['at'] < 86400; });
$mine = array_filter($db, function ($e) use ($ipKey) { return $e['ip'] === $ipKey; });
$lastHour = array_filter($mine, function ($e) use ($now) { return $now - $e['at'] < 3600; });
foreach ($db as $e) { if ($e['msg'] === $msgKey) $silentDrop(); }
if (count($lastHour) >= 3 || count($mine) >= 6) {
  reply(false, $L('Vous avez déjà envoyé plusieurs messages. Pour nous joindre tout de suite : 01 89 71 33 00.', 'You have already sent several messages. To reach us now: +33 1 89 71 33 00.'), $wantsJson, $back);
}

// ---------------------------------------------------------------------------
// LE MAIL : texte + version mise en forme, sans image ni lien de suivi (bien vu des filtres anti-spam)
// ---------------------------------------------------------------------------
$h = function ($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); };
$enc = function ($s) { return '=?UTF-8?B?' . base64_encode($s) . '?='; };
$langLabel = $lang === 'en' ? 'anglais' : 'français';
$date = date('d/m/Y à H:i');

$title = 'Nouveau contact · ' . $name . ($company !== '' ? ' (' . $company . ')' : '') . ($subject !== '' ? ' · ' . $subject : '');

$text = "Nouveau message reçu depuis le formulaire de brunierobadia.com\n"
      . "Le $date, page en $langLabel.\n\n"
      . "Nom : $name\n"
      . ($company !== '' ? "Société : $company\n" : '')
      . "E-mail : $email\n"
      . ($phone !== '' ? "Téléphone : $phone\n" : '')
      . ($subject !== '' ? "Sujet : $subject\n" : '')
      . "\nMessage :\n$message\n\n"
      . "--\nPour répondre, utilisez simplement « Répondre » : la réponse part directement à $email.\n";

$row = function ($k, $v) use ($h) {
  return '<tr><td style="padding:6px 16px 6px 0;color:#7a7a7a;font:12px/1.4 Arial,sans-serif;white-space:nowrap;vertical-align:top">' . $k . '</td>'
       . '<td style="padding:6px 0;color:#0a0a0a;font:15px/1.4 Arial,sans-serif">' . $v . '</td></tr>';
};
$html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>' . $h($title) . '</title></head>'
      . '<body style="margin:0;padding:0;background:#f4f2ee">'
      . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f2ee"><tr><td align="center" style="padding:28px 12px">'
      . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff">'
      . '<tr><td style="background:#510000;padding:22px 28px;color:#ffffff;font:500 13px/1 Arial,sans-serif;letter-spacing:2px;text-transform:uppercase">BrunierObadia · Nouveau contact</td></tr>'
      . '<tr><td style="padding:28px 28px 8px"><p style="margin:0 0 4px;font:22px/1.25 Arial,sans-serif;color:#0a0a0a">' . $h($name) . ($company !== '' ? ' <span style="color:#7a7a7a">· ' . $h($company) . '</span>' : '') . '</p>'
      . '<p style="margin:0;font:12px/1.4 Arial,sans-serif;color:#7a7a7a">Reçu le ' . $h($date) . ' depuis brunierobadia.com (page en ' . $langLabel . ')</p></td></tr>'
      . '<tr><td style="padding:16px 28px"><table role="presentation" cellpadding="0" cellspacing="0">'
      . $row('E-mail', '<a href="mailto:' . $h($email) . '" style="color:#510000">' . $h($email) . '</a>')
      . ($phone !== '' ? $row('Téléphone', '<a href="tel:' . $h(preg_replace('/[^0-9+]/', '', $phone)) . '" style="color:#510000">' . $h($phone) . '</a>') : '')
      . ($subject !== '' ? $row('Sujet', $h($subject)) : '')
      . '</table></td></tr>'
      . '<tr><td style="padding:8px 28px 28px"><div style="border-left:3px solid #510000;padding:4px 0 4px 16px;font:15px/1.6 Arial,sans-serif;color:#0a0a0a">' . nl2br($h($message)) . '</div></td></tr>'
      . '<tr><td style="padding:16px 28px;border-top:1px solid #e3e3dc;font:12px/1.5 Arial,sans-serif;color:#7a7a7a">Pour répondre, cliquez simplement sur « Répondre » : la réponse part directement à ' . $h($email) . '.</td></tr>'
      . '</table></td></tr></table></body></html>';

$boundary = 'bo-' . bin2hex(random_bytes(12));
$body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
      . chunk_split(base64_encode($text))
      . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
      . chunk_split(base64_encode($html))
      . "--$boundary--\r\n";

$headers = [
  'From: ' . $enc('Site BrunierObadia') . ' <' . $FROM . '>',
  'Reply-To: ' . $enc($name) . ' <' . $email . '>',
  'Date: ' . date('r'),
  'Message-ID: <' . bin2hex(random_bytes(16)) . '@brunierobadia.com>',
  'MIME-Version: 1.0',
  'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
];
$sent = mail(implode(', ', $TO), $enc($title), $body, implode("\r\n", $headers), '-f' . $FROM);

if ($sent) {
  $db[] = ['at' => $now, 'ip' => $ipKey, 'msg' => $msgKey];
  @file_put_contents($store, json_encode(array_values($db)), LOCK_EX);
}

reply($sent, $sent
  ? $L('Merci, votre message a bien été envoyé aux associés.', 'Thank you, your message has been sent to the partners.')
  : $L('L’envoi a échoué. Appelez-nous au 01 89 71 33 00.', 'Sending failed. Please call us at +33 1 89 71 33 00.'),
  $wantsJson, $back);
