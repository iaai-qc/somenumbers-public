/* SomeNumbers public site — i18n
 *
 * Language-switching pattern:
 *  - window.SN_I18N holds one flat dictionary per non-English language,
 *    keyed by the exact English source strings used in index.html
 *    (English therefore needs no dictionary).
 *  - Active language resolution order: ?lang= query param →
 *    localStorage('sn-lang') → default 'en'.
 *  - applyLang() walks body text nodes (caching each original on __snOriginal),
 *    replaces a node's trimmed text when it is a dictionary key (preserving
 *    surrounding whitespace), restores English otherwise, swaps aria-label
 *    and image alt attributes, and loads feature images from the active
 *    language folder.
 *  - The switcher button updates its flag/code, marks aria-current on the
 *    menu, persists the choice, and keeps ?lang=xx in the URL.
 */
(function () {
  'use strict';

  window.SN_I18N = {
    es: {
      "Screenshots": "Capturas de pantalla",
      "A closer look at SomeNumbers on iOS and Android.": "Un vistazo más de cerca a SomeNumbers en iOS y Android.",
      "Watch the Cup Winners video": "Ver el video de Cup Winners",
      "Temporary demo until the SomeNumbers video is ready.": "Demostración temporal hasta que esté listo el video de SomeNumbers.",
      "Features": "Funciones",
      "Contact": "Contacto",
      "Choose language": "Elegir idioma",
      "Language": "Idioma",
      "Navigation": "Navegación",
      "Legal": "Legal",
      "Terms": "Términos",
      "Free & Pro versions": "Versiones gratuita y Pro",
      "This app helps you generate random numbers for various purposes. Spin the wheel and see your luck unfold.": "Esta aplicación te permite generar números aleatorios para diversos fines. Gira la rueda y deja que la suerte te acompañe.",
      "Get it on Google Play": "Disponible en Google Play",
      "Download on the App Store": "Descárgalo en el App Store",
      "Explore features": "Explorar funciones",
      "Download": "Descargar",
      "App Features": "Funciones de la aplicación",
      "Everything you need to generate and manage random numbers.": "Todo lo que necesitas para generar y gestionar números aleatorios.",
      "Number Generator": "Generador de números",
      "Generate random numbers instantly with a spin of the wheel.": "Genera números aleatorios al instante girando la rueda.",
      "Fixed Numbers": "Números fijos",
      "Choose numbers to always include in generated lists.": "Elige números para incluirlos siempre en las listas generadas.",
      "Colors & Music": "Colores y música",
      "Set alternating colors and background music to customize your experience.": "Configura colores alternados y música de fondo para personalizar tu experiencia.",
      "Share Lists": "Compartir listas",
      "Share your generated number lists with friends in one tap.": "Comparte tus listas de números generadas con tus amigos en un solo toque.",
      "Statistics": "Estadísticas",
      "Visualize various statistics about your generated numbers.": "Visualiza diversas estadísticas sobre los números generados.",
      "Advanced Statistics": "Estadísticas avanzadas",
      "See number frequencies and broader statistics across your saved records.": "Consulta la frecuencia de los números y estadísticas más amplias de tus registros guardados.",
      "Interactive Statistics": "Estadísticas interactivas",
      "Tap a chart bar to inspect a number’s occurrence and marking details.": "Toca una barra del gráfico para consultar las apariciones y marcas de un número.",
      "Record History": "Historial de registros",
      "Save lists in a local database and filter records by various criteria.": "Guarda listas en una base de datos local y filtra registros según diferentes criterios.",
      "Manual Record Entry": "Entrada manual de registros",
      "Enter results from other sources and keep them alongside your generated lists.": "Añade resultados de otras fuentes y consérvalos junto a tus listas generadas.",
      "Mark Lucky Numbers": "Marca números de la suerte",
      "Select numbers in your saved records and review their historical performance.": "Selecciona números de tus registros guardados y consulta su rendimiento histórico.",
      "Filter Records": "Filtrar registros",
      "Filter saved lists by system, source, and date range.": "Filtra las listas guardadas por sistema, origen y rango de fechas.",
      "In-App Support": "Ayuda en la aplicación",
      "Get help, share the app, and find support options in one place.": "Obtén ayuda, comparte la aplicación y encuentra opciones de asistencia en un solo lugar.",
      "Free vs Pro": "Gratis vs Pro",
      "Upgrade to Pro for more features!": "¡Pásate a Pro para obtener más funciones!",
      "Free": "Gratis",
      "Generate random numbers": "Generar números aleatorios",
      "Select fixed numbers": "Seleccionar números fijos",
      "Alternating colors & background music": "Colores alternados y música de fondo",
      "Share generated lists": "Compartir listas generadas",
      "The Pro version allows you:": "La versión Pro te permite:",
      "Pro adds fixed numbers, longer lists, saved records, and statistics.": "Pro añade números fijos, listas más largas, registros guardados y estadísticas.",
      "Pro is an in-app purchase. Install SomeNumbers and open the Pro screen to see available purchase options.": "Pro está disponible como compra dentro de la aplicación. Instala SomeNumbers y abre la pantalla Pro para ver las opciones de compra disponibles.",
      "Get the app to unlock Pro": "Descarga la aplicación para desbloquear Pro",
      "SomeNumbers Pro purchase screen": "Pantalla de compra Pro de SomeNumbers",
      "extend the list of numbers generated, for up to 9 in a list": "ampliar la lista de números generados, hasta 9 en una lista",
      "increase the limit of maximum numbers up to 90": "aumentar el número máximo de números hasta 90",
      "save generated list of numbers in a local database": "guardar la lista de números generados en una base de datos local",
      "use your preferred numbers always in a generated list": "usar tus números favoritos siempre en la lista generada",
      "mark your lucky numbers once saved in the database": "marcar tus números de la suerte una vez guardados en la base de datos",
      "visualize various statistics": "ver diversas estadísticas",
      "visualize your records filtered on various criteria": "visualizar tus registros filtrados según diferentes criterios",
      "add records manually from other sources": "añadir registros manualmente desde otras fuentes",
      "Get Pro": "Obtener Pro",
      "Frequently Asked Questions": "Preguntas frecuentes",
      "Is SomeNumbers free?": "¿SomeNumbers es gratis?",
      "Yes. The free version includes number generation, colors and music, and sharing. Fixed numbers, statistics, and record history are Pro features, available as an in-app purchase.": "Sí. La versión gratuita incluye la generación de números, colores y música, y compartir. Los números fijos, las estadísticas y el historial de registros son funciones Pro, disponibles mediante una compra en la aplicación.",
      "What does the Pro version add?": "¿Qué añade la versión Pro?",
      "Pro adds fixed numbers, lists up to 9 numbers, a maximum number limit of 90, saved records, preferred and lucky numbers, statistics, and manual record entry.": "Pro añade números fijos, listas de hasta 9 números, un límite máximo de 90 números, registros guardados, números favoritos y de la suerte, estadísticas y la introducción manual de registros.",
      "Where is my data stored?": "¿Dónde se guardan mis datos?",
      "All records are saved in a local database on your device. The app does not require an account and does not upload your numbers to our servers.": "Todos los registros se guardan en una base de datos local en tu dispositivo. La aplicación no requiere una cuenta y no sube tus números a nuestros servidores.",
      "How can I get help?": "¿Cómo puedo obtener ayuda?",
      "Use the in-app help screen for email support, feature requests, and bug reports, or write to us directly at iositan@hotmail.com.": "Usa la pantalla de ayuda de la aplicación para el soporte por correo electrónico, solicitudes de funciones e informes de errores, o escríbenos directamente a iositan@hotmail.com.",
      "Which devices are supported?": "¿Qué dispositivos son compatibles?",
      "SomeNumbers runs on Android 10 and later, and iOS 18 and later.": "SomeNumbers funciona en Android 10 y posteriores, y en iOS 18 y posteriores.",
      "Download SomeNumbers": "Descarga SomeNumbers",
      "Available for Android and iOS.": "Disponible para Android y iOS.",
      "Contact Support": "Contactar con soporte",
      "Get direct help from our team": "Obtén ayuda directa de nuestro equipo",
      "Email Support": "Soporte por correo electrónico",
      "Write to us and we will reply as soon as possible.": "Escríbenos y responderemos lo antes posible.",
      "Send email": "Enviar correo electrónico",
      "Follow us on social media": "Síguenos en las redes sociales",
      "News, tips, and updates about SomeNumbers.": "Noticias, consejos y novedades sobre SomeNumbers.",
      "Privacy": "Privacidad",
      "SomeNumbers does not require an account. The numbers and records you create are stored in a local database on your device and are not uploaded to our servers.": "SomeNumbers no requiere una cuenta. Los números y registros que creas se guardan en una base de datos local en tu dispositivo y no se suben a nuestros servidores.",
      "The free version is supported by advertisements provided by Google AdMob. AdMob may use cookies and device identifiers to serve and measure advertisements.": "La versión gratuita se financia mediante anuncios proporcionados por Google AdMob. AdMob puede usar cookies e identificadores del dispositivo para servir y medir anuncios.",
      "Google privacy policy": "política de privacidad de Google",
      "If you have questions about this privacy notice, contact us at iositan@hotmail.com.": "Si tienes preguntas sobre esta nota de privacidad, contáctanos en iositan@hotmail.com.",
      "Terms of Use": "Cláusula de exención de responsabilidad",
      "Legal Notice": "Aviso al usuario",
      "The application Some Numbers was developed and is administered by IAAI Inc.": "La aplicación Some Numbers fue desarrollada y es administrada por IAAI Inc.",
      "In order to use this application, you (the \"User\") must agree to the following terms and conditions at all times. Failure or refusal to accept these terms will prevent you from using the application.": "Para utilizar esta aplicación, usted (el \"Usuario\") debe aceptar en todo momento los presentes términos y condiciones de uso. Negarse o no aceptar estos términos le impedirá usar la aplicación.",
      "By using the application, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions.": "Al utilizar la aplicación, usted reconoce haber leído, comprendido y aceptado estar sujeto a estos términos y condiciones.",
      "Your continued use of the application indicates your ongoing acceptance of these terms and limitations.": "El uso continuo de la aplicación implica su aceptación permanente de estos términos y limitaciones.",
      "If you do not agree with any of these terms, please discontinue use of the application immediately.": "Si no está de acuerdo con alguno de estos términos, deje de usar la aplicación de inmediato.",
      "Limitation of Liability": "Limitación de responsabilidad",
      "The developers disclaim all liability for any direct, indirect, incidental, or consequential damages arising from the use or inability to use this application, including but not limited to data loss, system failure, or other damages.": "Los desarrolladores declinan toda responsabilidad por cualquier daño directo, indirecto, incidental o consecuente derivado del uso o la imposibilidad de usar esta aplicación, incluyendo, entre otros, la pérdida de datos, fallos del sistema u otros daños.",
      "Acknowledgment": "Agradecimientos",
      "This application's development has benefited from the expertise of various large language models (LLMs) and service providers.": "El desarrollo de esta aplicación se ha beneficiado de la experiencia de varios grandes modelos de lenguaje (LLM) y proveedores de servicios.",
      "Generate random numbers for various purposes.": "Genera números aleatorios para diversos fines."
    },

    fr: {
      "Screenshots": "Captures d’écran",
      "A closer look at SomeNumbers on iOS and Android.": "Un aperçu de SomeNumbers sur iOS et Android.",
      "Watch the Cup Winners video": "Regarder la vidéo Cup Winners",
      "Temporary demo until the SomeNumbers video is ready.": "Démo temporaire en attendant que la vidéo SomeNumbers soit prête.",
      "Features": "Fonctionnalités",
      "Contact": "Contact",
      "Choose language": "Choisir la langue",
      "Language": "Langue",
      "Navigation": "Navigation",
      "Legal": "Informations légales",
      "Terms": "Conditions",
      "Free & Pro versions": "Versions gratuite et Pro",
      "This app helps you generate random numbers for various purposes. Spin the wheel and see your luck unfold.": "Cette application vous permet de générer des nombres aléatoires à des fins diverses. Faites tourner la roue et laissez la chance vous porter.",
      "Get it on Google Play": "Disponible sur Google Play",
      "Download on the App Store": "Téléchargez sur l'App Store",
      "Explore features": "Découvrir les fonctionnalités",
      "Download": "Télécharger",
      "App Features": "Fonctionnalités de l'application",
      "Everything you need to generate and manage random numbers.": "Tout ce dont vous avez besoin pour générer et gérer des nombres aléatoires.",
      "Number Generator": "Générateur de nombres",
      "Generate random numbers instantly with a spin of the wheel.": "Générez des nombres aléatoires instantanément en faisant tourner la roue.",
      "Fixed Numbers": "Nombres fixes",
      "Choose numbers to always include in generated lists.": "Choisissez des nombres à inclure systématiquement dans les listes générées.",
      "Colors & Music": "Couleurs et musique",
      "Set alternating colors and background music to customize your experience.": "Définissez des couleurs alternées et une musique d'ambiance pour personnaliser votre expérience.",
      "Share Lists": "Partager des listes",
      "Share your generated number lists with friends in one tap.": "Partagez vos listes de nombres générées avec vos amis en un seul geste.",
      "Statistics": "Statistiques",
      "Visualize various statistics about your generated numbers.": "Visualisez diverses statistiques sur vos nombres générés.",
      "Advanced Statistics": "Statistiques avancées",
      "See number frequencies and broader statistics across your saved records.": "Consultez la fréquence des nombres et des statistiques plus détaillées sur vos enregistrements.",
      "Interactive Statistics": "Statistiques interactives",
      "Tap a chart bar to inspect a number’s occurrence and marking details.": "Touchez une barre du graphique pour consulter les apparitions et les marques d’un nombre.",
      "Record History": "Historique des enregistrements",
      "Save lists in a local database and filter records by various criteria.": "Enregistrez des listes dans une base de données locale et filtrez vos enregistrements selon différents critères.",
      "Manual Record Entry": "Ajout manuel de tirages",
      "Enter results from other sources and keep them alongside your generated lists.": "Ajoutez des résultats provenant d’autres sources et conservez-les avec vos listes générées.",
      "Mark Lucky Numbers": "Marquer les numéros porte-bonheur",
      "Select numbers in your saved records and review their historical performance.": "Sélectionnez des numéros dans vos enregistrements et consultez leur historique.",
      "Filter Records": "Filtrer les enregistrements",
      "Filter saved lists by system, source, and date range.": "Filtrez les listes enregistrées par système, source et plage de dates.",
      "In-App Support": "Assistance intégrée",
      "Get help, share the app, and find support options in one place.": "Obtenez de l’aide, partagez l’application et retrouvez les options d’assistance au même endroit.",
      "Free vs Pro": "Gratuit vs Pro",
      "Upgrade to Pro for more features!": "Passez à Pro pour plus de fonctionnalités !",
      "Free": "Gratuit",
      "Generate random numbers": "Générer des nombres aléatoires",
      "Select fixed numbers": "Sélectionner des nombres fixes",
      "Alternating colors & background music": "Couleurs alternées et musique d'ambiance",
      "Share generated lists": "Partager des listes générées",
      "The Pro version allows you:": "La version Pro vous permet :",
      "Pro adds fixed numbers, longer lists, saved records, and statistics.": "Pro ajoute les nombres fixes, des listes plus longues, l'historique enregistré et des statistiques.",
      "Pro is an in-app purchase. Install SomeNumbers and open the Pro screen to see available purchase options.": "Pro est un achat intégré. Installez SomeNumbers et ouvrez l’écran Pro pour consulter les options d’achat disponibles.",
      "Get the app to unlock Pro": "Télécharger l’application pour débloquer Pro",
      "SomeNumbers Pro purchase screen": "Écran d’achat Pro de SomeNumbers",
      "extend the list of numbers generated, for up to 9 in a list": "étendre la liste des nombres générés, jusqu'à 9 dans une liste",
      "increase the limit of maximum numbers up to 90": "augmenter le nombre maximal de nombres jusqu'à 90",
      "save generated list of numbers in a local database": "enregistrer la liste des nombres générés dans une base de données locale",
      "use your preferred numbers always in a generated list": "utiliser vos nombres préférés toujours dans la liste générée",
      "mark your lucky numbers once saved in the database": "marquer vos nombres porte-bonheur une fois enregistrés dans la base de données",
      "visualize various statistics": "visualiser diverses statistiques",
      "visualize your records filtered on various criteria": "visualiser vos enregistrements filtrés selon différents critères",
      "add records manually from other sources": "ajouter manuellement des enregistrements depuis d'autres sources",
      "Get Pro": "Obtenir Pro",
      "Frequently Asked Questions": "Questions fréquentes",
      "Is SomeNumbers free?": "SomeNumbers est-il gratuit ?",
      "Yes. The free version includes number generation, colors and music, and sharing. Fixed numbers, statistics, and record history are Pro features, available as an in-app purchase.": "Oui. La version gratuite comprend la génération de nombres, les couleurs, la musique et le partage. Les nombres fixes, les statistiques et l’historique des enregistrements sont des fonctionnalités Pro, disponibles via un achat intégré.",
      "What does the Pro version add?": "Qu'ajoute la version Pro ?",
      "Pro adds fixed numbers, lists up to 9 numbers, a maximum number limit of 90, saved records, preferred and lucky numbers, statistics, and manual record entry.": "Pro ajoute les nombres fixes, les listes jusqu’à 9 nombres, une limite maximale de 90, les enregistrements sauvegardés, les nombres préférés et porte-bonheur, les statistiques et l’ajout manuel d’enregistrements.",
      "Where is my data stored?": "Où sont stockées mes données ?",
      "All records are saved in a local database on your device. The app does not require an account and does not upload your numbers to our servers.": "Tous les enregistrements sont sauvegardés dans une base de données locale sur votre appareil. L'application ne nécessite pas de compte et n'envoie pas vos nombres sur nos serveurs.",
      "How can I get help?": "Comment obtenir de l'aide ?",
      "Use the in-app help screen for email support, feature requests, and bug reports, or write to us directly at iositan@hotmail.com.": "Utilisez l'écran d'aide de l'application pour l'assistance par e-mail, les demandes de fonctionnalités et les rapports de bugs, ou écrivez-nous directement à iositan@hotmail.com.",
      "Which devices are supported?": "Quels appareils sont pris en charge ?",
      "SomeNumbers runs on Android 10 and later, and iOS 18 and later.": "SomeNumbers fonctionne sur Android 10 et versions ultérieures, ainsi que sur iOS 18 et versions ultérieures.",
      "Download SomeNumbers": "Téléchargez SomeNumbers",
      "Available for Android and iOS.": "Disponible sur Android et iOS.",
      "Contact Support": "Contacter le support",
      "Get direct help from our team": "Obtenez une aide directe de notre équipe",
      "Email Support": "Assistance par e-mail",
      "Write to us and we will reply as soon as possible.": "Écrivez-nous et nous répondrons dès que possible.",
      "Send email": "Envoyer un e-mail",
      "Follow us on social media": "Suivez-nous sur les réseaux sociaux",
      "News, tips, and updates about SomeNumbers.": "Actualités, astuces et nouveautés sur SomeNumbers.",
      "Privacy": "Confidentialité",
      "SomeNumbers does not require an account. The numbers and records you create are stored in a local database on your device and are not uploaded to our servers.": "SomeNumbers ne nécessite pas de compte. Les nombres et enregistrements que vous créez sont stockés dans une base de données locale sur votre appareil et ne sont pas envoyés sur nos serveurs.",
      "The free version is supported by advertisements provided by Google AdMob. AdMob may use cookies and device identifiers to serve and measure advertisements.": "La version gratuite est financée par des publicités fournies par Google AdMob. AdMob peut utiliser des cookies et des identifiants d'appareil pour diffuser et mesurer les publicités.",
      "Google privacy policy": "politique de confidentialité de Google",
      "If you have questions about this privacy notice, contact us at iositan@hotmail.com.": "Si vous avez des questions concernant cet avis de confidentialité, contactez-nous à iositan@hotmail.com.",
      "Terms of Use": "Clause de non-responsabilité",
      "Legal Notice": "Note à l'utilisateur",
      "The application Some Numbers was developed and is administered by IAAI Inc.": "L'application Some Numbers a été développée et est administrée par IAAI Inc.",
      "In order to use this application, you (the \"User\") must agree to the following terms and conditions at all times. Failure or refusal to accept these terms will prevent you from using the application.": "Pour pouvoir utiliser cette application, vous (l'« Utilisateur ») devez accepter en tout temps les présentes conditions générales d'utilisation. Tout refus ou omission d'accepter ces conditions vous empêchera d'utiliser l'application.",
      "By using the application, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions.": "En utilisant l'application, vous reconnaissez avoir lu, compris et accepté d'être lié par ces conditions générales.",
      "Your continued use of the application indicates your ongoing acceptance of these terms and limitations.": "Votre utilisation continue de l'application constitue une acceptation permanente de ces conditions et limitations.",
      "If you do not agree with any of these terms, please discontinue use of the application immediately.": "Si vous n'êtes pas d'accord avec l'une de ces conditions, veuillez cesser immédiatement d'utiliser l'application.",
      "Limitation of Liability": "Limitation de responsabilité",
      "The developers disclaim all liability for any direct, indirect, incidental, or consequential damages arising from the use or inability to use this application, including but not limited to data loss, system failure, or other damages.": "Les développeurs déclinent toute responsabilité pour tout dommage direct, indirect, accessoire ou consécutif résultant de l'utilisation ou de l'impossibilité d'utiliser cette application, y compris, sans s'y limiter, toute perte de données, panne du système ou autres dommages.",
      "Acknowledgment": "Remerciements",
      "This application's development has benefited from the expertise of various large language models (LLMs) and service providers.": "Le développement de cette application a bénéficié de l'expertise de divers grands modèles de langage (LLM) et de fournisseurs de services.",
      "Generate random numbers for various purposes.": "Générez des nombres aléatoires à des fins diverses."
    },

    ro: {
      "Screenshots": "Capturi de ecran",
      "A closer look at SomeNumbers on iOS and Android.": "O privire mai atentă asupra SomeNumbers pe iOS și Android.",
      "Watch the Cup Winners video": "Urmăriți videoclipul Cup Winners",
      "Temporary demo until the SomeNumbers video is ready.": "Demonstrație temporară până când va fi gata videoclipul SomeNumbers.",
      "Features": "Funcții",
      "Contact": "Contact",
      "Choose language": "Alegeți limba",
      "Language": "Limba",
      "Navigation": "Navigare",
      "Legal": "Legal",
      "Terms": "Termeni",
      "Free & Pro versions": "Versiuni gratuită și Pro",
      "This app helps you generate random numbers for various purposes. Spin the wheel and see your luck unfold.": "Această aplicație vă permite să generați numere aleatorii pentru diverse scopuri. Învârtiți roata și lăsați-vă condus de noroc.",
      "Get it on Google Play": "Disponibil pe Google Play",
      "Download on the App Store": "Descărcați pe App Store",
      "Explore features": "Explorați funcțiile",
      "Download": "Descărca",
      "App Features": "Funcțiile aplicației",
      "Everything you need to generate and manage random numbers.": "Tot ce trebuie pentru a genera și gestiona numere aleatorii.",
      "Number Generator": "Generator de numere",
      "Generate random numbers instantly with a spin of the wheel.": "Generați numere aleatorii pe loc prin rotirea roții.",
      "Fixed Numbers": "Numere fixe",
      "Choose numbers to always include in generated lists.": "Alegeți numerele pe care doriți să le includeți întotdeauna în listele generate.",
      "Colors & Music": "Culori și muzică",
      "Set alternating colors and background music to customize your experience.": "Setați culori alternate și muzică de fundal pentru a vă personaliza experiența.",
      "Share Lists": "Partajați liste",
      "Share your generated number lists with friends in one tap.": "Împărțiți listele de numere generate cu prietenii cu o singură atingere.",
      "Statistics": "Statistici",
      "Visualize various statistics about your generated numbers.": "Vizualizați diverse statistici despre numerele generate.",
      "Advanced Statistics": "Statistici avansate",
      "See number frequencies and broader statistics across your saved records.": "Consultați frecvența numerelor și statistici mai ample pentru înregistrările salvate.",
      "Interactive Statistics": "Statistici interactive",
      "Tap a chart bar to inspect a number’s occurrence and marking details.": "Atingeți o bară a graficului pentru a vedea aparițiile și marcările unui număr.",
      "Record History": "Istoric al înregistrărilor",
      "Save lists in a local database and filter records by various criteria.": "Salvați listele într-o bază de date locală și filtrați înregistrările după diverse criterii.",
      "Manual Record Entry": "Adăugare manuală a extragerilor",
      "Enter results from other sources and keep them alongside your generated lists.": "Adăugați rezultate din alte surse și păstrați-le alături de listele generate.",
      "Mark Lucky Numbers": "Marchează numerele norocoase",
      "Select numbers in your saved records and review their historical performance.": "Selectează numere din înregistrările salvate și consultă evoluția lor în timp.",
      "Filter Records": "Filtrează înregistrările",
      "Filter saved lists by system, source, and date range.": "Filtrează listele salvate după sistem, sursă și interval de date.",
      "In-App Support": "Asistență în aplicație",
      "Get help, share the app, and find support options in one place.": "Primește ajutor, distribuie aplicația și găsește opțiunile de asistență într-un singur loc.",
      "Free vs Pro": "Gratuit vs Pro",
      "Upgrade to Pro for more features!": "Treceți la Pro pentru mai multe funcționalități!",
      "Free": "Gratuit",
      "Generate random numbers": "Generați numere aleatorii",
      "Select fixed numbers": "Selectați numere fixe",
      "Alternating colors & background music": "Culori alternate și muzică de fundal",
      "Share generated lists": "Împărțiți listele generate",
      "The Pro version allows you:": "Versiunea Pro vă permite:",
      "Pro adds fixed numbers, longer lists, saved records, and statistics.": "Pro oferă numere fixe, liste mai lungi, înregistrări salvate și statistici.",
      "Pro is an in-app purchase. Install SomeNumbers and open the Pro screen to see available purchase options.": "Pro este disponibilă ca achiziție în aplicație. Instalați SomeNumbers și deschideți ecranul Pro pentru a vedea opțiunile de achiziție disponibile.",
      "Get the app to unlock Pro": "Descărcați aplicația pentru a debloca Pro",
      "SomeNumbers Pro purchase screen": "Ecranul de achiziție Pro SomeNumbers",
      "extend the list of numbers generated, for up to 9 in a list": "să extindeți lista numerelor generate, până la 9 într-o listă",
      "increase the limit of maximum numbers up to 90": "să măriți numărul maxim de numere până la 90",
      "save generated list of numbers in a local database": "să salvați lista numerelor generate într-o bază de date locală",
      "use your preferred numbers always in a generated list": "să vă folosiți numerele preferate întotdeauna în lista generată",
      "mark your lucky numbers once saved in the database": "să vă marcați numerele norocoase odată salvate în baza de date",
      "visualize various statistics": "să vizualizați diverse statistici",
      "visualize your records filtered on various criteria": "să vă vizualizați înregistrările filtrate după diverse criterii",
      "add records manually from other sources": "să adăugați manual înregistrări din alte surse",
      "Get Pro": "Obțineți Pro",
      "Frequently Asked Questions": "Întrebări frecvente",
      "Is SomeNumbers free?": "SomeNumbers este gratuit?",
      "Yes. The free version includes number generation, colors and music, and sharing. Fixed numbers, statistics, and record history are Pro features, available as an in-app purchase.": "Da. Versiunea gratuită include generarea numerelor, culorile și muzica, precum și partajarea. Numerele fixe, statisticile și istoricul înregistrărilor sunt funcții Pro, disponibile printr-o achiziție în aplicație.",
      "What does the Pro version add?": "Ce adaugă versiunea Pro?",
      "Pro adds fixed numbers, lists up to 9 numbers, a maximum number limit of 90, saved records, preferred and lucky numbers, statistics, and manual record entry.": "Pro adaugă numere fixe, liste de până la 9 numere, o limită maximă de 90 de numere, înregistrări salvate, numere preferate și norocoase, statistici și introducerea manuală a înregistrărilor.",
      "Where is my data stored?": "Unde sunt stocate datele mele?",
      "All records are saved in a local database on your device. The app does not require an account and does not upload your numbers to our servers.": "Toate înregistrările sunt salvate într-o bază de date locală pe dispozitivul dumneavoastră. Aplicația nu necesită un cont și nu trimite numerele pe serverele noastre.",
      "How can I get help?": "Cum pot primi ajutor?",
      "Use the in-app help screen for email support, feature requests, and bug reports, or write to us directly at iositan@hotmail.com.": "Folosiți ecranul de ajutor din aplicație pentru asistență prin e-mail, cereri de funcționalități și rapoarte de erori, sau scrieți-ne direct la iositan@hotmail.com.",
      "Which devices are supported?": "Ce dispozitive sunt suportate?",
      "SomeNumbers runs on Android 10 and later, and iOS 18 and later.": "SomeNumbers rulează pe Android 10 și versiuni ulterioare, precum și pe iOS 18 și versiuni ulterioare.",
      "Download SomeNumbers": "Descărcați SomeNumbers",
      "Available for Android and iOS.": "Disponibil pentru Android și iOS.",
      "Contact Support": "Contactați suportul",
      "Get direct help from our team": "Primiți ajutor direct de la echipa noastră",
      "Email Support": "Asistență prin e-mail",
      "Write to us and we will reply as soon as possible.": "Scrieți-ne și vă vom răspunde cât mai curând posibil.",
      "Send email": "Trimiteți email",
      "Follow us on social media": "Urmăriți-ne pe rețelele sociale",
      "News, tips, and updates about SomeNumbers.": "Noutăți, sfaturi și actualizări despre SomeNumbers.",
      "Privacy": "Confidențialitate",
      "SomeNumbers does not require an account. The numbers and records you create are stored in a local database on your device and are not uploaded to our servers.": "SomeNumbers nu necesită un cont. Numerele și înregistrările pe care le creați sunt stocate într-o bază de date locală pe dispozitivul dumneavoastră și nu sunt trimise pe serverele noastre.",
      "The free version is supported by advertisements provided by Google AdMob. AdMob may use cookies and device identifiers to serve and measure advertisements.": "Versiunea gratuită este susținută de reclame furnizate de Google AdMob. AdMob poate utiliza cookie-uri și identificatori ai dispozitivului pentru a afișa și măsura reclamele.",
      "Google privacy policy": "politica de confidențialitate Google",
      "If you have questions about this privacy notice, contact us at iositan@hotmail.com.": "Dacă aveți întrebări privind această notificare de confidențialitate, contactați-ne la iositan@hotmail.com.",
      "Terms of Use": "Disclaimer",
      "Legal Notice": "Notă către Utilizator",
      "The application Some Numbers was developed and is administered by IAAI Inc.": "Aplicația Some Numbers a fost dezvoltată și este administrată de IAAI Inc.",
      "In order to use this application, you (the \"User\") must agree to the following terms and conditions at all times. Failure or refusal to accept these terms will prevent you from using the application.": "Pentru a putea utiliza această aplicație, dumneavoastră („Utilizatorul”) trebuie să acceptați în orice moment prezentele termeni și condiții de utilizare. Orice refuz sau omisiune de a accepta aceste condiții vă va împiedica să utilizați aplicația.",
      "By using the application, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions.": "Prin utilizarea aplicației, recunoașteți că ați citit, ați înțeles și ați acceptat să fiți obligat de acești termeni și condiții.",
      "Your continued use of the application indicates your ongoing acceptance of these terms and limitations.": "Utilizarea continuă a aplicației constituie o acceptare permanentă a acestor condiții și limitări.",
      "If you do not agree with any of these terms, please discontinue use of the application immediately.": "Dacă nu sunteți de acord cu oricare dintre aceste condiții, vă rugăm să încetați imediat utilizarea aplicației.",
      "Limitation of Liability": "Limitarea răspunderii",
      "The developers disclaim all liability for any direct, indirect, incidental, or consequential damages arising from the use or inability to use this application, including but not limited to data loss, system failure, or other damages.": "Dezvoltatorii declină orice răspundere pentru orice daune directe, indirecte, accidentale sau consecutive rezultate din utilizarea sau incapacitatea de a utiliza această aplicație, inclusiv, fără a se limita la, pierderea de date, defecțiuni de sistem sau alte daune.",
      "Acknowledgment": "Mulțumiri",
      "This application's development has benefited from the expertise of various large language models (LLMs) and service providers.": "Dezvoltarea acestei aplicații a beneficiat de expertiza diverselor modele lingvistice mari (LLM) și furnizori de servicii.",
      "Generate random numbers for various purposes.": "Generați numere aleatorii pentru diverse scopuri."
    }
  };

  window.SN_TITLES = {
    en: 'SomeNumbers — Random Number Generator',
    es: 'SomeNumbers — Generador de números aleatorios',
    fr: 'SomeNumbers — Générateur de nombres aléatoires',
    ro: 'SomeNumbers — Generator de numere aleatorii'
  };

  var LANGS = ['en', 'es', 'fr', 'ro'];
  var FLAGS = { en: '🇬🇧', fr: '🇫🇷', es: '🇪🇸', ro: '🇷🇴' };
  var CODES = { en: 'EN', fr: 'FR', es: 'ES', ro: 'RO' };
  var STORE_KEY = 'sn-lang';

  function readLang() {
    try {
      var p = new URLSearchParams(window.location.search).get('lang');
      if (p && LANGS.indexOf(p) !== -1) return p;
    } catch (e) { /* ignore */ }
    try {
      var s = window.localStorage.getItem(STORE_KEY);
      if (s && LANGS.indexOf(s) !== -1) return s;
    } catch (e) { /* ignore */ }
    return 'en';
  }

  function has(dict, key) {
    return Object.prototype.hasOwnProperty.call(dict, key);
  }

  function applyLang(lang) {
    var dict = window.SN_I18N[lang] || {};

    /* 1) Text nodes: cache originals, translate when the trimmed text is a key. */
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        var tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (node.__snOriginal === undefined) node.__snOriginal = node.nodeValue;
      var base = node.__snOriginal;
      var key = base.trim();
      if (key && has(dict, key)) {
        node.nodeValue = base.replace(key, dict[key]);
      } else {
        node.nodeValue = base; /* restore English (or leave untouched) */
      }
    });

    /* 2) aria-label attributes whose value is a known key. */
    var labelled = document.querySelectorAll('[aria-label]');
    for (var i = 0; i < labelled.length; i++) {
      var el = labelled[i];
      if (el.__snAriaOriginal === undefined) el.__snAriaOriginal = el.getAttribute('aria-label');
      var aria = el.__snAriaOriginal;
      if (has(dict, aria)) el.setAttribute('aria-label', dict[aria]);
      else el.setAttribute('aria-label', aria);
    }

    /* 3) Image alt attributes whose value is a known key. */
    var imageLabels = document.querySelectorAll('img[alt]');
    for (var imageIndex = 0; imageIndex < imageLabels.length; imageIndex++) {
      var image = imageLabels[imageIndex];
      if (image.__snAltOriginal === undefined) image.__snAltOriginal = image.getAttribute('alt');
      var alt = image.__snAltOriginal;
      if (has(dict, alt)) image.setAttribute('alt', dict[alt]);
      else image.setAttribute('alt', alt);
    }

    /* 4) Feature screenshots are stored in language-specific folders. */
    var localizedImages = document.querySelectorAll('img[data-feature-image]');
    for (var localizedImageIndex = 0; localizedImageIndex < localizedImages.length; localizedImageIndex++) {
      var featureImage = localizedImages[localizedImageIndex];
      featureImage.setAttribute('src', lang + '/' + featureImage.getAttribute('data-feature-image'));
    }

    /* 5) <html lang> and document title. */
    document.documentElement.lang = lang;
    if (window.SN_TITLES[lang]) document.title = window.SN_TITLES[lang];
    else if (window.SN_TITLES.en) document.title = window.SN_TITLES.en;

    /* 6) Switcher UI state: flag, code, aria-current. */
    var flag = document.getElementById('sn-lang-flag');
    var code = document.getElementById('sn-lang-code');
    if (flag) flag.textContent = FLAGS[lang] || FLAGS.en;
    if (code) code.textContent = CODES[lang] || CODES.en;
    var menu = document.getElementById('sn-lang-menu');
    if (menu) {
      var options = menu.querySelectorAll('button[data-lang]');
      for (var j = 0; j < options.length; j++) {
        if (options[j].getAttribute('data-lang') === lang) options[j].setAttribute('aria-current', 'true');
        else options[j].removeAttribute('aria-current');
      }
    }
  }

  function setLang(lang, persist) {
    applyLang(lang);
    if (persist) {
      try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      } catch (e) { /* ignore (e.g. file:// in some browsers) */ }
    }
  }

  function init() {
    var btn = document.getElementById('sn-lang-btn');
    var menu = document.getElementById('sn-lang-menu');
    if (!btn || !menu) return;

    function closeMenu() {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    }
    function openMenu() {
      menu.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
    }

    btn.addEventListener('click', function (event) {
      event.stopPropagation();
      if (menu.classList.contains('hidden')) openMenu();
      else closeMenu();
    });

    menu.addEventListener('click', function (event) {
      var target = event.target;
      var option = target && target.closest ? target.closest('button[data-lang]') : null;
      if (!option) return;
      var lang = option.getAttribute('data-lang');
      if (lang && LANGS.indexOf(lang) !== -1) setLang(lang, true);
      closeMenu();
    });

    document.addEventListener('click', function (event) {
      var target = event.target;
      if (menu.classList.contains('hidden')) return;
      if (target && target.closest && !target.closest('#sn-lang')) closeMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });

    setLang(readLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();