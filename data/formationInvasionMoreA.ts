import type { FormationQuestion } from "@/data/formationInvasion";
import { tieredQuestion as t } from "@/data/formationInvasionPlayerBuilder";

export const MORE_QUESTIONS_A: Record<string, FormationQuestion[]> = {
  neuer: [
    t("easy", "Which Gelsenkirchen club did Manuel Neuer join as a boy and start his professional career with?", ["Schalke 04", "Schalke", "FC Schalke"], [
      "Royal Blues from the Ruhr area.",
      "Their home ground is the Veltins-Arena.",
      "They share a fierce Ruhr derby with Borussia Dortmund.",
    ]),
    t("medium", "Which country beat Germany 2-1 in the Euro 2012 semi-final with Neuer in goal?", ["Italy", "Italia"], [
      "Mario Balotelli scored twice in the match.",
      "Their national team is nicknamed the Azzurri.",
      "Rome is its capital and Andrea Pirlo starred in midfield.",
    ]),
    t("medium", "Which Mexican club did Bayern Munich beat 1-0 in the 2020 Club World Cup final in Qatar?", ["Tigres UANL", "Tigres", "UANL"], [
      "A club from the Mexican city of Monterrey.",
      "Their badge shows a big cat and French striker Andre-Pierre Gignac starred for them.",
      "They are the Liga MX side from Nuevo Leon in yellow and blue.",
    ]),
    t("hard", "Which Spanish giants did Neuer's Bayern knock out on penalties in the 2012 Champions League semi-final?", ["Real Madrid", "Real", "Madrid"], [
      "Sergio Ramos skied his spot-kick in the shootout.",
      "Neuer saved penalties from Kaka and Xabi Alonso.",
      "Los Blancos, who play at the Bernabeu.",
    ]),
  ],
  buffon: [
    t("easy", "Which country hosted the 2006 World Cup that Buffon won with Italy?", ["Germany", "Deutschland"], [
      "The final was played in Berlin.",
      "Its team is known as Die Mannschaft.",
      "A European nation whose capital is Berlin and whose league is the Bundesliga.",
    ]),
    t("medium", "Which Scandinavian nation eliminated Italy in the 2017 World Cup playoff, Buffon's final Italy match?", ["Sweden", "Sverige"], [
      "A two-legged playoff in November 2017 decided it.",
      "The first leg was played in Stockholm.",
      "Its flag is blue with a yellow cross and its team wears yellow.",
    ]),
    t("medium", "Which Italy captain finished ahead of Buffon to win the 2006 Ballon d'Or?", ["Fabio Cannavaro", "Cannavaro"], [
      "A centre-back who later played for Real Madrid.",
      "He lifted the World Cup trophy in Berlin in 2006.",
      "Nicknamed the Wall of Berlin, he was born in Naples.",
    ]),
    t("hard", "Which Turin stadium opened in 2011 and hosted Buffon's club home games for a decade?", ["Allianz Stadium", "Juventus Stadium"], [
      "Opened in September 2011 on the site of the old Delle Alpi.",
      "A modern ground with no running track, built for its club.",
      "Its current name comes from a German insurance sponsor.",
    ]),
  ],
  casillas: [
    t("easy", "Which Austrian capital hosted the Euro 2008 final in which Casillas lifted the trophy as Spain captain?", ["Vienna", "Wien"], [
      "The final was played at the Ernst Happel Stadium.",
      "A city on the Danube known for waltzes and Sachertorte.",
      "The capital of Austria.",
    ]),
    t("medium", "Which country did Spain beat 1-0 in the 2010 World Cup semi-final, Puyol heading the winner?", ["Germany", "Deutschland"], [
      "The match was played in Durban.",
      "Joachim Low coached them.",
      "Berlin is its capital and its team is called Die Mannschaft.",
    ]),
    t("medium", "Which Portuguese manager dropped Casillas for Diego Lopez at Real Madrid in 2013?", ["Jose Mourinho", "Mourinho"], [
      "He had previously won a Treble with Inter.",
      "Known as The Special One.",
      "A former Chelsea manager who later coached Manchester United.",
    ]),
    t("hard", "Which Basque coach managed Casillas at Porto and later took charge of Spain and Real Madrid?", ["Julen Lopetegui", "Lopetegui"], [
      "A former goalkeeper himself.",
      "He was sacked by Spain on the eve of the 2018 World Cup.",
      "He took over Real Madrid directly after leaving the Spain job.",
    ]),
  ],
  cech: [
    t("easy", "Which Merseyside club did Chelsea beat 2-1 in the 2012 FA Cup final with Cech in goal?", ["Liverpool"], [
      "Andy Carroll scored their consolation goal.",
      "Kenny Dalglish managed them that season.",
      "They play in red at Anfield.",
    ]),
    t("medium", "Which country beat Cech's Czech Republic 1-0 in the Euro 2012 quarter-final in Warsaw?", ["Portugal"], [
      "A header from Cristiano Ronaldo decided the match.",
      "Paulo Bento was their coach.",
      "Lisbon is its capital.",
    ]),
    t("medium", "Which French manager signed Cech for Arsenal from Chelsea in 2015?", ["Arsene Wenger", "Wenger"], [
      "He managed Arsenal for 22 years until 2018.",
      "He led the Invincibles to an unbeaten league season.",
      "Nicknamed Le Professeur.",
    ]),
    t("hard", "Which English ice hockey club did Cech join as a goaltender in 2020?", ["Guildford Phoenix", "Guildford"], [
      "He swapped football gloves for goaltending pads.",
      "A club based in Surrey's county town.",
      "Named after a mythical bird that rises from the ashes.",
    ]),
  ],
  muslera: [
    t("easy", "Which European country beat Muslera's Uruguay 3-2 in the 2010 World Cup semi-final?", ["Netherlands", "Holland"], [
      "Wesley Sneijder scored in a match played in South Africa.",
      "Giovanni van Bronckhorst opened the scoring with a long-range strike.",
      "Orange shirts and Amsterdam as its capital.",
    ]),
    t("medium", "Which country beat Uruguay 2-0 in the 2018 World Cup quarter-final, helped by an error from Muslera?", ["France"], [
      "Antoine Griezmann scored a long-range shot Muslera let slip.",
      "The match was played in Nizhny Novgorod.",
      "Les Bleus, with Paris as their capital.",
    ]),
    t("medium", "Which long-serving Turkish manager led Galatasaray to the 2012 and 2013 league titles with Muslera in goal?", ["Fatih Terim", "Terim"], [
      "Nicknamed Imparator, the Emperor.",
      "He had earlier managed Fiorentina and AC Milan.",
      "He won the 2000 UEFA Cup as a Galatasaray coach.",
    ]),
    t("hard", "Which South African city hosted Uruguay's 2010 World Cup semi-final defeat?", ["Cape Town"], [
      "Home to Table Mountain.",
      "The stadium is located in the Green Point district.",
      "South Africa's legislative capital on the Atlantic coast.",
    ]),
  ],
  navas: [
    t("easy", "Which city rival did Navas's Real Madrid beat on penalties in the 2016 Champions League final in Milan?", ["Atletico Madrid", "Atletico", "Atleti"], [
      "Diego Simeone was their coach.",
      "They had also lost the 2014 final to the same opponents.",
      "Red-and-white striped shirts and the Metropolitano stadium.",
    ]),
    t("medium", "Which English club did Navas's Real Madrid beat 3-1 in the 2018 Champions League final in Kyiv?", ["Liverpool"], [
      "Mohamed Salah left the pitch injured in the first half.",
      "Gareth Bale scored a bicycle kick off the bench.",
      "Jurgen Klopp's side from Anfield.",
    ]),
    t("medium", "Which Italian club lost 4-1 to Navas's Real Madrid in the 2017 Champions League final in Cardiff?", ["Juventus", "Juve"], [
      "Cristiano Ronaldo scored twice in the second half.",
      "Massimiliano Allegri was their coach.",
      "Black-and-white stripes, nicknamed the Old Lady.",
    ]),
    t("hard", "Which Colombian coach led Costa Rica to the 2014 World Cup quarter-finals?", ["Jorge Luis Pinto", "Pinto"], [
      "He guided Costa Rica through a group containing three former champions.",
      "He later coached Honduras.",
      "His first names are Jorge Luis.",
    ]),
  ],
  ederson: [
    t("easy", "Which Manchester rival did City beat 2-1 in the 2023 FA Cup final at Wembley with Ederson in goal?", ["Manchester United", "Man United", "Man Utd"], [
      "Ilkay Gundogan scored twice, including the fastest goal in an FA Cup final.",
      "Erik ten Hag was their manager.",
      "The Red Devils.",
    ]),
    t("medium", "Which manager selected Ederson in Brazil's 2018 World Cup squad?", ["Tite", "Adenor Bacchi"], [
      "A former Corinthians boss.",
      "He succeeded Dunga as Brazil coach in 2016.",
      "He led Brazil to the 2019 Copa America title.",
    ]),
    t("medium", "Which Turkish club did Ederson join from Manchester City in 2025?", ["Fenerbahce", "Fener"], [
      "An Istanbul club that plays in the Super Lig.",
      "They play in yellow and navy at the Sukru Saracoglu Stadium.",
      "Rivals of Galatasaray in the Intercontinental Derby.",
    ]),
    t("hard", "Which city hosted the 2023 Champions League final won by Ederson's City?", ["Istanbul"], [
      "A city that straddles two continents.",
      "The final was played at the Ataturk Olympic Stadium.",
      "Home of the Hagia Sophia and the Bosphorus.",
    ]),
  ],
  ramos: [
    t("easy", "Which competition did Ramos win with Spain in 2008 and 2012?", ["European Championship", "Euro", "Euros", "UEFA European Championship"], [
      "Spain also won the World Cup between those two triumphs.",
      "Played every four years among nations of the continent.",
      "Its trophy is named after Henri Delaunay.",
    ]),
    t("medium", "Which Portuguese manager won La Liga with Ramos's Real Madrid in 2011/12 on a record 100 points?", ["Jose Mourinho", "Mourinho"], [
      "He broke Barcelona's dominance in the league.",
      "Known as The Special One.",
      "Previously won the Champions League with Porto and Inter.",
    ]),
    t("medium", "Which Egyptian forward went off injured after a challenge with Ramos in the 2018 Champions League final?", ["Mohamed Salah", "Salah", "Mo Salah"], [
      "He played for Liverpool.",
      "He won the Premier League Golden Boot with 32 goals in 2017/18.",
      "Known as the Egyptian King.",
    ]),
    t("hard", "Which Mexican club did Ramos join in 2025 after leaving Sevilla?", ["Monterrey", "CF Monterrey", "Rayados"], [
      "A Liga MX side from northern Mexico.",
      "Its stadium is nicknamed the Steel Giant.",
      "Striped blue-and-white shirts earned its nickname.",
    ]),
  ],
  pique: [
    t("easy", "Which Colombian singer was Pique's long-term partner and the mother of his two sons?", ["Shakira"], [
      "She sang the official anthem of the 2010 World Cup.",
      "Her hits include Hips Don't Lie and Waka Waka.",
      "A pop star born in Barranquilla.",
    ]),
    t("medium", "Which international men's team tennis competition was reshaped by Pique's company Kosmos in 2019?", ["Davis Cup"], [
      "Contested between nations in ties since 1900.",
      "Its new format is played as a finals event with a group stage.",
      "Named after its founding American donor Dwight.",
    ]),
    t("medium", "Which Argentine side did Barcelona beat 2-1 after extra time in the 2009 Club World Cup final?", ["Estudiantes de La Plata", "Estudiantes"], [
      "The final was played in Abu Dhabi in December 2009.",
      "Lionel Messi scored the winner with his chest.",
      "A club from the city of La Plata.",
    ]),
    t("hard", "Which team from a tiny Pyrenean principality did Pique's Kosmos buy in 2018?", ["FC Andorra", "Andorra"], [
      "A club between Spain and France.",
      "It plays in the Spanish league pyramid despite not being in Spain.",
      "Pique serves as its president and it reached Spain's second tier in 2023.",
    ]),
  ],
  silva: [
    t("easy", "Which country beat Brazil 7-1 in the 2014 World Cup semi-final while Thiago Silva was suspended?", ["Germany", "Deutschland"], [
      "The match was played in Belo Horizonte.",
      "Miroslav Klose scored his record 16th World Cup goal in it.",
      "Thomas Muller and Toni Kroos were among the scorers.",
    ]),
    t("medium", "Which country did Brazil beat 3-0 in the 2013 Confederations Cup final at the Maracana?", ["Spain", "Espana"], [
      "They were reigning world and European champions.",
      "Fred scored twice and Neymar once.",
      "Their national team is called La Roja.",
    ]),
    t("medium", "Which Chelsea legend signed Thiago Silva as manager in 2020?", ["Frank Lampard", "Lampard"], [
      "Chelsea's record goalscorer.",
      "He played midfield alongside Steven Gerrard for England.",
      "He was replaced by Thomas Tuchel in January 2021.",
    ]),
    t("hard", "Which Caxias do Sul club did Thiago Silva play for in 2004 before moving to Russia?", ["Juventude", "EC Juventude"], [
      "A club from Rio Grande do Sul.",
      "Based in the serra gaucha city of Caxias do Sul.",
      "Its name is the Portuguese word for youth.",
    ]),
  ],
  marquinhos: [
    t("easy", "Which Brazilian forward joined Marquinhos at PSG from Barcelona in 2017 for a world-record fee?", ["Neymar", "Neymar Jr"], [
      "He wore the number 10 for Brazil.",
      "He began his career at Santos.",
      "Brazil's all-time record goalscorer.",
    ]),
    t("medium", "Which Spanish coach led PSG to the 2025 treble with Marquinhos as captain?", ["Luis Enrique"], [
      "He previously won a treble with Barcelona in 2015.",
      "He coached Spain at the 2022 World Cup.",
      "Hired by PSG in 2023.",
    ]),
    t("medium", "Which French World Cup winner coached PSG when Marquinhos arrived in 2013?", ["Laurent Blanc", "Blanc"], [
      "He won the 1998 World Cup as a player.",
      "Nicknamed Le President.",
      "He once played for Manchester United.",
    ]),
    t("hard", "Which Bavarian city hosted PSG's 5-0 Champions League final win in 2025?", ["Munich", "Munchen", "Muenchen"], [
      "The final was played at the Allianz Arena.",
      "Famous for Oktoberfest.",
      "Capital of Bavaria and home of Bayern.",
    ]),
  ],
  hummels: [
    t("easy", "Which Rio stadium hosted Germany's 2014 World Cup final win with Hummels in defence?", ["Maracana", "Estadio do Maracana"], [
      "A legendary stadium in Rio de Janeiro.",
      "Brazil lost the 1950 decider here.",
      "Its name comes from a parrot-like bird.",
    ]),
    t("medium", "Which club did Hummels's Dortmund beat 5-2 in the 2012 German Cup final in Berlin?", ["Bayern Munich", "Bayern", "FC Bayern"], [
      "Robert Lewandowski scored a hat-trick.",
      "Dortmund's great Bavarian rivals.",
      "Record German champions.",
    ]),
    t("medium", "Which country eliminated Germany 2-0 in the Euro 2020 last 16 at Wembley with Hummels in the side?", ["England"], [
      "Raheem Sterling and Harry Kane scored.",
      "Gareth Southgate was their manager.",
      "The Three Lions.",
    ]),
    t("hard", "In which North Rhine-Westphalia town near Cologne was Hummels born?", ["Bergisch Gladbach"], [
      "A town east of Cologne.",
      "Not to be confused with a Bundesliga club's city of Monchengladbach.",
      "It lies in the Rheinisch-Bergischer Kreis.",
    ]),
  ],
  boateng: [
    t("easy", "Which South American side did Germany beat 1-0 after extra time in the 2014 World Cup final?", ["Argentina"], [
      "Lionel Messi captained them in the final.",
      "Mario Gotze scored the winner in the 113th minute.",
      "Their team is nicknamed La Albiceleste.",
    ]),
    t("medium", "Which London club did Boateng join from Hertha Berlin in 2007?", ["Tottenham Hotspur", "Tottenham", "Spurs"], [
      "A club from north London.",
      "They played at White Hart Lane back then.",
      "Nicknamed the Lilywhites.",
    ]),
    t("medium", "Which Moroccan club did Bayern beat 2-0 in the 2013 Club World Cup final in Marrakesh?", ["Raja Casablanca", "Raja"], [
      "They had beaten Atletico Mineiro in the semi-final.",
      "Their nickname is the Green Eagles.",
      "A club from Morocco's biggest city.",
    ]),
    t("hard", "Which Berlin club did Boateng play for as a youth before joining Hertha?", ["Tennis Borussia Berlin", "Tennis Borussia", "TeBe"], [
      "A club from the German capital.",
      "It plays in purple and white.",
      "Its name begins with a racket sport and a Latin name for Prussia.",
    ]),
  ],
  pepe: [
    t("easy", "Which superstar teammate shared the Real Madrid and Portugal defence line with Pepe?", ["Cristiano Ronaldo", "Ronaldo", "CR7"], [
      "A teammate for both club and country.",
      "A five-time Ballon d'Or winner born in Funchal.",
      "Portugal's captain and record goalscorer.",
    ]),
    t("medium", "Which South American side knocked Portugal out of the 2018 World Cup last 16, Cavani scoring twice?", ["Uruguay"], [
      "The match was played in Sochi.",
      "Edinson Cavani scored both goals.",
      "Montevideo is its capital.",
    ]),
    t("medium", "Which Portuguese capital hosted Real Madrid's 2014 Champions League final win with Pepe in defence?", ["Lisbon", "Lisboa"], [
      "The final was played at the Estadio da Luz.",
      "A city on the River Tagus.",
      "The capital of Pepe's adopted country.",
    ]),
    t("hard", "Which country beat Portugal 5-3 on penalties in the Euro 2024 quarter-final in Hamburg?", ["France"], [
      "The match finished 0-0 after extra time.",
      "Didier Deschamps was their coach.",
      "Les Bleus.",
    ]),
  ],
  lugano: [
    t("easy", "Which Uruguay forward handled the ball on the line against Ghana in the 2010 World Cup quarter-final?", ["Luis Suarez", "Suarez"], [
      "He was sent off for the handball.",
      "He played for Ajax at the time.",
      "Later a Barcelona striker.",
    ]),
    t("medium", "Which Brazilian club did Sao Paulo beat in the 2005 Copa Libertadores final that Lugano helped win?", ["Atletico Paranaense", "Athletico Paranaense", "Athletico", "Atletico-PR"], [
      "A club from the city of Curitiba.",
      "Their nickname is the Hurricane.",
      "They play in red and black.",
    ]),
    t("medium", "Which European side eliminated Lugano's Uruguay in the 2010 World Cup semi-final?", ["Netherlands", "Holland"], [
      "Wesley Sneijder and Arjen Robben were their stars.",
      "The match finished 3-2.",
      "They play in orange.",
    ]),
    t("hard", "Which Brazilian playmaker was Fenerbahce's captain-icon alongside Lugano?", ["Alex de Souza", "Alex"], [
      "A Brazilian number 10 who spent a decade at Fenerbahce.",
      "He previously starred for Palmeiras and Cruzeiro.",
      "His surname is the very common de Souza.",
    ]),
  ],
  chiellini: [
    t("easy", "In which Tuscan city famous for its leaning tower was Chiellini born?", ["Pisa"], [
      "A Tuscan city on the River Arno.",
      "Its Piazza dei Miracoli is a World Heritage Site.",
      "Famous worldwide for a tilting campanile.",
    ]),
    t("medium", "Which Spanish club beat Chiellini's Juventus 3-1 in the 2015 Champions League final in Berlin?", ["Barcelona", "Barca"], [
      "Their attack was Messi, Suarez and Neymar.",
      "Luis Enrique's side completed a treble that season.",
      "Catalan giants.",
    ]),
    t("medium", "Which Balkan nation's late goal in Palermo ended Italy's hopes of reaching the 2022 World Cup?", ["North Macedonia", "Macedonia"], [
      "Aleksandar Trajkovski scored in stoppage time.",
      "It was a playoff semi-final in March 2022.",
      "Skopje is its capital.",
    ]),
    t("hard", "Which university awarded Chiellini a master's degree in business administration in 2017?", ["University of Turin", "Turin University", "Universita di Torino"], [
      "An institution in his club's home city.",
      "Founded in 1404, one of Italy's oldest universities.",
      "Primo Levi studied chemistry there.",
    ]),
  ],
  alba: [
    t("easy", "Which Ukrainian capital hosted the Euro 2012 final in which Alba scored for Spain?", ["Kyiv", "Kiev"], [
      "The final was played at the Olympic Stadium.",
      "A capital city on the Dnipro River.",
      "The capital of Ukraine.",
    ]),
    t("medium", "Which German club hammered Alba's Barcelona 8-2 in the 2020 Champions League quarter-final in Lisbon?", ["Bayern Munich", "Bayern", "FC Bayern"], [
      "Thomas Muller scored and Philippe Coutinho struck twice from the bench.",
      "Hansi Flick was their coach.",
      "Record German champions.",
    ]),
    t("medium", "Which Basque club did Alba's Barcelona beat 3-1 in the 2015 Copa del Rey final at Camp Nou?", ["Athletic Bilbao", "Athletic Club", "Athletic"], [
      "Lionel Messi scored a dazzling solo goal.",
      "A club that only fields players with Basque links.",
      "Red-and-white striped shirts and San Mames stadium.",
    ]),
    t("hard", "Which Catalan city near Barcelona is Alba's birthplace?", ["L'Hospitalet de Llobregat", "Hospitalet de Llobregat", "L'Hospitalet", "Hospitalet"], [
      "A city that borders Barcelona.",
      "One of the most densely populated municipalities in Spain.",
      "Its name refers to a small hospital by the Llobregat river.",
    ]),
  ],
  evra: [
    t("easy", "Which host nation saw Evra's France crash out of the 2010 World Cup amid a training-ground strike?", ["South Africa"], [
      "The France squad refused to train in Knysna.",
      "Pretoria is its administrative capital.",
      "The Rainbow Nation hosted the first African World Cup.",
    ]),
    t("medium", "Which English club did Evra's Manchester United beat on penalties in the 2008 Champions League final in Moscow?", ["Chelsea"], [
      "Edwin van der Sar saved Nicolas Anelka's penalty.",
      "John Terry slipped taking his spot-kick.",
      "A west London club in blue.",
    ]),
    t("medium", "Which Uruguayan forward was banned for eight matches in 2011 for racially abusing Evra?", ["Luis Suarez", "Suarez"], [
      "He played for Liverpool at the time.",
      "A striker later signed by Barcelona in 2014.",
      "Known as El Pistolero.",
    ]),
    t("hard", "Which Portuguese club's fan did Evra kick during a November 2017 Europa League match for Marseille?", ["Vitoria Guimaraes", "Vitoria de Guimaraes", "Vitoria SC", "Guimaraes"], [
      "A northern Portuguese club.",
      "Its city is called the birthplace of the nation.",
      "They play at the Estadio D. Afonso Henriques.",
    ]),
  ],
  alaba: [
    t("easy", "Alaba's mother comes from which Asian country?", ["Philippines", "Filipino"], [
      "An archipelago in Southeast Asia.",
      "Made up of more than 7,000 islands.",
      "Its capital is Manila.",
    ]),
    t("medium", "Which Swiss coach led Austria to Euro 2016, with Alaba as the team's star?", ["Marcel Koller", "Koller"], [
      "He took charge of Austria in 2011.",
      "He led Austria through qualifying with nine wins from ten.",
      "He previously coached Bochum and Cologne.",
    ]),
    t("medium", "Which Spanish coach succeeded Jupp Heynckes at Bayern in 2013 and used Alaba at left-back and centre-back?", ["Pep Guardiola", "Guardiola", "Pep"], [
      "A former Barcelona boss.",
      "He won seven trophies at Bayern across three seasons.",
      "He later managed Manchester City.",
    ]),
    t("hard", "Which stadium hosted Alaba's Bayern victory over Dortmund in the 2013 Champions League final?", ["Wembley", "Wembley Stadium"], [
      "A London ground with a famous arch.",
      "Opened in 2007 on the site of an iconic older stadium.",
      "The home of the England national team.",
    ]),
  ],
  filipe: [
    t("easy", "Which city rival beat Filipe Luis's Atletico Madrid in the 2014 Champions League final in Lisbon?", ["Real Madrid", "Real"], [
      "Sergio Ramos equalised in stoppage time.",
      "They won 4-1 after extra time.",
      "Los Blancos.",
    ]),
    t("medium", "Which coach led Brazil to the 2019 Copa America title with Filipe Luis in the squad?", ["Tite", "Adenor Bacchi"], [
      "A former Corinthians boss.",
      "He took over Brazil in 2016.",
      "He led Brazil to the 2018 World Cup quarter-finals.",
    ]),
    t("medium", "Which Brazilian club did Flamengo beat 1-0 in the 2022 Libertadores final in Guayaquil?", ["Athletico Paranaense", "Atletico Paranaense", "Athletico", "Atletico-PR"], [
      "Gabigol scored the only goal.",
      "A club from the city of Curitiba.",
      "Their nickname is the Hurricane.",
    ]),
    t("hard", "In which Santa Catarina city was Filipe Luis born?", ["Jaragua do Sul"], [
      "A city in southern Brazil.",
      "Home of the industrial firm WEG.",
      "Located in the north of Santa Catarina near Joinville.",
    ]),
  ],
  telles: [
    t("easy", "Which Manchester stadium hosted Alex Telles's home games for United?", ["Old Trafford"], [
      "A ground in a Greater Manchester borough.",
      "Nicknamed the Theatre of Dreams.",
      "It contains the Sir Alex Ferguson Stand.",
    ]),
    t("medium", "Which Spanish club beat Manchester United on penalties in the 2021 Europa League final in Gdansk?", ["Villarreal", "Villarreal CF"], [
      "A club from a small town near Castellon.",
      "Unai Emery was their coach.",
      "Nicknamed the Yellow Submarine.",
    ]),
    t("medium", "Which Basque coach led Sevilla to the 2023 Europa League title during Telles's loan spell?", ["Jose Luis Mendilibar", "Mendilibar"], [
      "He replaced Jorge Sampaoli in March 2023.",
      "He had previously managed Eibar.",
      "A veteran coach from the Basque Country.",
    ]),
    t("hard", "Which German interim manager took over Manchester United in late 2021 with Telles in the squad?", ["Ralf Rangnick", "Rangnick"], [
      "Often called the Godfather of Gegenpressing.",
      "A founding figure of Red Bull's football projects.",
      "He served until the end of the 2021/22 season.",
    ]),
  ],
  lahm: [
    t("easy", "Which Bundesliga rival did Lahm's Bayern beat 2-1 in the 2013 Champions League final at Wembley?", ["Borussia Dortmund", "Dortmund", "BVB"], [
      "Arjen Robben scored the late winner.",
      "A black-and-yellow club.",
      "Their stadium is Signal Iduna Park.",
    ]),
    t("medium", "Which former striker was Germany's coach when Lahm made his debut in 2004?", ["Rudi Voller", "Voller"], [
      "A World Cup winner as a player in 1990.",
      "He played for Roma and Marseille.",
      "He later became sporting director of Bayer Leverkusen.",
    ]),
    t("medium", "Which country beat Germany in the 2010 World Cup semi-final with Lahm as captain?", ["Spain", "Espana"], [
      "Carles Puyol headed the only goal.",
      "The match was played in Durban.",
      "La Roja.",
    ]),
    t("hard", "Which small Munich club did Lahm play for as a boy before joining Bayern at age 11?", ["FT Gern", "FT Munchen Gern"], [
      "A neighbourhood club in a western Munich borough.",
      "It sits in the Neuhausen-Nymphenburg district.",
      "Lahm left it for Bayern's youth teams in 1995.",
    ]),
  ],
  walker: [
    t("easy", "Which North London ground was Tottenham's home when Walker joined in 2009?", ["White Hart Lane"], [
      "It was demolished in 2017.",
      "A new stadium was built on the same site.",
      "Spurs' home from 1899 until 2017.",
    ]),
    t("medium", "Which country beat Walker's England in the 2018 World Cup semi-final in Moscow?", ["Croatia", "Hrvatska"], [
      "Mario Mandzukic scored the extra-time winner.",
      "Luka Modric led their midfield.",
      "Zagreb is its capital.",
    ]),
    t("medium", "Which country beat Walker's England 2-1 in the 2022 World Cup quarter-final?", ["France"], [
      "Harry Kane missed a late penalty.",
      "Olivier Giroud scored the winner.",
      "Les Bleus.",
    ]),
    t("hard", "Which manager signed Walker for Tottenham in 2009?", ["Harry Redknapp", "Redknapp"], [
      "He also managed Portsmouth and West Ham.",
      "He won the FA Cup with Portsmouth in 2008.",
      "Uncle of Frank Lampard.",
    ]),
  ],
  alves: [
    t("easy", "Which Brazilian forward partnered Alves at Barcelona and later at PSG?", ["Neymar", "Neymar Jr"], [
      "A teammate in Barcelona's MSN attack.",
      "He left for PSG in 2017 in a record transfer.",
      "Brazil's all-time top scorer.",
    ]),
    t("medium", "Who coached Barcelona to the 2009 treble in Alves's first season?", ["Pep Guardiola", "Guardiola", "Pep"], [
      "A former Barcelona midfielder turned manager.",
      "He won six trophies in 2009.",
      "He later managed Bayern and Manchester City.",
    ]),
    t("medium", "Which English club did Alves's Barcelona beat 3-1 in the 2011 Champions League final at Wembley?", ["Manchester United", "Man United", "Man Utd"], [
      "Wayne Rooney scored their goal.",
      "Sir Alex Ferguson was their manager.",
      "The Red Devils.",
    ]),
    t("hard", "Which Italian coach managed Alves during his one season at Juventus in 2016/17?", ["Massimiliano Allegri", "Allegri"], [
      "He led his club to the 2017 Champions League final.",
      "He won Serie A with AC Milan in 2011.",
      "Nicknamed Acciughina, little anchovy.",
    ]),
  ],
  zanetti: [
    t("easy", "Which Milan stadium hosted Zanetti's home games for Inter?", ["San Siro", "Giuseppe Meazza", "Stadio Giuseppe Meazza", "Meazza"], [
      "A stadium in the north-west of Milan shared by two clubs.",
      "Its official name honours a 1930s Inter striker who won two World Cups.",
      "Its popular name comes from the district it sits in.",
    ]),
    t("medium", "Which German club did Zanetti's Inter beat 2-0 in the 2010 Champions League final?", ["Bayern Munich", "Bayern", "FC Bayern"], [
      "Diego Milito scored both goals.",
      "Louis van Gaal was their coach.",
      "Record German champions.",
    ]),
    t("medium", "Which Spanish club did Inter eliminate in the 2010 Champions League semi-final?", ["Barcelona", "Barca"], [
      "They were the defending champions under Pep Guardiola.",
      "Lionel Messi and Xavi were in their side.",
      "Catalan giants who play at Camp Nou.",
    ]),
    t("hard", "Which stadium hosted Inter's 2010 Champions League final win with Zanetti as captain?", ["Santiago Bernabeu", "Bernabeu", "Estadio Santiago Bernabeu"], [
      "Home ground of Los Blancos.",
      "Named after a former club president.",
      "Located on Paseo de la Castellana.",
    ]),
  ],
  hakimi: [
    t("easy", "Which Madrid giants' academy did Hakimi come through before his loan to Dortmund?", ["Real Madrid", "Real"], [
      "A club that plays at the Santiago Bernabeu.",
      "They won the Champions League in 2018 while he was in their squad.",
      "Los Blancos in all-white.",
    ]),
    t("medium", "Which Italian club did Hakimi's PSG beat 5-0 in the 2025 Champions League final?", ["Inter Milan", "Inter", "Internazionale"], [
      "Hakimi's former club.",
      "Simone Inzaghi was their coach.",
      "The Nerazzurri in blue and black stripes.",
    ]),
    t("medium", "Which side beat Morocco 2-1 in the 2022 World Cup third-place play-off?", ["Croatia", "Hrvatska"], [
      "Josko Gvardiol scored a header.",
      "The match was played at the Khalifa International Stadium.",
      "Luka Modric's team.",
    ]),
    t("hard", "Which goalkeeper saved two penalties as Morocco beat Spain in the 2022 World Cup shootout?", ["Yassine Bounou", "Bounou", "Bono"], [
      "A Moroccan who played for Sevilla.",
      "He was born in Canada.",
      "He saved from Carlos Soler and Sergio Busquets.",
    ]),
  ],
  gonul: [
    t("easy", "Which Istanbul stadium is the home of Fenerbahce, where Gonul played?", ["Sukru Saracoglu", "Sukru Saracoglu Stadium"], [
      "A ground on Istanbul's Asian shore.",
      "Named after a 1940s Turkish prime minister.",
      "Located in the Kadikoy district.",
    ]),
    t("medium", "Which Istanbul stadium did Besiktas move into in 2016, becoming Gonul's home ground?", ["Vodafone Park", "Tupras Stadium", "Besiktas Park"], [
      "A Bosphorus-side stadium opened in 2016.",
      "It replaced the old Inonu Stadium.",
      "Its naming rights passed to a refinery company in 2018.",
    ]),
    t("medium", "Which veteran manager led Turkey at Euro 2016, with Gonul in the squad?", ["Fatih Terim", "Terim"], [
      "Nicknamed Imparator, the Emperor.",
      "He won the UEFA Cup with Galatasaray in 2000.",
      "He had also managed Fiorentina and AC Milan.",
    ]),
    t("hard", "Which country beat Gonul's Turkey 1-0 in their Euro 2016 opener in Paris?", ["Croatia", "Hrvatska"], [
      "Luka Modric scored a volley.",
      "The match was played at the Parc des Princes.",
      "Zagreb is its capital.",
    ]),
  ],
  xavi: [
    t("easy", "Which Argentine superstar starred alongside Xavi in midfield and attack at Barcelona?", ["Lionel Messi", "Messi", "Leo Messi"], [
      "A forward born in Rosario.",
      "He holds the record for Ballon d'Or wins.",
      "He captained Argentina to the 2022 World Cup.",
    ]),
    t("medium", "Which coach led Spain to Euro 2008 with Xavi as the tournament's best player?", ["Luis Aragones", "Aragones"], [
      "A Madrid-born veteran of the dugout.",
      "He ended Spain's 44-year wait for a major trophy.",
      "He had earlier managed Barcelona and Valencia.",
    ]),
    t("medium", "Which Alpine country stunned Spain 1-0 in the 2010 World Cup opener?", ["Switzerland", "Swiss", "Suisse"], [
      "Gelson Fernandes scored in Durban.",
      "A neutral country famed for banks and chocolate.",
      "Bern is its capital.",
    ]),
    t("hard", "In which Catalan city near Barcelona was Xavi born?", ["Terrassa", "Tarrasa"], [
      "An industrial city in Catalonia north-west of Barcelona.",
      "Known for its textile history and Vallès Occidental location.",
      "Home to the Roman-era Egara churches.",
    ]),
  ],
  iniesta: [
    t("easy", "Which Barcelona stadium was Iniesta's home ground for his entire Barcelona career?", ["Camp Nou", "Nou Camp", "Spotify Camp Nou"], [
      "A stadium in the Catalan capital.",
      "Europe's biggest club ground.",
      "Its name means new field in Catalan.",
    ]),
    t("medium", "Which Italian club did Iniesta's Barcelona beat 3-1 in the 2015 Champions League final in Berlin?", ["Juventus", "Juve"], [
      "Massimiliano Allegri was their coach.",
      "Andrea Pirlo and Carlos Tevez played for them.",
      "Black-and-white stripes from Turin.",
    ]),
    t("medium", "Which city hosted Barcelona's 2009 Champions League final win over Manchester United?", ["Rome", "Roma"], [
      "The final was played at the Stadio Olimpico.",
      "Known as the Eternal City.",
      "A capital on the Tiber.",
    ]),
    t("hard", "In which small Castilla-La Mancha village in Albacete province was Iniesta born?", ["Fuentealbilla"], [
      "A village in the province of Albacete.",
      "His family winery is based there.",
      "Its inhabitants number only a couple of thousand.",
    ]),
  ],
  pirlo: [
    t("easy", "Which club did Pirlo coach in 2020/21, winning the Coppa Italia and Supercoppa?", ["Juventus", "Juve"], [
      "He had played for them for four seasons.",
      "They beat Atalanta in the 2021 Coppa Italia final.",
      "Black-and-white stripes.",
    ]),
    t("medium", "Which city hosted the 2006 World Cup final in which Pirlo started for Italy?", ["Berlin"], [
      "Home to the Brandenburg Gate.",
      "The final was played at the Olympiastadion.",
      "Capital of Germany.",
    ]),
    t("medium", "Which English side beat Pirlo's AC Milan on penalties in the 2005 Champions League final in Istanbul?", ["Liverpool"], [
      "They came back from 3-0 down at half-time.",
      "Steven Gerrard captained them.",
      "Jerzy Dudek's saves won the shootout.",
    ]),
    t("hard", "In which small Lombardy town near Brescia was Pirlo born?", ["Flero"], [
      "A comune in the province of Brescia.",
      "A small town just south of Brescia.",
      "Pirlo grew up playing for Brescia's youth teams after being born here.",
    ]),
  ],
  kimmich: [
    t("easy", "Which Munich stadium is the home ground of Kimmich's club?", ["Allianz Arena"], [
      "A stadium in north Munich.",
      "Its outer shell glows red, white or blue.",
      "Opened in 2005 ahead of the 2006 World Cup.",
    ]),
    t("medium", "Which coach took over Germany in 2023 and led them as hosts at Euro 2024?", ["Julian Nagelsmann", "Nagelsmann"], [
      "He became the Bundesliga's youngest manager at Hoffenheim.",
      "He previously coached RB Leipzig and Bayern.",
      "He replaced Hansi Flick as Germany boss.",
    ]),
    t("medium", "Which country eliminated Germany from Euro 2024 in a quarter-final in Stuttgart?", ["Spain", "Espana"], [
      "Mikel Merino scored a 119th-minute header.",
      "Lamine Yamal and Dani Olmo were their young stars.",
      "La Roja, who went on to win the tournament.",
    ]),
    t("hard", "In which Baden-Wurttemberg town was Kimmich born?", ["Rottweil"], [
      "A town in south-west Germany.",
      "Famous for a breed of dog named after it.",
      "Its Fasnet carnival tradition is well known.",
    ]),
  ],
  kroos: [
    t("easy", "In which tournament did Kroos play his final match for Germany in 2024?", ["Euro 2024", "Euro", "Euros", "European Championship"], [
      "A continental tournament hosted by his own country.",
      "Germany were knocked out by Spain in the quarter-finals.",
      "It was won by Spain in Berlin.",
    ]),
    t("medium", "Which London stadium hosted the 2024 Champions League final, Kroos's last match for Real Madrid?", ["Wembley", "Wembley Stadium"], [
      "A stadium with a famous steel arch.",
      "Opened in 2007 on the site of an older stadium.",
      "Home of the England team and the FA Cup final.",
    ]),
    t("medium", "Which North American country shocked Germany 1-0 in their 2018 World Cup opener in Moscow?", ["Mexico"], [
      "Hirving Lozano scored the only goal.",
      "The match was played at the Luzhniki Stadium.",
      "El Tri.",
    ]),
    t("hard", "Which Argentine side did Real Madrid beat 2-0 in the 2014 Club World Cup final in Marrakesh?", ["San Lorenzo", "San Lorenzo de Almagro"], [
      "Pope Francis supports this club.",
      "A club from Buenos Aires's Boedo neighbourhood.",
      "They had won the Copa Libertadores earlier in 2014.",
    ]),
  ],
};
