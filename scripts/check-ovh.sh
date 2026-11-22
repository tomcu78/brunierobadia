#!/usr/bin/env bash
# Vérifie le site en ligne sur OVH. Rien n'est modifié : uniquement des requêtes de lecture.
# Usage : npm run check:ovh -- test.brunierobadia.com   (adresse de test, avant bascule)
#         npm run check:ovh                              (www.brunierobadia.com, après bascule)
HOST=${1:-www.brunierobadia.com}
fail=0
check() { # url, code attendu, motif attendu dans l'adresse de redirection (facultatif)
  local res code loc
  res=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 20 "$1")
  code=${res%% *}; loc=${res#* }
  if [ "$code" = "$2" ] && { [ -z "${3:-}" ] || [[ "$loc" == *"$3"* ]]; }; then ok="OK  "; else ok="ÉCHEC"; fail=1; fi
  printf "  %s %-58s %s %s\n" "$ok" "$1" "$code" "$loc"
}
echo "Vérification de $HOST"
check "https://$HOST/" 200
check "https://$HOST/studios" 200
check "https://$HOST/projets/hermes-maison-hermes-les-podiums" 200
check "https://$HOST/en/clients/luxe" 200
check "https://$HOST/studios/" 301 "/studios"
check "https://$HOST/projects" 301 "/projets"
check "https://$HOST/projects/recZzPj9iTg5HjR6Y" 301 "balenciaga"
check "https://$HOST/offres/brand-transformation" 301 "/offres"
check "https://$HOST/main-H54M5YE6.js" 410
check "https://$HOST/page-qui-nexiste-pas" 404
check "https://$HOST/robots.txt" 200
check "https://$HOST/sitemap-index.xml" 200
check "https://$HOST/contact.php" 303 "/contact"
if [ "$HOST" = "www.brunierobadia.com" ]; then
  check "http://www.brunierobadia.com/studios" 301 "https://www.brunierobadia.com/studios"
  check "https://brunierobadia.com/studios" 301 "https://www.brunierobadia.com/studios"
  check "http://brunierobadia.com/" 301 "https://www.brunierobadia.com/"
fi
# PHP exécuté (et pas affiché en clair)
if curl -s --max-time 20 "https://$HOST/contact.php" | grep -q "<?php"; then echo "  ÉCHEC contact.php s'affiche en clair : PHP n'est pas exécuté"; fail=1; else echo "  OK   contact.php est bien exécuté par PHP"; fi
echo
[ $fail = 0 ] && echo "Tout est bon." || echo "Au moins un point en échec : ne pas basculer (ou revenir au dossier www dans le Multisite)."
exit $fail
