// Fixed interface copy only. Never send or translate user-entered content.
const rows = [
['Entrar','Sign in','Iniciar sesión','Se connecter','Anmelden'],
['Entrar / Criar conta','Sign in / Sign up','Entrar / Registrarse','Connexion / Inscription','Anmelden / Registrieren'],
['Criar conta','Create account','Crear cuenta','Créer un compte','Konto erstellen'],
['Sair','Sign out','Cerrar sesión','Se déconnecter','Abmelden'],
['Conta','Account','Cuenta','Compte','Konto'],
['Início','Home','Inicio','Accueil','Startseite'],
['Pedidos','Requests','Solicitudes','Demandes','Anfragen'],
['Mensagens','Messages','Mensajes','Messages','Nachrichten'],
['Área profissional','Professional area','Área profesional','Espace professionnel','Profi-Bereich'],
['Profissional','Professional','Profesional','Professionnel','Fachkraft'],
['Quero prestar serviços','Offer services','Ofrecer servicios','Proposer des services','Dienstleistungen anbieten'],
['Reativar profissional','Reactivate professional profile','Reactivar perfil profesional','Réactiver le profil professionnel','Profiprofil reaktivieren'],
['Tornar-me profissional','Become a professional','Hacerme profesional','Devenir professionnel','Profi werden'],
['Navegação principal','Main navigation','Navegación principal','Navigation principale','Hauptnavigation'],
['Chama O Pro, início','Chama O Pro, home','Chama O Pro, inicio','Chama O Pro, accueil','Chama O Pro, Startseite'],
['Serviços perto de ti','Services near you','Servicios cerca de ti','Services près de chez vous','Dienstleistungen in deiner Nähe'],
['Precisas.','Need it.','Lo necesitas.','Un besoin.','Du brauchst Hilfe.'],
['Encontras.','Find it.','Lo encuentras.','Une solution.','Du findest Hilfe.'],
['Está feito.','Done.','Hecho.','C’est fait.','Erledigt.'],
['Precisas. Encontras. Está feito.','Need it. Find it. Done.','Lo necesitas. Lo encuentras. Hecho.','Un besoin. Une solution. C’est fait.','Du brauchst Hilfe. Du findest Hilfe. Erledigt.'],
['Tens um cano roto? O teu carro não pegou hoje de manhã? Tens o PC bloqueado? Uma tomada que derreteu com a Bimby? Ou outra coisa que não saibas resolver?','A burst pipe? Car won’t start? Frozen computer? A damaged socket? Or something else you need help with?','¿Una tubería rota? ¿El coche no arranca? ¿El ordenador bloqueado? ¿Un enchufe dañado? ¿O cualquier otro problema que no sepas resolver?','Un tuyau cassé ? Une voiture qui ne démarre pas ? Un ordinateur bloqué ? Une prise endommagée ? Ou un autre problème à résoudre ?','Ein Rohrbruch? Das Auto springt nicht an? Der Computer hängt? Eine beschädigte Steckdose? Oder ein anderes Problem, bei dem du Hilfe brauchst?'],
['Profissionais: 2 meses grátis','Professionals: 2 months free','Profesionales: 2 meses gratis','Professionnels : 2 mois gratuits','Profis: 2 Monate kostenlos'],
['Cria o teu perfil, escolhe o que sabes fazer e começa a ganhar visibilidade.','Create your profile, choose your skills and start getting noticed.','Crea tu perfil, elige tus habilidades y empieza a ganar visibilidad.','Créez votre profil, choisissez vos compétences et gagnez en visibilité.','Erstelle dein Profil, wähle deine Fähigkeiten und werde sichtbar.'],
['O que precisas de resolver?','What do you need help with?','¿Qué necesitas resolver?','Quel problème souhaitez-vous résoudre ?','Wobei brauchst du Hilfe?'],
['Localidade ou código postal','Town or postcode','Localidad o código postal','Localité ou code postal','Ort oder Postleitzahl'],
['Procurar','Search','Buscar','Rechercher','Suchen'],
['Explora por categoria','Browse by category','Explora por categoría','Explorer par catégorie','Nach Kategorie suchen'],
['Escolhe uma área para veres os serviços disponíveis.','Choose a category to see available services.','Elige una categoría para ver los servicios disponibles.','Choisissez une catégorie pour voir les services disponibles.','Wähle eine Kategorie, um verfügbare Dienste zu sehen.'],
['A carregar categorias…','Loading categories…','Cargando categorías…','Chargement des catégories…','Kategorien werden geladen…'],
['Serviços','Services','Servicios','Services','Dienstleistungen'],
['SERVIÇO','SERVICE','SERVICIO','SERVICE','DIENSTLEISTUNG'],
['A procurar…','Searching…','Buscando…','Recherche…','Suche läuft…'],
['Ainda não encontrámos ninguém nesta zona.','We haven’t found anyone in this area yet.','Aún no hemos encontrado a nadie en esta zona.','Nous n’avons encore trouvé personne dans cette zone.','Wir haben noch niemanden in dieser Gegend gefunden.'],
['Podes guardar o pedido e voltar mais tarde.','Save your request and come back later.','Puedes guardar la solicitud y volver más tarde.','Enregistrez votre demande et revenez plus tard.','Speichere deine Anfrage und komm später zurück.'],
['Guardar pedido','Save request','Guardar solicitud','Enregistrer la demande','Anfrage speichern'],
['Sobre','About','Acerca de','À propos','Über uns'],
['Privacidade','Privacy','Privacidad','Confidentialité','Datenschutz'],
['Termos','Terms','Términos','Conditions','Bedingungen'],
['FAQs','FAQs','Preguntas frecuentes','FAQ','FAQ'],
['Nome','Name','Nombre','Nom','Name'],
['Quero usar o Chama O Pro para','I want to use Chama O Pro to','Quiero usar Chama O Pro para','Je souhaite utiliser Chama O Pro pour','Ich möchte Chama O Pro nutzen, um'],
['Encontrar profissionais','Find professionals','Encontrar profesionales','Trouver des professionnels','Fachkräfte zu finden'],
['Prestar serviços','Offer services','Prestar servicios','Proposer des services','Dienstleistungen anzubieten'],
['Email','Email','Correo electrónico','E-mail','E-Mail'],
['Palavra-passe','Password','Contraseña','Mot de passe','Passwort'],
['A conta de utilizador é gratuita. Se criares o teu primeiro perfil profissional, começam os 60 dias gratuitos.','A user account is free. Creating your first professional profile starts your 60 free days.','La cuenta de usuario es gratuita. Al crear tu primer perfil profesional empiezan los 60 días gratuitos.','Le compte utilisateur est gratuit. La création du premier profil professionnel déclenche les 60 jours gratuits.','Ein Benutzerkonto ist kostenlos. Mit deinem ersten Profiprofil beginnen die 60 kostenlosen Tage.'],
['Tenho 18 anos ou mais e aceito os Termos e a Política de Privacidade.','I am 18 or older and accept the Terms and Privacy Policy.','Tengo 18 años o más y acepto los Términos y la Política de Privacidad.','J’ai 18 ans ou plus et j’accepte les Conditions et la Politique de confidentialité.','Ich bin mindestens 18 Jahre alt und akzeptiere die Bedingungen und die Datenschutzerklärung.'],
['Descrição','Description','Descripción','Description','Beschreibung'],
['Localidade','Town','Localidad','Localité','Ort'],
['Reconhecemos freguesias, concelhos e códigos postais de Portugal.','We recognise Portuguese parishes, municipalities and postcodes.','Reconocemos parroquias, municipios y códigos postales de Portugal.','Nous reconnaissons les paroisses, communes et codes postaux portugais.','Wir erkennen portugiesische Gemeinden, Bezirke und Postleitzahlen.'],
['Guardar','Save','Guardar','Enregistrer','Speichern'],
['Perfil profissional','Professional profile','Perfil profesional','Profil professionnel','Profiprofil'],
['2 meses grátis','2 months free','2 meses gratis','2 mois gratuits','2 Monate kostenlos'],
['O período gratuito começa quando criares o primeiro perfil profissional.','The free period starts when you create your first professional profile.','El período gratuito comienza al crear tu primer perfil profesional.','La période gratuite commence à la création du premier profil professionnel.','Die kostenlose Phase beginnt mit deinem ersten Profiprofil.'],
['Nome público','Public name','Nombre público','Nom public','Öffentlicher Name'],
['Título','Title','Título','Titre','Titel'],
['Apresentação','Introduction','Presentación','Présentation','Vorstellung'],
['Localidade base','Base location','Localidad base','Localité de base','Standort'],
['A localização exata não é mostrada publicamente. Serve para ordenar profissionais por proximidade.','Your exact location is not public. It is used to sort professionals by distance.','La ubicación exacta no es pública. Sirve para ordenar profesionales por proximidad.','Votre emplacement exact n’est pas public. Il sert à classer les professionnels par proximité.','Dein genauer Standort wird nicht veröffentlicht. Er dient zur Sortierung nach Entfernung.'],
['Até onde te deslocas?','How far will you travel?','¿Hasta dónde te desplazas?','Jusqu’où vous déplacez-vous ?','Wie weit fährst du?'],
['Preço indicativo (€)','Indicative price (€)','Precio orientativo (€)','Prix indicatif (€)','Richtpreis (€)'],
['Serviços, podes escolher vários','Services (select multiple)','Servicios (puedes elegir varios)','Services (choix multiples)','Dienstleistungen (Mehrfachauswahl)'],
['Disponível agora','Available now','Disponible ahora','Disponible maintenant','Jetzt verfügbar'],
['Mostrar o meu perfil nas pesquisas','Show my profile in search results','Mostrar mi perfil en las búsquedas','Afficher mon profil dans les recherches','Mein Profil in Suchergebnissen anzeigen'],
['Guardar perfil','Save profile','Guardar perfil','Enregistrer le profil','Profil speichern'],
['PROFISSIONAL','PROFESSIONAL','PROFESIONAL','PROFESSIONNEL','FACHKRAFT'],
['Avaliações dos clientes','Customer reviews','Opiniones de clientes','Avis clients','Kundenbewertungen'],
['Pedir serviço','Request service','Solicitar servicio','Demander un service','Dienstleistung anfragen'],
['A minha conta','My account','Mi cuenta','Mon compte','Mein Konto'],
['Perfil','Profile','Perfil','Profil','Profil'],
['Meus pedidos','My requests','Mis solicitudes','Mes demandes','Meine Anfragen'],
['Cliente','Customer','Cliente','Client','Kunde'],
['Cliente + profissional','Customer + professional','Cliente + profesional','Client + professionnel','Kunde + Fachkraft'],
['Tipo de conta','Account type','Tipo de cuenta','Type de compte','Kontotyp'],
['Privado','Private','Privado','Privé','Privat'],
['Dados pessoais','Personal data','Datos personales','Données personnelles','Persönliche Daten'],
['Telefone','Phone','Teléfono','Téléphone','Telefon'],
['Usado apenas nos teus pedidos','Used only for your requests','Solo se usa en tus solicitudes','Utilisé uniquement pour vos demandes','Nur für deine Anfragen verwendet'],
['O telefone e a morada não aparecem no teu perfil público. São partilhados apenas com o profissional a quem fizeres um pedido.','Your phone and address are not public. They are shared only with the professional you send a request to.','Tu teléfono y dirección no son públicos. Solo se comparten con el profesional al que envías una solicitud.','Votre téléphone et votre adresse ne sont pas publics. Ils sont partagés uniquement avec le professionnel sollicité.','Telefon und Adresse sind nicht öffentlich. Sie werden nur mit der angefragten Fachkraft geteilt.'],
['Morada','Address','Dirección','Adresse','Adresse'],
['Rua, número, porta','Street, number, door','Calle, número, puerta','Rue, numéro, porte','Straße, Hausnummer, Tür'],
['Complemento','Address line 2','Complemento','Complément d’adresse','Adresszusatz'],
['Andar, lote, referência (opcional)','Floor, unit, reference (optional)','Piso, lote, referencia (opcional)','Étage, lot, référence (facultatif)','Etage, Einheit, Hinweis (optional)'],
['Código postal','Postcode','Código postal','Code postal','Postleitzahl'],
['Guardar alterações','Save changes','Guardar cambios','Enregistrer les modifications','Änderungen speichern'],
['Alertas no telemóvel','Mobile alerts','Alertas en el móvil','Alertes sur mobile','Handy-Benachrichtigungen'],
['Permissão ainda não concedida','Permission not yet granted','Permiso aún no concedido','Autorisation non accordée','Berechtigung noch nicht erteilt'],
['Ativar alertas','Enable alerts','Activar alertas','Activer les alertes','Benachrichtigungen aktivieren'],
['Receber alertas de mensagens e atualizações','Receive message and update alerts','Recibir alertas de mensajes y novedades','Recevoir les alertes de messages et mises à jour','Nachrichten- und Update-Benachrichtigungen erhalten'],
['Vibração','Vibration','Vibración','Vibration','Vibration'],
['Som','Sound','Sonido','Son','Ton'],
['Lembrete da agenda profissional','Professional calendar reminder','Recordatorio de agenda profesional','Rappel du calendrier professionnel','Profi-Kalendererinnerung'],
['Na versão web, os alertas do sistema funcionam enquanto a aplicação está ativa. Na futura APK, estas preferências ficam preparadas para notificações nativas.','Web alerts work while the app is active. These settings are prepared for native notifications in a future Android app.','Las alertas web funcionan mientras la aplicación está activa. Estas preferencias quedan preparadas para notificaciones nativas en una futura APK.','Les alertes web fonctionnent lorsque l’application est active. Ces préférences préparent les notifications natives d’une future APK.','Web-Benachrichtigungen funktionieren bei aktiver App. Die Einstellungen sind für native Benachrichtigungen einer künftigen Android-App vorbereitet.'],
['Guardar alertas','Save alerts','Guardar alertas','Enregistrer les alertes','Benachrichtigungen speichern'],
['Pedidos que fiz','Requests I made','Solicitudes que hice','Mes demandes envoyées','Meine gesendeten Anfragen'],
['A carregar…','Loading…','Cargando…','Chargement…','Wird geladen…'],
['PEDIDO','REQUEST','SOLICITUD','DEMANDE','ANFRAGE'],
['Conversa','Conversation','Conversación','Conversation','Unterhaltung'],
['Em conversa','In conversation','En conversación','En discussion','Im Gespräch'],
['A carregar conversa…','Loading conversation…','Cargando conversación…','Chargement de la conversation…','Unterhaltung wird geladen…'],
['Escreve uma mensagem…','Write a message…','Escribe un mensaje…','Écrivez un message…','Schreibe eine Nachricht…'],
['Enviar','Send','Enviar','Envoyer','Senden'],
['Valor da proposta (€)','Quote amount (€)','Importe de la propuesta (€)','Montant du devis (€)','Angebotsbetrag (€)'],
['Condições','Conditions','Condiciones','Conditions','Bedingungen'],
['Inclui material, prazo, etc.','Include materials, deadline, etc.','Incluye materiales, plazo, etc.','Incluez matériaux, délai, etc.','Materialien, Frist usw. angeben'],
['Enviar proposta','Send quote','Enviar propuesta','Envoyer un devis','Angebot senden'],
['Agendar serviço','Schedule service','Programar servicio','Planifier le service','Termin vereinbaren'],
['Alterar marcação','Reschedule appointment','Cambiar cita','Modifier le rendez-vous','Termin ändern'],
['Dia e hora','Date and time','Fecha y hora','Date et heure','Datum und Uhrzeit'],
['Duração prevista','Expected duration','Duración prevista','Durée prévue','Voraussichtliche Dauer'],
['Nota para a marcação','Appointment note','Nota para la cita','Note de rendez-vous','Terminhinweis'],
['Guardar marcação','Save appointment','Guardar cita','Enregistrer le rendez-vous','Termin speichern'],
['Cancelar marcação','Cancel appointment','Cancelar cita','Annuler le rendez-vous','Termin absagen'],
['Onde precisas do serviço?','Where do you need the service?','¿Dónde necesitas el servicio?','Où avez-vous besoin du service ?','Wo brauchst du die Dienstleistung?'],
['Escolhe uma categoria acima ou descreve manualmente o que precisas e indica a localização.','Choose a category above or describe what you need and enter the location.','Elige una categoría o describe lo que necesitas e indica la ubicación.','Choisissez une catégorie ou décrivez votre besoin et indiquez le lieu.','Wähle eine Kategorie oder beschreibe deinen Bedarf und gib den Ort an.'],
['Email ou palavra-passe incorretos.','Incorrect email or password.','Correo o contraseña incorrectos.','E-mail ou mot de passe incorrect.','E-Mail oder Passwort falsch.'],
['Indica o teu nome.','Enter your name.','Introduce tu nombre.','Indiquez votre nom.','Gib deinen Namen ein.'],
['Aceita os Termos e a Política de Privacidade.','Accept the Terms and Privacy Policy.','Acepta los Términos y la Política de Privacidad.','Acceptez les Conditions et la Politique de confidentialité.','Akzeptiere die Bedingungen und Datenschutzerklärung.'],
['Confirma primeiro o teu email através da mensagem que recebeste.','Confirm your email using the message you received first.','Confirma primero tu correo mediante el mensaje recibido.','Confirmez d’abord votre e-mail via le message reçu.','Bestätige zunächst deine E-Mail über die erhaltene Nachricht.'],
['Não foi possível concluir a autenticação.','Authentication could not be completed.','No se pudo completar la autenticación.','Impossible de terminer l’authentification.','Anmeldung konnte nicht abgeschlossen werden.'],
['Foram enviados demasiados emails de confirmação num curto período. Aguarda um pouco e tenta novamente.','Too many confirmation emails were sent. Wait a little and try again.','Se han enviado demasiados correos de confirmación. Espera un poco y vuelve a intentarlo.','Trop d’e-mails de confirmation ont été envoyés. Attendez puis réessayez.','Zu viele Bestätigungsmails wurden versendet. Warte kurz und versuche es erneut.'],
['Conta criada. Confirma o email e depois volta aqui para entrar.','Account created. Confirm your email, then return to sign in.','Cuenta creada. Confirma tu correo y vuelve para iniciar sesión.','Compte créé. Confirmez votre e-mail, puis revenez vous connecter.','Konto erstellt. Bestätige deine E-Mail und melde dich danach an.'],
['Conta criada. Confirma o email e depois completa o perfil profissional para iniciar os 60 dias gratuitos.','Account created. Confirm your email and complete your professional profile to start your 60 free days.','Cuenta creada. Confirma tu correo y completa tu perfil profesional para iniciar los 60 días gratuitos.','Compte créé. Confirmez votre e-mail et complétez votre profil professionnel pour démarrer les 60 jours gratuits.','Konto erstellt. Bestätige deine E-Mail und vervollständige dein Profiprofil, um die 60 kostenlosen Tage zu starten.'],
['Bem-vindo ao Chama O Pro','Welcome to Chama O Pro','Bienvenido a Chama O Pro','Bienvenue sur Chama O Pro','Willkommen bei Chama O Pro'],
['Sessão terminada','Signed out','Sesión cerrada','Déconnecté','Abgemeldet'],
['Sob orçamento','On request','Bajo presupuesto','Sur devis','Auf Anfrage'],
['Sem avaliações','No reviews','Sin valoraciones','Aucun avis','Keine Bewertungen'],
['Casa','Home','Hogar','Maison','Haushalt'],
['Automóvel','Automotive','Automóvil','Automobile','Auto'],
['Tecnologia','Technology','Tecnología','Technologie','Technik'],
['Limpeza e apoio','Cleaning and support','Limpieza y apoyo','Ménage et assistance','Reinigung und Hilfe'],
['Beleza e bem-estar','Beauty and wellbeing','Belleza y bienestar','Beauté et bien-être','Schönheit und Wellness'],
['Educação','Education','Educación','Éducation','Bildung'],
['Eventos','Events','Eventos','Événements','Veranstaltungen'],
['Animais','Pets','Mascotas','Animaux','Haustiere'],
['Negócios e profissionais','Business and professionals','Negocios y profesionales','Entreprises et professionnels','Geschäft und Fachkräfte'],
['Transportes','Transport','Transporte','Transport','Transport'],
['Serviços locais','Local services','Servicios locales','Services locaux','Lokale Dienstleistungen'],
['Idioma','Language','Idioma','Langue','Sprache'],
['Automático','Automatic','Automático','Automatique','Automatisch'],
['A abrir o Chama O Pro','Opening Chama O Pro','Abriendo Chama O Pro','Ouverture de Chama O Pro','Chama O Pro wird geöffnet'],
['Símbolo do Chama O Pro','Chama O Pro logo','Logotipo de Chama O Pro','Logo Chama O Pro','Chama O Pro Logo'],
['Ex.: Olivais, Lisboa ou 1800-000','E.g. Olivais, Lisbon or 1800-000','Ej.: Olivais, Lisboa o 1800-000','Ex. : Olivais, Lisbonne ou 1800-000','Z. B. Olivais, Lissabon oder 1800-000'],
['Ex.: Olivais, Lisboa','E.g. Olivais, Lisbon','Ej.: Olivais, Lisboa','Ex. : Olivais, Lisbonne','Z. B. Olivais, Lissabon'],
['Ex.: Reparações e pequenas obras','E.g. repairs and small construction jobs','Ej.: reparaciones y pequeñas obras','Ex. : réparations et petits travaux','Z. B. Reparaturen und Kleinbauarbeiten'],
['Ex.: levar peça, ligar antes de chegar…','E.g. bring part, call before arrival…','Ej.: traer pieza, llamar antes de llegar…','Ex. : apporter la pièce, appeler avant d’arriver…','Z. B. Ersatzteil mitbringen, vorher anrufen…'],
];
for (const n of [5,10,15,25,50,100]) rows.push([`Até ${n} km`,`Up to ${n} km`,`Hasta ${n} km`,`Jusqu’à ${n} km`,`Bis ${n} km`]);
for (const n of [15,30]) rows.push([`${n} minutos antes`,`${n} minutes before`,`${n} minutos antes`,`${n} minutes avant`,`${n} Minuten vorher`]);
rows.push(['1 hora antes','1 hour before','1 hora antes','1 heure avant','1 Stunde vorher'],['2 horas antes','2 hours before','2 horas antes','2 heures avant','2 Stunden vorher'],['30 minutos','30 minutes','30 minutos','30 minutes','30 Minuten'],['1 hora','1 hour','1 hora','1 heure','1 Stunde'],['2 horas','2 hours','2 horas','2 heures','2 Stunden']);
rows.push(...[
  [
    "Animação infantil",
    "Children's entertainment",
    "Animación infantil",
    "Animation pour enfants",
    "Kinderanimation"
  ],
  [
    "Ar condicionado / Climatização",
    "Air conditioning / HVAC",
    "Aire acondicionado / Climatización",
    "Climatisation",
    "Klimaanlagen / Klimatechnik"
  ],
  [
    "Ar condicionado automóvel",
    "Car air conditioning",
    "Aire acondicionado del automóvil",
    "Climatisation automobile",
    "Auto-Klimaanlagen"
  ],
  [
    "Arquitetura",
    "Architecture",
    "Arquitectura",
    "Architecture",
    "Architektur"
  ],
  [
    "Assistência administrativa",
    "Administrative assistance",
    "Asistencia administrativa",
    "Assistance administrative",
    "Verwaltungsassistenz"
  ],
  [
    "Aulas de línguas",
    "Language lessons",
    "Clases de idiomas",
    "Cours de langues",
    "Sprachunterricht"
  ],
  [
    "Aulas de música",
    "Music lessons",
    "Clases de música",
    "Cours de musique",
    "Musikunterricht"
  ],
  [
    "Barbeiro",
    "Barber",
    "Barbero",
    "Barbier",
    "Barbier"
  ],
  [
    "Baterias automóvel",
    "Car batteries",
    "Baterías de coche",
    "Batteries automobiles",
    "Autobatterien"
  ],
  [
    "Bicicletas / E-bikes",
    "Bicycles / E-bikes",
    "Bicicletas / E-bikes",
    "Vélos / Vélos électriques",
    "Fahrräder / E-Bikes"
  ],
  [
    "Cabeleireiro",
    "Hairdresser",
    "Peluquería",
    "Coiffure",
    "Friseur"
  ],
  [
    "Canalização",
    "Plumbing",
    "Fontanería",
    "Plomberie",
    "Sanitärinstallation"
  ],
  [
    "Carpintaria",
    "Carpentry",
    "Carpintería",
    "Menuiserie",
    "Tischlerei"
  ],
  [
    "Catering",
    "Catering",
    "Catering",
    "Traiteur",
    "Catering"
  ],
  [
    "CCTV / Alarmes",
    "CCTV / Alarms",
    "CCTV / Alarmas",
    "Vidéosurveillance / Alarmes",
    "Videoüberwachung / Alarmanlagen"
  ],
  [
    "Chaparia / Pintura automóvel",
    "Bodywork / Car painting",
    "Chapa / Pintura de coches",
    "Carrosserie / Peinture automobile",
    "Karosserie / Autolackierung"
  ],
  [
    "Chaves / Duplicação de chaves",
    "Keys / Key cutting",
    "Llaves / Duplicado de llaves",
    "Clés / Double de clés",
    "Schlüssel / Schlüsselkopien"
  ],
  [
    "Consultoria",
    "Consulting",
    "Consultoría",
    "Conseil",
    "Beratung"
  ],
  [
    "Contabilidade",
    "Accounting",
    "Contabilidad",
    "Comptabilité",
    "Buchhaltung"
  ],
  [
    "Costura / Arranjos de roupa",
    "Sewing / Alterations",
    "Costura / Arreglos de ropa",
    "Couture / Retouches",
    "Nähen / Änderungsschneiderei"
  ],
  [
    "Decoração de eventos",
    "Event decoration",
    "Decoración de eventos",
    "Décoration événementielle",
    "Eventdekoration"
  ],
  [
    "Desentupimentos",
    "Drain unblocking",
    "Desatascos",
    "Débouchage",
    "Rohrreinigung"
  ],
  [
    "Desenvolvimento Web",
    "Web development",
    "Desarrollo web",
    "Développement web",
    "Webentwicklung"
  ],
  [
    "Design gráfico",
    "Graphic design",
    "Diseño gráfico",
    "Graphisme",
    "Grafikdesign"
  ],
  [
    "Detalhe / Limpeza automóvel",
    "Car detailing / Cleaning",
    "Detallado / Limpieza de coches",
    "Detailing / Nettoyage automobile",
    "Autoaufbereitung / Reinigung"
  ],
  [
    "Diagnóstico automóvel",
    "Car diagnostics",
    "Diagnóstico de coches",
    "Diagnostic automobile",
    "Fahrzeugdiagnose"
  ],
  [
    "Dog walking",
    "Dog walking",
    "Paseo de perros",
    "Promenade de chiens",
    "Gassi-Service"
  ],
  [
    "Domótica / Casa inteligente",
    "Home automation / Smart home",
    "Domótica / Hogar inteligente",
    "Domotique / Maison connectée",
    "Hausautomation / Smart Home"
  ],
  [
    "Eletricidade auto",
    "Auto electrical services",
    "Electricidad del automóvil",
    "Électricité automobile",
    "Autoelektrik"
  ],
  [
    "Eletricista",
    "Electrician",
    "Electricista",
    "Électricien",
    "Elektriker"
  ],
  [
    "Engomadoria",
    "Ironing",
    "Planchado",
    "Repassage",
    "Bügelservice"
  ],
  [
    "Estafeta / Entregas",
    "Courier / Delivery",
    "Mensajería / Entregas",
    "Coursier / Livraison",
    "Kurier / Lieferdienst"
  ],
  [
    "Estética",
    "Beauty treatments",
    "Estética",
    "Soins esthétiques",
    "Kosmetik"
  ],
  [
    "Estofador",
    "Upholstery",
    "Tapicería",
    "Tapisserie",
    "Polsterei"
  ],
  [
    "Estores / Persianas",
    "Blinds / Shutters",
    "Estores / Persianas",
    "Stores / Volets",
    "Jalousien / Rollläden"
  ],
  [
    "Explicações",
    "Tutoring",
    "Clases particulares",
    "Soutien scolaire",
    "Nachhilfe"
  ],
  [
    "Florista / Decoração floral",
    "Florist / Floral decoration",
    "Floristería / Decoración floral",
    "Fleuriste / Décoration florale",
    "Floristik / Blumendekoration"
  ],
  [
    "Formação informática",
    "IT training",
    "Formación informática",
    "Formation informatique",
    "IT-Schulung"
  ],
  [
    "Fotografia",
    "Photography",
    "Fotografía",
    "Photographie",
    "Fotografie"
  ],
  [
    "Gestão de redes sociais",
    "Social media management",
    "Gestión de redes sociales",
    "Gestion des réseaux sociaux",
    "Social-Media-Management"
  ],
  [
    "Gráfica / Impressão / Cópias",
    "Print shop / Printing / Copies",
    "Imprenta / Impresión / Copias",
    "Imprimerie / Impression / Copies",
    "Druckerei / Druck / Kopien"
  ],
  [
    "Grooming",
    "Pet grooming",
    "Peluquería canina",
    "Toilettage animalier",
    "Tierpflege"
  ],
  [
    "Jardinagem",
    "Gardening",
    "Jardinería",
    "Jardinage",
    "Gartenpflege"
  ],
  [
    "Lavagem automóvel",
    "Car wash",
    "Lavado de coches",
    "Lavage automobile",
    "Autowäsche"
  ],
  [
    "Lavandaria",
    "Laundry",
    "Lavandería",
    "Blanchisserie",
    "Wäscherei"
  ],
  [
    "Limpeza de escritórios",
    "Office cleaning",
    "Limpieza de oficinas",
    "Nettoyage de bureaux",
    "Büroreinigung"
  ],
  [
    "Limpeza de sofás / estofos",
    "Sofa / Upholstery cleaning",
    "Limpieza de sofás / Tapicería",
    "Nettoyage de canapés / Tissus",
    "Sofa- und Polsterreinigung"
  ],
  [
    "Limpeza doméstica",
    "Home cleaning",
    "Limpieza doméstica",
    "Ménage à domicile",
    "Haushaltsreinigung"
  ],
  [
    "Limpeza pós-obra",
    "Post-construction cleaning",
    "Limpieza después de obras",
    "Nettoyage après travaux",
    "Bauendreinigung"
  ],
  [
    "Lojas online / E-commerce",
    "Online stores / E-commerce",
    "Tiendas online / Comercio electrónico",
    "Boutiques en ligne / E-commerce",
    "Onlineshops / E-Commerce"
  ],
  [
    "Manicure / Pedicure",
    "Manicure / Pedicure",
    "Manicura / Pedicura",
    "Manucure / Pédicure",
    "Maniküre / Pediküre"
  ],
  [
    "Maquilhagem",
    "Make-up",
    "Maquillaje",
    "Maquillage",
    "Make-up"
  ],
  [
    "Marketing digital",
    "Digital marketing",
    "Marketing digital",
    "Marketing numérique",
    "Digitalmarketing"
  ],
  [
    "Mecânica automóvel",
    "Car mechanics",
    "Mecánica del automóvil",
    "Mécanique automobile",
    "Kfz-Mechanik"
  ],
  [
    "Molduras / Emolduramento",
    "Picture framing",
    "Marcos / Enmarcado",
    "Encadrement",
    "Bilderrahmen / Einrahmung"
  ],
  [
    "Montagem de móveis",
    "Furniture assembly",
    "Montaje de muebles",
    "Montage de meubles",
    "Möbelmontage"
  ],
  [
    "Motas / Scooters",
    "Motorcycles / Scooters",
    "Motos / Scooters",
    "Motos / Scooters",
    "Motorräder / Roller"
  ],
  [
    "Mudanças",
    "Moving services",
    "Mudanzas",
    "Déménagement",
    "Umzüge"
  ],
  [
    "Organização doméstica",
    "Home organisation",
    "Organización doméstica",
    "Organisation du domicile",
    "Haushaltsorganisation"
  ],
  [
    "Ourivesaria / Reparação de joias",
    "Jewellery / Jewellery repair",
    "Joyería / Reparación de joyas",
    "Bijouterie / Réparation de bijoux",
    "Schmuck / Schmuckreparatur"
  ],
  [
    "Painéis solares",
    "Solar panels",
    "Paneles solares",
    "Panneaux solaires",
    "Solaranlagen"
  ],
  [
    "Pavimentos / Azulejos",
    "Flooring / Tiling",
    "Pavimentos / Azulejos",
    "Sols / Carrelage",
    "Bodenbeläge / Fliesen"
  ],
  [
    "Pedreiro / Alvenaria",
    "Masonry / Bricklaying",
    "Albañilería",
    "Maçonnerie",
    "Maurerarbeiten"
  ],
  [
    "Pet sitting",
    "Pet sitting",
    "Cuidado de mascotas",
    "Garde d’animaux",
    "Tierbetreuung"
  ],
  [
    "Pintura",
    "Painting",
    "Pintura",
    "Peinture",
    "Malerarbeiten"
  ],
  [
    "Piscinas / Manutenção",
    "Pools / Maintenance",
    "Piscinas / Mantenimiento",
    "Piscines / Entretien",
    "Pools / Wartung"
  ],
  [
    "Pladur / Tetos falsos",
    "Drywall / Suspended ceilings",
    "Pladur / Falsos techos",
    "Placo / Faux plafonds",
    "Trockenbau / Abgehängte Decken"
  ],
  [
    "Pneus",
    "Tyres",
    "Neumáticos",
    "Pneus",
    "Reifen"
  ],
  [
    "Reboque",
    "Towing",
    "Grúa / Remolque",
    "Remorquage",
    "Abschleppdienst"
  ],
  [
    "Redes / Wi-Fi",
    "Networks / Wi-Fi",
    "Redes / Wi-Fi",
    "Réseaux / Wi-Fi",
    "Netzwerke / WLAN"
  ],
  [
    "Relojoaria / Reparação de relógios",
    "Watchmaking / Watch repair",
    "Relojería / Reparación de relojes",
    "Horlogerie / Réparation de montres",
    "Uhrmacherei / Uhrenreparatur"
  ],
  [
    "Reparação de eletrodomésticos",
    "Appliance repair",
    "Reparación de electrodomésticos",
    "Réparation d’électroménager",
    "Haushaltsgerätereparatur"
  ],
  [
    "Reparação de malas / Marroquinaria",
    "Bag repair / Leather goods",
    "Reparación de bolsos / Marroquinería",
    "Réparation de sacs / Maroquinerie",
    "Taschenreparatur / Lederwaren"
  ],
  [
    "Reparação de telemóveis / tablets",
    "Phone / Tablet repair",
    "Reparación de móviles / tabletas",
    "Réparation de téléphones / tablettes",
    "Handy- / Tablet-Reparatur"
  ],
  [
    "Reparação informática",
    "Computer repair",
    "Reparación informática",
    "Dépannage informatique",
    "Computerreparatur"
  ],
  [
    "Sapateiro / Reparação de calçado",
    "Cobbler / Shoe repair",
    "Zapatero / Reparación de calzado",
    "Cordonnerie / Réparation de chaussures",
    "Schuhmacherei / Schuhreparatur"
  ],
  [
    "Serralharia / Fechaduras",
    "Locksmith / Locks",
    "Cerrajería / Cerraduras",
    "Serrurerie / Serrures",
    "Schlüsseldienst / Schlösser"
  ],
  [
    "Som / Luz para eventos",
    "Event sound / Lighting",
    "Sonido / Iluminación para eventos",
    "Son / Éclairage événementiel",
    "Event-Ton / Licht"
  ],
  [
    "Suporte informático ao domicílio",
    "On-site IT support",
    "Soporte informático a domicilio",
    "Assistance informatique à domicile",
    "IT-Hilfe vor Ort"
  ],
  [
    "Telhados / Impermeabilização",
    "Roofing / Waterproofing",
    "Tejados / Impermeabilización",
    "Toiture / Étanchéité",
    "Dacharbeiten / Abdichtung"
  ],
  [
    "Tradução",
    "Translation",
    "Traducción",
    "Traduction",
    "Übersetzung"
  ],
  [
    "Transporte de animais",
    "Pet transport",
    "Transporte de animales",
    "Transport d’animaux",
    "Tiertransport"
  ],
  [
    "Transporte de mercadorias",
    "Freight transport",
    "Transporte de mercancías",
    "Transport de marchandises",
    "Gütertransport"
  ],
  [
    "Treino canino",
    "Dog training",
    "Adiestramiento canino",
    "Éducation canine",
    "Hundetraining"
  ],
  [
    "Vídeo / Videografia",
    "Video / Videography",
    "Vídeo / Videografía",
    "Vidéo / Vidéographie",
    "Video / Videografie"
  ],
  [
    "Vidraceiro",
    "Glazier",
    "Cristalería",
    "Vitrerie",
    "Glaserei"
  ],
  [
    "Ver perfil",
    "View profile",
    "Ver perfil",
    "Voir le profil",
    "Profil ansehen"
  ],
  [
    "A combinar",
    "To be arranged",
    "Por acordar",
    "À convenir",
    "Nach Vereinbarung"
  ],
  [
    "● Disponível agora",
    "● Available now",
    "● Disponible ahora",
    "● Disponible maintenant",
    "● Jetzt verfügbar"
  ],
  [
    "✓ Verificado",
    "✓ Verified",
    "✓ Verificado",
    "✓ Vérifié",
    "✓ Verifiziert"
  ],
  [
    "Novo na plataforma",
    "New to the platform",
    "Nuevo en la plataforma",
    "Nouveau sur la plateforme",
    "Neu auf der Plattform"
  ],
  [
    "Sem apresentação ainda.",
    "No introduction yet.",
    "Sin presentación todavía.",
    "Pas encore de présentation.",
    "Noch keine Vorstellung."
  ],
  [
    "Este profissional ainda não adicionou uma apresentação.",
    "This professional has not added an introduction yet.",
    "Este profesional aún no ha añadido una presentación.",
    "Ce professionnel n’a pas encore ajouté de présentation.",
    "Diese Fachkraft hat noch keine Vorstellung hinzugefügt."
  ],
  [
    "Não foi possível carregar as avaliações.",
    "Could not load reviews.",
    "No se pudieron cargar las valoraciones.",
    "Impossible de charger les avis.",
    "Bewertungen konnten nicht geladen werden."
  ],
  [
    "A carregar avaliações…",
    "Loading reviews…",
    "Cargando valoraciones…",
    "Chargement des avis…",
    "Bewertungen werden geladen…"
  ],
  [
    "Este profissional ainda não tem avaliações.",
    "This professional has no reviews yet.",
    "Este profesional aún no tiene valoraciones.",
    "Ce professionnel n’a pas encore d’avis.",
    "Diese Fachkraft hat noch keine Bewertungen."
  ],
  [
    "Sem comentário.",
    "No comment.",
    "Sin comentario.",
    "Sans commentaire.",
    "Kein Kommentar."
  ],
  [
    "Zona por indicar",
    "Location not specified",
    "Zona sin indicar",
    "Zone non précisée",
    "Standort nicht angegeben"
  ],
  [
    "Profissional Chama O Pro",
    "Chama O Pro professional",
    "Profesional Chama O Pro",
    "Professionnel Chama O Pro",
    "Chama O Pro Fachkraft"
  ],
  [
    "Escolhe uma categoria ou descreve melhor o que precisas",
    "Choose a category or describe your needs in more detail",
    "Elige una categoría o describe mejor lo que necesitas",
    "Choisissez une catégorie ou précisez votre besoin",
    "Wähle eine Kategorie oder beschreibe deinen Bedarf genauer"
  ],
  [
    "a reconhecer",
    "identifying",
    "identificando",
    "identification de",
    "Ermittlung von"
  ],
  [
    "mais perto de",
    "closest to",
    "más cerca de",
    "au plus près de",
    "in der Nähe von"
  ],
  [
    "de ti",
    "away from you",
    "de ti",
    "de chez vous",
    "von dir entfernt"
  ],
  [
    "deslocação",
    "call-out",
    "desplazamiento",
    "déplacement",
    "Anfahrt"
  ],
  [
    "Desde",
    "From",
    "Desde",
    "À partir de",
    "Ab"
  ],
  [
    "Falha ao carregar serviços",
    "Could not load services",
    "Error al cargar servicios",
    "Échec du chargement des services",
    "Dienste konnten nicht geladen werden"
  ],
  [
    "Para quem precisa",
    "For those who need help",
    "Para quien necesita ayuda",
    "Pour ceux qui ont besoin d’aide",
    "Für Hilfesuchende"
  ],
  [
    "Para quem sabe fazer",
    "For skilled professionals",
    "Para quien sabe hacerlo",
    "Pour les professionnels",
    "Für Fachkräfte"
  ],
  [
    "Ativa o JavaScript no navegador para pesquisar profissionais e entrar na tua conta.",
    "Enable JavaScript in your browser to find professionals and sign in.",
    "Activa JavaScript para buscar profesionales e iniciar sesión.",
    "Activez JavaScript pour trouver des professionnels et vous connecter.",
    "Aktiviere JavaScript, um Fachkräfte zu suchen und dich anzumelden."
  ]
]);
rows.push(...[
  [
    "Mensagens não lidas",
    "Unread messages",
    "Mensajes sin leer",
    "Messages non lus",
    "Ungelesene Nachrichten"
  ],
  [
    "Mensagens entre utilizadores",
    "Messages between users",
    "Mensajes entre usuarios",
    "Messages entre utilisateurs",
    "Nachrichten zwischen Nutzern"
  ],
  [
    "Entre utilizadores, a conversa só fica disponível depois de o destinatário aceitar o pedido. Antes disso, vê apenas quem enviou e a mensagem de apresentação.",
    "Users can only chat after the recipient accepts the request. Before that, only the sender and introductory message are visible.",
    "La conversación solo está disponible después de que el destinatario acepte la solicitud. Antes, solo se ve el remitente y el mensaje de presentación.",
    "La conversation n’est disponible qu’après acceptation de la demande. Avant cela, seuls l’expéditeur et le message de présentation sont visibles.",
    "Der Chat ist erst nach Annahme der Anfrage verfügbar. Vorher sind nur Absender und Einführungsnachricht sichtbar."
  ],
  [
    "Aqui encontras apenas mensagens entre utilizadores. Os pedidos e as conversas associadas a serviços continuam nas respetivas áreas de Pedidos e Profissional.",
    "Here you will find messages between users only. Requests and service conversations remain in the Requests and Professional areas.",
    "Aquí solo encontrarás mensajes entre usuarios. Las solicitudes y conversaciones de servicios siguen en las áreas Solicitudes y Profesional.",
    "Vous trouverez ici uniquement les messages entre utilisateurs. Les demandes et conversations de service restent dans les espaces Demandes et Professionnel.",
    "Hier findest du nur Nachrichten zwischen Nutzern. Anfragen und Dienstleistungsgespräche bleiben in den Bereichen Anfragen und Profi."
  ],
  [
    "Não foi possível carregar os serviços. Recarrega a página.",
    "Could not load services. Reload the page.",
    "No se pudieron cargar los servicios. Recarga la página.",
    "Impossible de charger les services. Rechargez la page.",
    "Dienste konnten nicht geladen werden. Lade die Seite neu."
  ],
  [
    "Indica a localidade do serviço.",
    "Enter the service location.",
    "Indica la ubicación del servicio.",
    "Indiquez le lieu du service.",
    "Gib den Ort der Dienstleistung an."
  ],
  [
    "A reconhecer a localidade…",
    "Identifying the location…",
    "Identificando la ubicación…",
    "Identification du lieu…",
    "Standort wird ermittelt…"
  ],
  [
    "Não consegui reconhecer essa localidade. Experimenta a freguesia, o concelho ou o código postal.",
    "Location not recognised. Try the parish, municipality or postcode.",
    "No se ha reconocido la localidad. Prueba la parroquia, municipio o código postal.",
    "Localité non reconnue. Essayez la paroisse, la commune ou le code postal.",
    "Ort nicht erkannt. Versuche es mit Gemeinde, Bezirk oder Postleitzahl."
  ],
  [
    "Completa primeiro o telefone e a morada na tua Conta.",
    "First complete your phone and address in your account.",
    "Completa primero tu teléfono y dirección en tu cuenta.",
    "Renseignez d’abord votre téléphone et votre adresse dans votre compte.",
    "Ergänze zunächst Telefon und Adresse in deinem Konto."
  ],
  [
    "Este profissional já não está disponível para receber pedidos.",
    "This professional is no longer available for requests.",
    "Este profesional ya no está disponible para recibir solicitudes.",
    "Ce professionnel ne peut plus recevoir de demandes.",
    "Diese Fachkraft nimmt keine Anfragen mehr an."
  ],
  [
    "Não foi possível enviar o pedido.",
    "Could not send request.",
    "No se pudo enviar la solicitud.",
    "Impossible d’envoyer la demande.",
    "Anfrage konnte nicht gesendet werden."
  ],
  [
    "Pedir serviço a",
    "Request service from",
    "Solicitar servicio a",
    "Demander un service à",
    "Dienstleistung anfragen bei"
  ],
  [
    "Pedido enviado a",
    "Request sent to",
    "Solicitud enviada a",
    "Demande envoyée à",
    "Anfrage gesendet an"
  ],
  [
    "A conversa vai abrir.",
    "The conversation will open.",
    "Se abrirá la conversación.",
    "La conversation va s’ouvrir.",
    "Die Unterhaltung wird geöffnet."
  ],
  [
    "Pedido guardado",
    "Request saved",
    "Solicitud guardada",
    "Demande enregistrée",
    "Anfrage gespeichert"
  ],
  [
    "Localização",
    "Location",
    "Ubicación",
    "Localisation",
    "Standort"
  ],
  [
    "Não foi possível carregar a marcação.",
    "Could not load appointment.",
    "No se pudo cargar la cita.",
    "Impossible de charger le rendez-vous.",
    "Termin konnte nicht geladen werden."
  ],
  [
    "Escolhe o dia e a hora.",
    "Choose the date and time.",
    "Elige el día y la hora.",
    "Choisissez la date et l’heure.",
    "Wähle Datum und Uhrzeit."
  ],
  [
    "A data indicada não é válida.",
    "The date is invalid.",
    "La fecha no es válida.",
    "La date n’est pas valide.",
    "Das Datum ist ungültig."
  ],
  [
    "Escolhe uma data e hora futuras.",
    "Choose a future date and time.",
    "Elige una fecha y hora futuras.",
    "Choisissez une date et une heure futures.",
    "Wähle ein zukünftiges Datum und eine Uhrzeit."
  ],
  [
    "A guardar marcação…",
    "Saving appointment…",
    "Guardando cita…",
    "Enregistrement du rendez-vous…",
    "Termin wird gespeichert…"
  ],
  [
    "Já tens outro serviço marcado nesse horário. Escolhe outro dia ou outra hora.",
    "You already have a service at this time. Choose another date or time.",
    "Ya tienes otro servicio a esa hora. Elige otro día u hora.",
    "Vous avez déjà un service à cette heure. Choisissez une autre date ou heure.",
    "Du hast bereits einen Termin zu dieser Zeit. Wähle einen anderen Tag oder eine andere Uhrzeit."
  ],
  [
    "Só podes agendar depois de a proposta ser aceite.",
    "You can only schedule after the quote is accepted.",
    "Solo puedes programar cuando se acepte la propuesta.",
    "Vous ne pouvez planifier qu’après acceptation du devis.",
    "Eine Terminvereinbarung ist erst nach Angebotsannahme möglich."
  ],
  [
    "Não foi possível guardar a marcação.",
    "Could not save appointment.",
    "No se pudo guardar la cita.",
    "Impossible d’enregistrer le rendez-vous.",
    "Termin konnte nicht gespeichert werden."
  ],
  [
    "Serviço agendado ✓",
    "Service scheduled ✓",
    "Servicio programado ✓",
    "Service planifié ✓",
    "Termin vereinbart ✓"
  ],
  [
    "Não foi possível cancelar a marcação.",
    "Could not cancel appointment.",
    "No se pudo cancelar la cita.",
    "Impossible d’annuler le rendez-vous.",
    "Termin konnte nicht abgesagt werden."
  ],
  [
    "Marcação cancelada.",
    "Appointment cancelled.",
    "Cita cancelada.",
    "Rendez-vous annulé.",
    "Termin abgesagt."
  ],
  [
    "Escolhe pelo menos um serviço.",
    "Choose at least one service.",
    "Elige al menos un servicio.",
    "Choisissez au moins un service.",
    "Wähle mindestens eine Dienstleistung."
  ],
  [
    "Indica a localidade onde prestas serviços.",
    "Enter the location where you offer services.",
    "Indica dónde prestas servicios.",
    "Indiquez où vous proposez vos services.",
    "Gib an, wo du Dienstleistungen anbietest."
  ],
  [
    "Escolhe pelo menos uma forma de atendimento: deslocações ou espaço físico.",
    "Choose at least one service mode: travel to customers or a physical location.",
    "Elige al menos una modalidad: desplazamientos o local físico.",
    "Choisissez au moins un mode : déplacement ou local physique.",
    "Wähle mindestens eine Leistungsart: vor Ort beim Kunden oder am eigenen Standort."
  ],
  [
    "A validar e guardar o perfil…",
    "Validating and saving your profile…",
    "Validando y guardando el perfil…",
    "Validation et enregistrement du profil…",
    "Profil wird geprüft und gespeichert…"
  ],
  [
    "Esta conta está temporariamente impedida de alterar o perfil.",
    "This account is temporarily blocked from editing its profile.",
    "Esta cuenta no puede editar temporalmente su perfil.",
    "Ce compte ne peut temporairement pas modifier son profil.",
    "Dieses Konto kann das Profil vorübergehend nicht bearbeiten."
  ],
  [
    "Confirma primeiro o teu email.",
    "Confirm your email first.",
    "Confirma primero tu correo.",
    "Confirmez d’abord votre e-mail.",
    "Bestätige zunächst deine E-Mail."
  ],
  [
    "Não foi possível guardar o perfil. Revê os dados e tenta novamente.",
    "Could not save profile. Review your details and try again.",
    "No se pudo guardar el perfil. Revisa los datos y vuelve a intentarlo.",
    "Impossible d’enregistrer le profil. Vérifiez les données et réessayez.",
    "Profil konnte nicht gespeichert werden. Prüfe deine Daten und versuche es erneut."
  ],
  [
    "Sobre o Chama O Pro",
    "About Chama O Pro",
    "Acerca de Chama O Pro",
    "À propos de Chama O Pro",
    "Über Chama O Pro"
  ],
  [
    "Perguntas frequentes",
    "Frequently asked questions",
    "Preguntas frecuentes",
    "Questions fréquentes",
    "Häufig gestellte Fragen"
  ],
  [
    "Política de Privacidade",
    "Privacy Policy",
    "Política de Privacidad",
    "Politique de confidentialité",
    "Datenschutzerklärung"
  ],
  [
    "Termos de Utilização",
    "Terms of Use",
    "Términos de Uso",
    "Conditions d’utilisation",
    "Nutzungsbedingungen"
  ],
  [
    "Conteúdo original em português.",
    "Original content in Portuguese.",
    "Contenido original en portugués.",
    "Contenu original en portugais.",
    "Originalinhalt auf Portugiesisch."
  ],
  [
    "Sem ligação ao servidor. Verifica a internet e tenta novamente.",
    "Cannot connect to the server. Check your internet connection and try again.",
    "No se puede conectar al servidor. Comprueba tu conexión e inténtalo de nuevo.",
    "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
    "Keine Verbindung zum Server. Prüfe deine Internetverbindung und versuche es erneut."
  ]
]);
export const catalog = Object.fromEntries(rows.map(([pt,en,es,fr,de])=>[pt,{en,es,fr,de}]));
