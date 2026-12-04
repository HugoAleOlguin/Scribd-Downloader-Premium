/**
 * Scribd Premium Downloader
 * Translations Library
 * @version 2.9.0
 */

const I18n = {
    es: {
        popup: {
            title: "Scribd Premium",
            subtitle: "Descargador de documentos",
            status: "Lista para usar",
            how_to: "¿CÓMO FUNCIONA?",
            step1: "Abre cualquier documento en <strong>Scribd</strong> que quieras guardar (libro, apunte, presentación, etc.).",
            step2: "Aparecerá un <strong>panel flotante</strong> en la pantalla. Si no lo ves, recarga la página.",
            step3: "Pulsa <strong>'Extraer del Servidor'</strong> para obtener las fotos originales, o <strong>'Descarga Externa'</strong>.",
            footer: "v2.9.0 — Open Source"
        },
        overlay: {
            title: "⚡ Scribd Premium",
            id: "ID:",
            file: "Archivo:",
            pages: "Páginas:",
            analyzing: "Contando páginas...",
            activate: "Ir al modo de descarga",
            // Modo Escaneo 1: Nativo
            hq_native_btn: "Extraer del Servidor",
            hq_native_sub: "Calidad de origen",
            hq_native_badge: "ÓPTIMO",
            hq_native_tooltip: "Descarga las imágenes del documento original directamente desde el servidor para preservar la máxima calidad.",
            // Modo Escaneo 2: Respaldo (zoom-fit)
            hq_fit_btn: "Escaneo Secundario",
            hq_fit_sub: "Captura de pantalla",
            hq_fit_badge: "ESTÁNDAR",
            hq_fit_tooltip: "Captura la pantalla completa del documento. Utiliza esta opción si la extracción del servidor no está disponible.",
            // Botón principal
            hq_btn: "Extraer Premium",
            hq_badge: "RECOMENDADO",
            hq_tooltip: "Obtiene cada página original y genera un PDF exacto. Garantiza resultados óptimos.",
            // Sección con la opción alternativa
            adv_opts: "Opción alternativa",
            // Botón secundario: Externo
            vec_btn: "Descarga Externa",
            vec_badge: "Mejor Calidad",
            vec_tooltip: "Te lleva a usar un servicio de terceros para descargar el documento de un solo golpe. Es lo más veloz, aunque la web se cae a veces.",
            large_doc_warning: "⚠️ Documento extenso ({pages} páginas): La extracción tardará bastante. Puedes probar primero 'Descarga Externa'.",
            hq_long_warning: "Extracción iniciada. Por favor no cierres esta pestaña.",
            states: {
                loading: "Preparando extracción...",
                saving: "Generando PDF final...",
                success: "¡PDF guardado correctamente!",
                error: "Algo salió mal: "
            },
            errors: {
                pdf_lib: "Recarga la página e intenta de nuevo.",
                no_pages: "No se encontraron páginas accesibles.",
                capture: "No se pudo procesar la captura de la pestaña."
            },
            feedback_pause: "⚠️ Manten la pestaña abierta",
            feedback_desc: "Puedes usar el PC o abrir otras ventanas, pero asegúrate de no cerrar esta hasta que termine el proceso.",
            feedback_err_title: "⚠️ La extracción se interrumpió",
            feedback_err_desc: "Vuelve a intentarlo asegurándote de no cerrar la pestaña.",
            feedback_err_help: "Si el problema persiste:<br/><a href='https://github.com/HugoAleOlguin/Scribd-Downloader-Premium/issues' target='_blank' style='color:#60a5fa; text-decoration:underline;'>Repórtalo en GitHub</a> o <a href='https://www.reddit.com/user/Hugo_Ale_Olguin_/' target='_blank' style='color:#60a5fa; text-decoration:underline;'>Escríbeme por Reddit</a>"
        },
        toast: {
            init: { title: "Iniciando", desc: "Conectando al servidor..." },
            verify: { title: "Verificación de Seguridad", desc: "Completando la protección Cloudflare automáticamente..." },
            // Cloudflare no pudo resolverse solo — pedimos ayuda manual al usuario
            verify_manual: {
                title: "Acción requerida",
                desc: "Cloudflare necesita tu ayuda. Completa el captcha en la página y la descarga seguirá sola.",
                help: "<b>¿Qué hago?</b><br/>Haz clic en el cuadro de verificación de Cloudflare que ves en la página. Una vez que lo completes, la extensión continuará automáticamente.<br/><br/>Si no aparece ningún cuadro, recarga la página e inténtalo de nuevo."
            },
            verify_done: { title: "Verificación Completada", desc: "Accediendo al documento..." },
            wait: { title: "Generando Enlace de Descarga", desc: "Esperando respuesta del servidor externo..." },
            // El servidor tardó demasiado en generar el enlace — no es un error crítico
            wait_timeout: {
                title: "El servidor está tardando",
                desc: "El servidor externo no generó el enlace a tiempo. Puedes cerrar esta pestaña e intentarlo de nuevo, o usar 'Escaneo HQ'.",
                help: "<b>¿Qué pasó?</b><br/>El servidor externo de descarga está ocupado o el documento no está disponible temporalmente.<br/><br/>👉 <b>Opciones:</b><br/>• Cierra esta pestaña y vuelve a pulsar 'PDF Original' en unos minutos.<br/>• Usa <b>'Escaneo HQ'</b> como alternativa segura."
            },
            redirect: { title: "Redirigiendo", desc: "Entrando a la fase final de descarga..." },
            analyzing: { title: "Analizando Documento", desc: "Localizando el archivo PDF..." },
            validating: { title: "Verificando Integridad", desc: "Comprobando tamaño y formato del archivo..." },
            success: { title: "¡Documento Validado!", desc: "La descarga ha comenzado. ¡Listo!" },
            error_detected: {
                title: "Documento No Disponible",
                desc: "El servidor indica que este documento no puede descargarse.",
                help: "<b>¿Qué pasó?</b><br/>El servidor externo no tiene disponible este documento en formato PDF original.<br/><br/>👉 <b>Solución:</b> Usa la opción <b>'Escaneo HQ'</b> para capturarlo página a página. Funciona en casi todos los documentos."
            },
            error_damaged: {
                title: "Archivo No Disponible",
                desc: "El PDF original está vacío o dañado.",
                help: "<b>Descarga Fallida:</b><br/>El archivo PDF original no está disponible o está dañado en el servidor externo.<br/><br/>👉 <b>Solución:</b> Cierra esta pestaña y usa la opción <b>'Escaneo HQ'</b> en el panel de la extensión. Este método alternativo funciona en casi todos los documentos."
            },
            error_timeout: { title: "Tiempo de Espera Agotado", desc: "El servidor externo tardó demasiado. Cierra esta pestaña e inténtalo de nuevo en unos minutos." }
        }
    },
    en: {
        popup: {
            title: "Scribd Premium",
            subtitle: "Document Downloader",
            status: "Ready to use",
            how_to: "HOW DOES IT WORK?",
            step1: "Open any <strong>Scribd</strong> document you want to save.",
            step2: "A <strong>floating panel</strong> will appear on the screen. Reload if it doesn't.",
            step3: "Click <strong>'Server Extraction'</strong> as the main method, or <strong>'External Download'</strong> for an alternative.",
            footer: "v2.9.0 — Open Source"
        },
        overlay: {
            title: "⚡ Scribd Premium",
            id: "ID:",
            file: "File:",
            pages: "Pages:",
            analyzing: "Counting pages...",
            activate: "Go to download mode",
            // Scan Mode 1: Native
            hq_native_btn: "Extract from Server",
            hq_native_sub: "Original source quality",
            hq_native_badge: "OPTIMAL",
            hq_native_tooltip: "Downloads the original document images directly from the server to preserve maximum quality.",
            // Scan Mode 2: Backup (zoom-fit)
            hq_fit_btn: "Secondary Scan",
            hq_fit_sub: "Fullscreen capture",
            hq_fit_badge: "STANDARD",
            hq_fit_tooltip: "Takes a screenshot of the document. Use this option if server extraction is unavailable.",
            hq_btn: "Premium Extraction",
            hq_badge: "RECOMMENDED",
            hq_tooltip: "Downloads each original page to build an accurate PDF.",
            adv_opts: "Alternative option",
            vec_btn: "External Download",
            vec_badge: "Best Quality",
            vec_tooltip: "Takes you to a third party service to download the PDF instantly. Very fast, but not always working.",
            large_doc_warning: "⚠️ Large document ({pages} pages): Extraction will take a reasonable time. You may want to try 'External Download' first.",
            hq_long_warning: "Extraction initiated. Please do not close this tab.",
            states: {
                loading: "Preparing extraction...",
                saving: "Saving final PDF...",
                success: "PDF saved successfully!",
                error: "Something went wrong: "
            },
            errors: {
                pdf_lib: "Reload the page and try again.",
                no_pages: "No accessible pages were found.",
                capture: "Failed to process the tab capture."
            },
            feedback_pause: "⚠️ Keep this tab open",
            feedback_desc: "You can use your PC or change windows, just don't close this tab until the process finishes.",
            feedback_err_title: "⚠️ Extraction Interrupted",
            feedback_err_desc: "Please try again making sure not to close the tab.",
            feedback_err_help: "If the problem persists:<br/><a href='https://github.com/HugoAleOlguin/Scribd-Downloader-Premium/issues' target='_blank' style='color:#60a5fa; text-decoration:underline;'>Report on GitHub</a> or <a href='https://www.reddit.com/user/Hugo_Ale_Olguin_/' target='_blank' style='color:#60a5fa; text-decoration:underline;'>Message me on Reddit</a>"
        },
        toast: {
            init: { title: "Starting", desc: "Connecting to server..." },
            verify: { title: "Security Check", desc: "Completing Cloudflare protection automatically..." },
            // Cloudflare could not resolve automatically — asking user for manual help
            verify_manual: {
                title: "Action Required",
                desc: "Cloudflare needs your help. Complete the captcha on the page — the download will continue automatically.",
                help: "<b>What to do?</b><br/>Click the Cloudflare verification checkbox visible on the page. Once completed, the extension will continue automatically.<br/><br/>If no checkbox appears, reload the page and try again."
            },
            verify_done: { title: "Verification Complete", desc: "Accessing document..." },
            wait: { title: "Generating Download Link", desc: "Waiting for external server response..." },
            // Server took too long to generate the link — not a critical error
            wait_timeout: {
                title: "Server Is Taking Too Long",
                desc: "The external server didn't generate the link in time. You can close this tab and try again, or use 'Smart Scan (HQ)'.",
                help: "<b>What happened?</b><br/>The external download server is busy or the document is temporarily unavailable.<br/><br/>👉 <b>Options:</b><br/>• Close this tab and click 'Original PDF' again in a few minutes.<br/>• Use <b>'Smart Scan (HQ)'</b> as a reliable alternative."
            },
            redirect: { title: "Redirecting", desc: "Entering final download phase..." },
            analyzing: { title: "Analyzing Document", desc: "Locating PDF file..." },
            validating: { title: "Verifying Integrity", desc: "Checking file size and format..." },
            success: { title: "Document Ready!", desc: "Download has started. Enjoy!" },
            error_detected: {
                title: "Document Unavailable",
                desc: "The server indicates this document cannot be downloaded.",
                help: "<b>What happened?</b><br/>The external server does not have this document available as an original PDF.<br/><br/>👉 <b>Solution:</b> Use the <b>'Smart Scan (HQ)'</b> option to capture it page by page. Works on almost all documents."
            },
            error_damaged: {
                title: "File Unavailable",
                desc: "The original PDF is empty or corrupted.",
                help: "<b>Download Failed:</b><br/>The original PDF file is not available or is corrupted on the external server.<br/><br/>👉 <b>Solution:</b> Close this tab and use the <b>'Smart Scan (HQ)'</b> option in the extension panel. This alternative method works on almost all documents."
            },
            error_timeout: { title: "Request Timed Out", desc: "The external server took too long. Close this tab and try again in a few minutes." }
        }
    },
    it: {
        popup: {
            title: "Scribd Premium",
            subtitle: "Downloader di documenti",
            status: "Pronta all'uso",
            how_to: "COME FUNZIONA?",
            step1: "Apri qualsiasi documento <strong>Scribd</strong> che vuoi salvare (libro, appunti, presentazione, ecc.).",
            step2: "Comparirà un <strong>pannello flottante</strong> sullo schermo. Se non lo vedi, ricarica la pagina.",
            step3: "Clicca <strong>'Estrai dal server'</strong> come metodo principale, oppure <strong>'Download esterno'</strong> come alternativa.",
            footer: "v2.9.0 — Open Source"
        },
        overlay: {
            title: "⚡ Scribd Premium",
            id: "ID:",
            file: "File:",
            pages: "Pagine:",
            analyzing: "Conteggio pagine...",
            activate: "Vai alla modalità download",
            hq_native_btn: "Estrai dal server",
            hq_native_sub: "Qualità originale",
            hq_native_badge: "OTTIMALE",
            hq_native_tooltip: "Scarica le immagini originali del documento direttamente dal server per mantenere la massima qualità.",
            hq_fit_btn: "Scansione secondaria",
            hq_fit_sub: "Cattura a schermo intero",
            hq_fit_badge: "STANDARD",
            hq_fit_tooltip: "Cattura lo schermo del documento. Usa questa opzione se l'estrazione dal server non è disponibile.",
            hq_btn: "Estrazione Premium",
            hq_badge: "CONSIGLIATO",
            hq_tooltip: "Scarica ogni pagina originale per creare un PDF fedele.",
            adv_opts: "Opzione alternativa",
            vec_btn: "Download esterno",
            vec_badge: "Qualità migliore",
            vec_tooltip: "Ti porta su un servizio di terze parti per scaricare il PDF in un colpo solo. Molto veloce, ma non sempre funziona.",
            large_doc_warning: "⚠️ Documento lungo ({pages} pagine): l'estrazione richiederà parecchio tempo. Puoi provare prima 'Download esterno'.",
            hq_long_warning: "Estrazione avviata. Non chiudere questa scheda.",
            states: {
                loading: "Preparazione dell'estrazione...",
                saving: "Generazione del PDF finale...",
                success: "PDF salvato correttamente!",
                error: "Qualcosa è andato storto: "
            },
            errors: {
                pdf_lib: "Ricarica la pagina e riprova.",
                no_pages: "Nessuna pagina accessibile trovata.",
                capture: "Impossibile elaborare la cattura della scheda."
            },
            feedback_pause: "⚠️ Tieni aperta questa scheda",
            feedback_desc: "Puoi usare il PC o cambiare finestra, ma non chiudere questa scheda finché il processo non termina.",
            feedback_err_title: "⚠️ Estrazione interrotta",
            feedback_err_desc: "Riprova assicurandoti di non chiudere la scheda.",
            feedback_err_help: "Se il problema persiste:<br/><a href='https://github.com/HugoAleOlguin/Scribd-Downloader-Premium/issues' target='_blank' style='color:#60a5fa; text-decoration:underline;'>Segnalalo su GitHub</a> o <a href='https://www.reddit.com/user/Hugo_Ale_Olguin_/' target='_blank' style='color:#60a5fa; text-decoration:underline;'>Scrivimi su Reddit</a>"
        },
        toast: {
            init: { title: "Avvio", desc: "Connessione al server..." },
            verify: { title: "Controllo di sicurezza", desc: "Superamento automatico della protezione Cloudflare..." },
            verify_manual: {
                title: "Azione richiesta",
                desc: "Cloudflare ha bisogno del tuo aiuto. Completa il captcha nella pagina: il download riprenderà automaticamente.",
                help: "<b>Cosa fare?</b><br/>Clicca la casella di verifica Cloudflare visibile nella pagina. Una volta completata, l'estensione proseguirà da sola.<br/><br/>Se non compare nessuna casella, ricarica la pagina e riprova."
            },
            verify_done: { title: "Verifica completata", desc: "Accesso al documento..." },
            wait: { title: "Generazione del link di download", desc: "In attesa della risposta del server esterno..." },
            wait_timeout: {
                title: "Il server ci sta mettendo troppo",
                desc: "Il server esterno non ha generato il link in tempo. Puoi chiudere questa scheda e riprovare, oppure usare 'Smart Scan (HQ)'.",
                help: "<b>Cos'è successo?</b><br/>Il server di download esterno è occupato o il documento è temporaneamente non disponibile.<br/><br/>👉 <b>Opzioni:</b><br/>• Chiudi questa scheda e clicca di nuovo 'Original PDF' tra qualche minuto.<br/>• Usa <b>'Smart Scan (HQ)'</b> come alternativa affidabile."
            },
            redirect: { title: "Reindirizzamento", desc: "Avvio della fase finale di download..." },
            analyzing: { title: "Analisi del documento", desc: "Ricerca del file PDF..." },
            validating: { title: "Verifica integrità", desc: "Controllo di dimensione e formato del file..." },
            success: { title: "Documento pronto!", desc: "Il download è iniziato. Buona lettura!" },
            error_detected: {
                title: "Documento non disponibile",
                desc: "Il server indica che questo documento non può essere scaricato.",
                help: "<b>Cos'è successo?</b><br/>Il server esterno non ha questo documento disponibile come PDF originale.<br/><br/>👉 <b>Soluzione:</b> usa l'opzione <b>'Smart Scan (HQ)'</b> per catturarlo pagina per pagina. Funziona con quasi tutti i documenti."
            },
            error_damaged: {
                title: "File non disponibile",
                desc: "Il PDF originale è vuoto o danneggiato.",
                help: "<b>Download non riuscito:</b><br/>Il file PDF originale non è disponibile o è danneggiato sul server esterno.<br/><br/>👉 <b>Soluzione:</b> chiudi questa scheda e usa l'opzione <b>'Smart Scan (HQ)'</b> nel pannello dell'estensione. Questo metodo alternativo funziona con quasi tutti i documenti."
            },
            error_timeout: { title: "Tempo scaduto", desc: "Il server esterno ci ha messo troppo. Chiudi questa scheda e riprova tra qualche minuto." }
        }
    }
};


I18n.detect = function () {
    try {
        const l = ((typeof navigator !== "undefined" && navigator.language) || "en").slice(0, 2).toLowerCase();
        return I18n[l] ? l : "en";
    } catch (e) { return "en"; }
};
Object.defineProperty(I18n, "detect", { enumerable: false });

// Exportar para distintos contextos de ejecución
if (typeof module !== 'undefined' && module.exports) {
    module.exports = I18n;
} else if (typeof window !== 'undefined') {
    window.I18n = I18n; // Content Script / Popup
}
// El Service Worker maneja esto por separado con su copia embebida en background.js
