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

read -r -p "Serveur FTP OVH [ftp.cluster129.hosting.ovh.net] : " FTP_HOST
FTP_HOST=${FTP_HOST:-ftp.cluster129.hosting.ovh.net}
read -r -p "Identifiant FTP [bruniei] : " FTP_USER
FTP_USER=${FTP_USER:-bruniei}
read -r -p "Dossier de destination sur le serveur [brunierobadia] : " REMOTE_DIR
REMOTE_DIR=${REMOTE_DIR:-brunierobadia}
if [ "$REMOTE_DIR" = "www" ]; then
  echo "Par sécurité, ce script n'écrit pas dans www/ (l'ancien site). Choisissez un autre dossier."
  exit 1
fi
# mot de passe : lu dans le trousseau du Mac (élément « MDP OVH »), sinon demandé
FTP_PASS=$(security find-generic-password -a "$FTP_USER" -s "MDP OVH" -w 2>/dev/null || true)
if [ -z "$FTP_PASS" ]; then read -r -s -p "Mot de passe FTP (rien ne s'affiche) : " FTP_PASS; echo; else echo "Mot de passe FTP lu dans le trousseau."; fi

echo "→ Construction du site…"
npm run build >/dev/null
test -f dist/index.html && test -f dist/.htaccess && test -f dist/contact.php || { echo "dist/ incomplet : arrêt."; exit 1; }

export LFTP_PASSWORD="$FTP_PASS"
# SFTP (port 22) : chiffré, plus fiable que le FTP simple ; 4 fichiers à la fois ; on réessaie si la connexion lâche
LFTP_SET="set sftp:auto-confirm yes; set net:timeout 20; set net:max-retries 5; set net:reconnect-interval-base 3;"
# sauvegarde complète de l'ancien site (www/) sur le Mac, une seule fois, avant tout envoi
BACKUP="$HOME/Desktop/BrunierObadia/90_Archives/Ancien-site-www_serveur-OVH"
if [ -z "$(find "$BACKUP" -type f 2>/dev/null | head -1)" ]; then
  echo "→ Sauvegarde de l'ancien site (www/) dans ${BACKUP}…"
  mkdir -p "$BACKUP"
  lftp --env-password -u "$FTP_USER" "sftp://$FTP_HOST" -e "$LFTP_SET mirror --parallel=4 --no-perms --verbose=0 www \"$BACKUP\"; bye" || { echo "Sauvegarde impossible : arrêt, rien n'a été envoyé."; exit 1; }
  echo "   $(find "$BACKUP" -type f | wc -l | tr -d ' ') fichiers sauvegardés."
fi

echo "→ Envoi dans ${REMOTE_DIR}/ (fichiers cachés compris)…"
lftp --env-password -u "$FTP_USER" "sftp://$FTP_HOST" -e "$LFTP_SET mkdir -p $REMOTE_DIR; mirror -R --parallel=4 --only-newer --no-perms --verbose=0 --exclude-glob .DS_Store dist $REMOTE_DIR; cls -a ${REMOTE_DIR}/.htaccess; bye"
unset LFTP_PASSWORD FTP_PASS

echo
echo "Envoi terminé. L'ancien site (www/) est intact."
echo "Étape suivante : tester ${REMOTE_DIR}/ sur l'adresse de test, puis basculer dans le Multisite OVH"
echo "(voir 04_Site_Web/MISE-EN-LIGNE-OVH.md)."
