#!/usr/bin/env bash
# Scribd Premium Downloader - Build (macOS/Linux port of build.bat)
# Lingua / Language: auto da $LANG, oppure ./build.sh --lang it|en|es  (o BUILD_LANG=it)
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CHROME_OUT="$DIR/chrome"
FIREFOX_OUT="$DIR/firefox"
SHARED="$DIR/src/shared"
SRC_CHROME="$DIR/src/chrome"
SRC_FIREFOX="$DIR/src/firefox"

L="${BUILD_LANG:-${LC_ALL:-${LANG:-en}}}"
if [ "${1:-}" = "--lang" ] && [ -n "${2:-}" ]; then L="$2"; fi
case "${L:0:2}" in it) L=it ;; es) L=es ;; *) L=en ;; esac

case "$L" in
it)
  M_START="Avvio della compilazione e del pacchetto..."
  M_ERR="Cartella non trovata:"; M_ERR2="assicurati di aver estratto correttamente lo ZIP."
  M_BUILD="Compilazione"; M_OK="Versione pronta nella cartella"
  M_DONE="Fatto! Ora installa l'estensione nel tuo browser:"
  C1="Vai su  chrome://extensions"; C2="Attiva \"Modalità sviluppatore\" (interruttore in alto a destra)"
  C3="Clicca \"Carica estensione non pacchettizzata\"  ->  seleziona la cartella  chrome/"
  F1="Vai su  about:debugging#/runtime/this-firefox"; F2="Clicca \"Carica componente aggiuntivo temporaneo...\""
  F3="Apri la cartella  firefox/  ->  seleziona  manifest.json" ;;
es)
  M_START="Iniciando proceso de compilación y empaquetado..."
  M_ERR="No se encontró la carpeta:"; M_ERR2="asegúrate de haber extraído el ZIP correctamente."
  M_BUILD="Compilando"; M_OK="Versión generada con éxito en la carpeta"
  M_DONE="¡Listo! Ahora instala la extensión en tu navegador:"
  C1="Ve a  chrome://extensions"; C2="Activa el \"Modo de desarrollador\" (interruptor arriba a la derecha)"
  C3="Haz clic en \"Cargar descomprimida\"  ->  selecciona la carpeta  chrome/"
  F1="Ve a  about:debugging#/runtime/this-firefox"; F2="Haz clic en \"Cargar complemento temporal...\""
  F3="Abre la carpeta  firefox/  ->  selecciona  manifest.json" ;;
*)
  M_START="Starting build and packaging..."
  M_ERR="Could not find folder:"; M_ERR2="make sure you extracted the ZIP correctly."
  M_BUILD="Building"; M_OK="Build ready in folder"
  M_DONE="Done! Now install the extension in your browser:"
  C1="Go to  chrome://extensions"; C2="Enable \"Developer mode\" (top-right switch)"
  C3="Click \"Load unpacked\"  ->  select the  chrome/  folder"
  F1="Go to  about:debugging#/runtime/this-firefox"; F2="Click \"Load Temporary Add-on...\""
  F3="Open the  firefox/  folder  ->  select  manifest.json" ;;
esac

echo
echo " ======================================================"
echo "    SCRIBD PREMIUM DOWNLOADER - SYSTEM BUILDER"
echo " ======================================================"
echo
echo " $M_START"
echo

for d in "$SHARED" "$SRC_CHROME" "$SRC_FIREFOX"; do
  if [ ! -d "$d" ]; then
    echo " [ERROR] $M_ERR ${d#$DIR/}/  --  $M_ERR2"
    exit 1
  fi
done

build() { # name out src
  echo " $M_BUILD $1/ ..."
  rm -rf "$2"
  mkdir -p "$2"
  cp -R "$SHARED/." "$2/"
  cp -R "$3/." "$2/"
  echo " ---> $M_OK $1/"
}

build chrome  "$CHROME_OUT"  "$SRC_CHROME"
build firefox "$FIREFOX_OUT" "$SRC_FIREFOX"

echo
echo " $M_DONE"
echo
echo "  [ CHROME / EDGE / BRAVE ]"
echo "    1. $C1"
echo "    2. $C2"
echo "    3. $C3"
echo
echo "  [ MOZILLA FIREFOX ]"
echo "    1. $F1"
echo "    2. $F2"
echo "    3. $F3"
echo
