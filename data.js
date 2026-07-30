/* Les dix cas pratiques du Module 7 du cours IA 6P.
   Source unique : « Module 7 - Cas pratiques RGPD et AI Act.md ».
   Droit vérifié le 30/07/2026, à revérifier avant chaque année scolaire.

   Cette app ne diffuse QUE la situation et la question : les sections
   « Ce que dit le droit » et « Ce qui reste flou » restent hors app,
   elles n'arrivent qu'en H3 sur papier.

   Champs :
     n         numéro du cas, tel qu'il figure dans le fichier de cours
     name      prénom affiché sur la face de la carte
     title     titre du cas
     situation récit, en HTML (paragraphes)
     question  consigne de réflexion, en texte brut
*/

const CASES = [
  {
    n: 1,
    name: "Karim",
    title: "La banque qui dit non, sans rien dire",
    situation: `<p>Karim a 19 ans, il vient d'obtenir son premier emploi. Il fait une demande de crédit en ligne pour s'acheter un ordinateur portable pour travailler. Deux minutes après avoir soumis sa demande, il reçoit un email automatique : "Votre demande a été refusée." Pas d'explication. Pas de contact humain. Il rappelle la banque, on lui dit que "le système a décidé". Karim ne comprend pas pourquoi. Il n'a jamais eu de dettes, il vient d'être embauché. Il n'y a personne à qui parler, aucune raison donnée. Le dossier est clôturé.</p>`,
    question: `Si une banque peut refuser un crédit par IA sans donner aucune raison, qu'est-ce que ça implique pour toi ? Quelle règle tu écrirais pour encadrer ça ?`
  },
  {
    n: 2,
    name: "Léa",
    title: "Le deepfake qui circule dans l'école",
    situation: `<p>Léa a 16 ans. Un matin, elle découvre qu'une vidéo circule sur Snapchat et Instagram dans toute son école. La vidéo montre son visage, clairement reconnaissable, monté sur un corps qui n'est pas le sien, dans une situation compromettante. Elle ne sait pas qui a fabriqué ça ni avec quel outil. En quelques heures, la vidéo a été vue par des dizaines de ses camarades. Certains la partagent en pensant que c'est réel. Léa est en état de choc. Elle veut que cette vidéo disparaisse immédiatement.</p>`,
    question: `Si cette vidéo peut circuler librement parce qu'elle est "juste une IA", qu'est-ce que ça implique pour les personnes comme Léa ? Quelle règle tu écrirais pour l'empêcher ou y répondre ?`
  },
  {
    n: 3,
    name: "Sofia",
    title: "L'appli fitness qui vend ton corps à ton assureur",
    situation: `<p>Sofia utilise une appli de fitness depuis un an. Elle y enregistre ses courses, son sommeil, sa fréquence cardiaque, ses cycles. L'appli est gratuite. Dans les conditions d'utilisation, que personne ne lit, il est écrit, au milieu de 40 pages de texte, que "les données peuvent être partagées avec des partenaires commerciaux à des fins d'analyse". Quelques mois plus tard, la compagnie d'assurance de Sofia lui envoie une offre : sa prime augmente parce que son "profil de risque santé" a changé. Sofia ne comprend pas comment ils savent.</p>`,
    question: `Si les données de ton corps peuvent être revendues sans que tu le saches vraiment, qu'est-ce que ça implique ? Quelle règle écrirais-tu pour protéger ce type de données ?`
  },
  {
    n: 4,
    name: "Emma",
    title: "TikTok sait que tu n'es pas bien dans ton corps",
    situation: `<p>Emma a 16 ans. Depuis quelques mois, son fil TikTok est envahi de vidéos sur les régimes, les "transformations corporelles", les "recettes à 500 calories". Elle ne les a pas cherchées. Mais TikTok a analysé ses pauses, ses replays, ses likes hésitants, et en a conclu qu'elle est "insécure sur son corps". L'algorithme lui envoie automatiquement des contenus qui renforcent cette insécurité, parce que ça la maintient accrochée à l'écran. Emma ne réalise pas que ce n'est pas un hasard.</p>`,
    question: `Si TikTok peut construire un profil psychologique de toi et t'envoyer des contenus qui ciblent tes failles, qu'est-ce que ça implique ? Quelle règle écrirais-tu ?`
  },
  {
    n: 5,
    name: "Théo",
    title: "Le médecin qui est une IA, et qui ne le dit pas",
    situation: `<p>Théo a 17 ans. Il ne se sent pas bien depuis quelques semaines. Il ne veut pas en parler à ses parents. Il tombe sur une appli de bien-être mental qui propose un "chat avec un conseiller". Il pose des questions sur ses symptômes : anxiété, fatigue, maux de tête. Le "conseiller" répond avec empathie, donne des conseils précis, suggère des solutions. Théo pense parler à un professionnel. Il y revient plusieurs fois. En réalité, c'est un chatbot IA. Nulle part l'appli ne le mentionne clairement.</p>`,
    question: `Si une IA peut se faire passer pour un professionnel de santé sans jamais se présenter comme IA, qu'est-ce que ça implique pour toi ? Quelle règle écrirais-tu ?`
  },
  {
    n: 6,
    name: "Toi",
    title: "Spotify sait tout ce que tu ressens, et le revend",
    situation: `<p>Tu écoutes Spotify depuis des années. L'appli sait ce que tu écoutes à 2h du matin quand tu n'arrives pas à dormir, ce que tu mets quand tu travailles, ce que tu écoutes après une rupture. Spotify dresse un profil émotionnel précis de toi. Dans ses conditions d'utilisation, il est mentionné que "les données peuvent être partagées avec des partenaires publicitaires". Un annonceur te retrouve ensuite sur d'autres plateformes avec des pubs ciblées sur ton "état émotionnel". Tu n'avais pas compris que c'était possible.</p>`,
    question: `Si une plateforme peut construire ton profil émotionnel et le partager avec des annonceurs sans information claire, qu'est-ce que ça implique ? Quelle règle écrirais-tu ?`
  },
  {
    n: 7,
    name: "Nora",
    title: "Le CV éliminé par un robot avant qu'un humain le lise",
    situation: `<p>Nora a 23 ans, elle postule pour un premier emploi. Elle envoie son CV à une grande entreprise belge. Elle ne sait pas que ses candidatures passent d'abord par un logiciel d'IA de screening : l'algorithme analyse le texte du CV, les mots-clés, la mise en page, les "signaux" détectés. Si le score est sous un seuil, le CV est automatiquement écarté. Aucun humain ne le lit jamais. Nora ne reçoit aucune réponse, aucune explication. Elle postule à 30 emplois, toutes ses candidatures sont rejetées automatiquement, souvent parce qu'elle n'a pas utilisé les bons mots-clés.</p>`,
    question: `Si un algorithme peut éliminer ta candidature avant qu'un humain la voie, sans te le dire, qu'est-ce que ça implique pour toi ? Quelle règle écrirais-tu ?`
  },
  {
    n: 8,
    name: "Lucas",
    title: "Snapchat My AI sait tout sur un mineur et lui vend des pubs",
    situation: `<p>Lucas a 14 ans. Il utilise Snapchat My AI depuis des mois. Il lui a tout raconté : ses problèmes à l'école, ses amours, ses angoisses, ce qu'il veut faire plus tard. My AI répond avec bienveillance, mémorise tout. Ce que Lucas ne sait pas : Snapchat utilise le contenu de ces conversations pour construire son profil publicitaire. Quelques semaines plus tard, les pubs qui apparaissent dans son feed Snapchat semblent étrangement ciblées sur ce qu'il a dit à My AI dans ses conversations "privées".</p>`,
    question: `Si les conversations "intimes" d'un mineur avec un chatbot peuvent être utilisées pour lui vendre des pubs, qu'est-ce que ça implique ? Quelle règle écrirais-tu ?`
  },
  {
    n: 9,
    name: "Mathis & Inès",
    title: "Le même produit, deux prix selon qui tu es",
    situation: `<p>Mathis et sa cousine Inès cherchent les mêmes billets de train sur un site de voyage. Ils utilisent des appareils différents. Mathis a un iPhone récent, une connexion rapide, il vit en ville. Inès a un ancien téléphone Android, une connexion plus lente. Ils tapent exactement la même recherche au même moment. Mathis voit le billet à 87€. Inès le voit à 71€. L'IA du site a construit un profil de "pouvoir d'achat" pour chacun et pratique des prix différents automatiquement. Ni l'un ni l'autre ne sait que ça existe.</p>`,
    question: `Si un site peut te faire payer plus cher que quelqu'un d'autre pour le même produit, juste parce que tu as l'air plus riche, qu'est-ce que ça implique ? Quelle règle écrirais-tu ?`
  },
  {
    n: 10,
    name: "Julien",
    title: "YouTube te pousse vers les extrêmes, brique par brique",
    situation: `<p>Julien a 16 ans. Il commence à regarder des vidéos sur les inégalités économiques. YouTube lui recommande des vidéos similaires, puis légèrement plus radicales. Puis encore un peu plus. En quelques semaines, son fil est saturé de contenus conspirationnistes, de théories sur des "élites" qui contrôlent tout. Julien ne les a pas cherchés. YouTube a détecté qu'il est "réceptif aux contenus controversés", et que ce type de contenu génère plus de visionnages, plus de temps passé sur la plateforme, plus de revenus publicitaires. L'algorithme optimise pour l'engagement. Julien ne réalise pas qu'il a été guidé.</p>`,
    question: `Si un algorithme peut te pousser progressivement vers des contenus extrêmes parce que ça lui rapporte de l'argent, qu'est-ce que ça implique pour toi et pour la société ? Quelle règle écrirais-tu ?`
  }
];
