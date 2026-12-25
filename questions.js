/* Les questions du quiz.
   type : 'qcm' (2 à 4 réponses), 'vf' (vrai/faux) ou 'nombre' (le plus proche gagne)
   c    : la bonne réponse, en comptant à partir de 0 (vf : 0 = Vrai, 1 = Faux)
   v    : la bonne valeur pour un 'nombre'
   e    : emojis affichés en très grand (facultatif)
   x    : l'explication affichée après la réponse (facultatif)
   t    : temps en secondes (25 par défaut, 35 pour un nombre)
   double:true sur une manche = points doublés                                   */
window.QUESTIONS = [
  {name:'La bande du traîneau', emoji:'🛷', qs:[
    {type:'qcm', q:'Quel renne a le nez rouge ?', a:['Tornade', 'Rudolph', 'Danseur', 'Comète'], c:1, x:'Son nez éclaire la route du traîneau les soirs de brouillard.'},
    {type:'qcm', q:'Avec Rudolph, combien de rennes tirent le traîneau ?', a:['6', '8', '9', '12'], c:2, x:'Huit rennes au départ, et Rudolph qui les a rejoints en 1939.'},
    {type:'qcm', q:'Quel saint a inspiré le Père Noël ?', a:['Saint Martin', 'Saint Nicolas', 'Saint Christophe', 'Saint Valentin'], c:1, x:'On le fête le 6 décembre, surtout dans l’Est et le Nord.'},
    {type:'qcm', q:'En France, dans quelle ville se trouve le secrétariat du Père Noël ?', a:['Colmar', 'Chamonix', 'Libourne', 'Noël-Cerneux'], c:2, x:'La Poste y répond aux lettres des enfants depuis les années 1960.'},
    {type:'qcm', q:'Dans quel pays peut-on visiter le village officiel du Père Noël, à Rovaniemi ?', a:['En Finlande', 'En Islande', 'Au Canada', 'En Suisse'], c:0, x:'Il est posé pile sur le cercle polaire, en Laponie finlandaise.'}
  ]},
  {name:'Vrai ou faux, mon renne ?', emoji:'🦌', qs:[
    {type:'vf', q:'Coca-Cola a inventé le Père Noël en rouge.', c:1, x:'Il portait déjà du rouge avant : les pubs des années 1930 l’ont surtout rendu célèbre.'},
    {type:'vf', q:'En décembre, les rennes qui ont encore leurs bois sont surtout des femelles.', c:0, x:'Les mâles adultes les perdent avant Noël. L’équipe du traîneau serait donc plutôt féminine !'},
    {type:'vf', q:'« Jingle Bells » a été jouée dans l’espace.', c:0, x:'En décembre 1965, à l’harmonica et aux grelots, par les astronautes de Gemini 6.'},
    {type:'vf', q:'Les baies rouges du houx se mangent.', c:1, x:'Elles sont toxiques. On les laisse sur la couronne !'},
    {type:'vf', q:'À l’origine, la bûche de Noël était un vrai morceau de bois.', c:0, x:'On la faisait brûler longtemps dans la cheminée. Le dessert est arrivé bien après.'}
  ]},
  {name:'Le film en emojis', emoji:'🍿', qs:[
    {type:'qcm', q:'Quel film se cache là-dedans ?', e:'🏠👦😱🪤', a:['Maman, j’ai raté l’avion', 'Super Noël', 'Le Pôle Express', 'Mon beau-père et moi'], c:0},
    {type:'qcm', q:'Et celui-ci ?', e:'💚😠🎁🐶', a:['Shrek', 'Elfe', 'Le Grinch', 'Hulk'], c:2, x:'Il vole les cadeaux de Chouville avec son chien Max.'},
    {type:'qcm', q:'Celui-là, facile ?', e:'🎃💀🎅🎄', a:['Coco', 'L’Étrange Noël de monsieur Jack', 'Gremlins', 'Les Noces funèbres'], c:1, x:'Une histoire de Tim Burton, réalisée par Henry Selick.'},
    {type:'qcm', q:'En voiture !', e:'👦🚂❄️🔔', a:['Snowpiercer', 'Harry Potter', 'Le Pôle Express', 'Thomas et ses amis'], c:2, x:'Tom Hanks y joue plusieurs personnages.'},
    {type:'qcm', q:'Et pour finir ?', e:'🐾💦🌙😈', a:['Les 101 Dalmatiens', 'Beethoven', 'Comme chiens et chats', 'Gremlins'], c:3, x:'Pas d’eau, pas de lumière vive, et jamais à manger après minuit.'}
  ]},
  {name:'À table !', emoji:'🍽️', qs:[
    {type:'qcm', q:'Un chapon, c’est…', a:['Une grosse dinde', 'Un coq castré', 'Une jeune oie', 'Un canard fumé'], c:1, x:'Désolé pour ceux qui viennent d’en reprendre.'},
    {type:'qcm', q:'En Provence, combien de desserts sert-on à Noël ?', a:['3', '7', '13', '24'], c:2, x:'Treize, comme les convives de la Cène.'},
    {type:'qcm', q:'De quelle ville vient le panettone ?', a:['Rome', 'Milan', 'Naples', 'Venise'], c:1},
    {type:'qcm', q:'D’où vient le nom de la clémentine ?', a:['D’un religieux, le frère Clément', 'De la reine Clémence', 'Du « climat clément »', 'De la ville de Clermont'], c:0, x:'Il l’a repérée dans un verger près d’Oran, en Algérie, à la fin du XIXe siècle.'},
    {type:'qcm', q:'Quelle ville est la patrie des papillotes en chocolat ?', a:['Lille', 'Bayonne', 'Strasbourg', 'Lyon'], c:3, x:'La légende parle d’un commis qui glissait des mots doux autour des bonbons.'}
  ]},
  {name:'Noël chez les autres', emoji:'🌍', qs:[
    {type:'qcm', q:'Au Japon, quel repas est devenu une tradition de Noël ?', a:['Des sushis dorés', 'Du poulet KFC', 'Une raclette', 'Des ramen rouges'], c:1, x:'Une campagne de pub de 1974. Il faut parfois réserver son seau des semaines avant.'},
    {type:'qcm', q:'En Catalogne, que font les enfants à une bûche pour avoir des cadeaux ?', a:['Ils la peignent en or', 'Ils lui écrivent', 'Ils la tapent à coups de bâton', 'Ils dorment dessus'], c:2, x:'C’est le « Caga Tió » : la bûche est censée… faire caca des cadeaux.'},
    {type:'qcm', q:'En Islande, le Chat de Noël dévore ceux qui n’ont pas reçu…', a:['De vêtements neufs', 'De chocolat', 'De carte de vœux', 'De chaton'], c:0, x:'Un bon argument pour les chaussettes sous le sapin.'},
    {type:'qcm', q:'En Ukraine, quelle décoration de sapin porte bonheur ?', a:['Un cornichon', 'Une chaussette trouée', 'Une toile d’araignée', 'Une patate'], c:2, x:'Dans la légende, des araignées décorent le sapin d’une famille pauvre et leurs fils deviennent de l’or.'},
    {type:'qcm', q:'À Gävle, en Suède, quel animal géant en paille finit souvent brûlé ?', a:['Un bouc', 'Un ours', 'Un élan', 'Un cygne'], c:0, x:'Le bouc de Gävle est dressé chaque année depuis 1966, et vandalisé une fois sur deux ou presque.'}
  ]},
  {name:'Au pif !', emoji:'🔢', qs:[
    {type:'nombre', q:'Dans la chanson des « douze jours de Noël », combien de cadeaux reçoit-on en tout ?', v:364, x:'Un de moins que de jours dans l’année.'},
    {type:'nombre', q:'En quelle année est sortie « All I Want for Christmas Is You » de Mariah Carey ?', v:1994, x:'Elle n’est devenue n° 1 aux États-Unis qu’en 2019.'},
    {type:'nombre', q:'Combien de kilomètres séparent Paris du pôle Nord, à vol de renne ?', v:4575, x:'Environ 4 575 km en ligne droite.'},
    {type:'nombre', q:'En quelle année « Maman, j’ai raté l’avion » est-il sorti au cinéma aux États-Unis ?', v:1990}
  ]},
  {name:'Spécial famille', emoji:'👨‍👩‍👧‍👦', hint:'Ajoute ici tes questions sur la famille (photos possibles). Tant que la manche est vide, elle est sautée.', qs:[]},
  {name:'La finale', emoji:'🌟', double:true, qs:[
    {type:'qcm', q:'Quelle ville française se surnomme « Capitale de Noël » ?', a:['Colmar', 'Strasbourg', 'Metz', 'Reims'], c:1},
    {type:'qcm', q:'Qui a été couronné empereur un 25 décembre ?', a:['Napoléon', 'Clovis', 'Charlemagne', 'Jules César'], c:2, x:'À Rome, le jour de Noël de l’an 800.'},
    {type:'qcm', q:'Qui a inventé le vieux radin Scrooge, dans « Un chant de Noël » ?', a:['Charles Dickens', 'Victor Hugo', 'Roald Dahl', 'Hans Christian Andersen'], c:0, x:'Le livre est paru en 1843.'},
    {type:'qcm', q:'Qui a composé le ballet « Casse-Noisette » ?', a:['Mozart', 'Tchaïkovski', 'Vivaldi', 'Ravel'], c:1},
    {type:'qcm', q:'« God jul ! » : dans quelle langue vient-on de te souhaiter Joyeux Noël ?', a:['En finnois', 'En hongrois', 'En polonais', 'En suédois'], c:3, x:'Ça marche aussi en norvégien.'}
  ]}
];
