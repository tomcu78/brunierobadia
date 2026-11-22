#!/usr/bin/env bash
# Envoi du site sur l'hébergement OVH, dans un DOSSIER SÉPARÉ : l'ancien site (dossier www/) n'est pas touché.
# Usage : npm run deploy:ovh   (ou : bash scripts/deploy-ovh.sh)
#
# Procédure complète : 04_Site_Web/MISE-EN-LIGNE-OVH.md
#   1. ce script envoie dist/ dans un nouveau dossier (par défaut site-2026/) ;
#   2. on teste ce dossier sur une adresse de test (test.brunierobadia.com, via le Multisite OVH) ;
#   3. on bascule brunierobadia.com et www vers ce dossier dans le Multisite OVH ;
#   4. retour arrière en un clic : remettre le dossier www.
#
# Le mot de passe FTP est demandé au lancement et tapé par vous : il n'est jamais écrit dans un fichier.
# Rien n'est supprimé sur le serveur.
set -euo pipefail
cd "$(dirname "$0")/.."

if ! command -v lftp >/dev/null 2>&1; then
  echo "lftp est nécessaire. Installez-le une fois avec :  brew install lftp"
  exit 1
fi

read -r -p "Serveur FTP OVH (ex. ftp.cluster0XX.hosting.ovh.net) : " FTP_HOST
read -r -p "Identifiant FTP : " FTP_USER
read -r -p "Dossier de destination sur le serveur [site-2026] : " REMOTE_DIR
REMOTE_DIR=${REMOTE_DIR:-site-2026}
if [ "$REMOTE_DIR" = "www" ]; then
  echo "Par sécurité, ce script n'écrit pas dans www/ (l'ancien site). Choisissez un autre dossier."
  exit 1
fi
read -r -s -p "Mot de passe FTP (rien ne s'affiche) : " FTP_PASS; echo

echo "→ Construction du site…"
npm run build >/dev/null
test -f dist/index.html && test -f dist/.htaccess && test -f dist/contact.php || { echo "dist/ incomplet : arrêt."; exit 1; }

echo "→ Envoi dans $REMOTE_DIR/ (fichiers cachés compris)…"
export LFTP_PASSWORD="$FTP_PASS"
lftp --env-password -u "$FTP_USER" "$FTP_HOST" -e "mkdir -p $REMOTE_DIR; mirror -R --no-perms --verbose=0 --exclude-glob .DS_Store dist $REMOTE_DIR; cls -a $REMOTE_DIR/.htaccess; bye"
unset LFTP_PASSWORD FTP_PASS

echo
echo "Envoi terminé. L'ancien site (www/) est intact."
echo "Étape suivante : tester $REMOTE_DIR/ sur l'adresse de test, puis basculer dans le Multisite OVH"
echo "(voir 04_Site_Web/MISE-EN-LIGNE-OVH.md)."
