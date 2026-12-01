import type { FormationQuestion } from "@/data/formationInvasion";
import { tieredQuestion as q } from "@/data/formationInvasionPlayerBuilder";

export const MORE_QUESTIONS_D: Record<string, FormationQuestion[]> = {
  kaka: [
    q("easy", "Which planned capital city is the Brazilian hometown area where Kaka was born?", ["Brasilia"], ["Not Rio or Sao Paulo", "A modernist city built in the 1950s and 1960s", "The capital of his country, designed by Lucio Costa and Oscar Niemeyer"]),
    q("medium", "Which Chilean coach managed Kaka during his first season at Real Madrid in 2009-10?", ["Manuel Pellegrini", "Pellegrini"], ["He later won a league title in England", "He also managed Villarreal and Malaga", "A Chilean engineer-turned-coach who led Manchester City to the 2014 Premier League"]),
    q("medium", "In 2009 Kaka helped Brazil come from 2-0 down to beat the USA 3-2 in the final of which tournament in South Africa?", ["Confederations Cup", "FIFA Confederations Cup"], ["It is played the year before a World Cup", "Held in the host nation as a dress rehearsal", "Eight national teams, winners of each continental championship plus hosts and world champions"]),
    q("hard", "Kaka scored on his Real Madrid debut in August 2009 in a 3-2 win over which Galician club?", ["Deportivo La Coruna", "Deportivo", "Depor"], ["A club from north-west Spain", "They play at the Riazor", "Won La Liga in 1999-2000 and Spanish Super Cup that year"]),
  ],
  ronaldinho: [
    q("easy", "In which southern Brazilian city was Ronaldinho born and raised before joining Gremio?", ["Porto Alegre"], ["Capital of Rio Grande do Sul", "A city in the far south of his country", "Its name translates roughly as Joyful Harbour"]),
    q("medium", "Ronaldinho earned a rare standing ovation from rival fans after scoring twice for Barcelona in 2005 at which stadium?", ["Santiago Bernabeu", "Bernabeu"], ["He was playing away in El Clasico", "Home ground of Barcelona's greatest rivals", "Named after a long-serving Real president"]),
    q("medium", "Ronaldinho won which South American club trophy in 2013 with Atletico Mineiro?", ["Copa Libertadores", "Libertadores"], ["The continent's equivalent of the Champions League", "Atletico Mineiro beat a Paraguayan side in the final", "Named after the independence heroes of South America"]),
    q("hard", "In which North African country did Ronaldinho win the 1997 Under-17 World Cup with Brazil?", ["Egypt"], ["The host nation was in Africa", "Its capital is Cairo", "Land of the pyramids and the Nile"]),
  ],
  zidane: [
    q("easy", "In which Mediterranean port city was Zinedine Zidane born in 1972?", ["Marseille"], ["He grew up in the La Castellane housing estate", "France's second-largest city", "Home of the Velodrome and Olympique"]),
    q("medium", "Zidane's France beat which team in the Euro 2000 final thanks to a golden goal from David Trezeguet?", ["Italy", "Azzurri"], ["The final was played in Rotterdam", "They led until the 90th minute", "Wore blue and were four-time world champions at the time"]),
    q("medium", "The 2006 World Cup final, Zidane's last match as a player, was played at which stadium?", ["Olympiastadion", "Olympiastadion Berlin", "Berlin Olympic Stadium"], ["A ground built for the 1936 Games", "Home of Hertha", "A venue in the German capital with a blue athletics track"]),
    q("hard", "France lost in the Euro 2004 quarter-finals, Zidane's last major tournament before retirement, to which surprise package?", ["Greece"], ["Otto Rehhagel's side", "A 1-0 defeat in Lisbon", "They went on to win the tournament as 100-1 outsiders"]),
  ],
  ballack: [
    q("easy", "Ballack captained Chelsea in the 2008 Champions League final in Moscow; which English club beat them on penalties?", ["Manchester United", "Man United", "Man Utd"], ["John Terry slipped taking his kick", "Edwin van der Sar saved Nicolas Anelka's penalty", "Red Devils coached by Alex Ferguson"]),
    q("medium", "Germany reached the 2002 World Cup final with Ballack suspended for it; which team beat them 2-0 in Yokohama?", ["Brazil", "Brasil"], ["Both goals came from Ronaldo", "Won the trophy for the fifth time", "The Selecao in yellow and green"]),
    q("medium", "Ballack played in the 2010 FA Cup final for Chelsea, which they won 1-0 against which south-coast club?", ["Portsmouth", "Pompey"], ["Didier Drogba scored the free-kick winner", "Ballack was injured by Kevin-Prince Boateng in this match", "Their ground is Fratton Park"]),
    q("hard", "The Euro 2008 final, in which Ballack's Germany lost 1-0 to Spain, was held in which city?", ["Vienna", "Wien"], ["The Ernst Happel Stadium hosted it", "A capital city on the Danube", "Co-host nation alongside Switzerland"]),
  ],
  schweinsteiger: [
    q("easy", "Schweinsteiger started the 2014 World Cup final win at which famous Rio de Janeiro stadium?", ["Maracana", "Estadio do Maracana"], ["Brazil's biggest ground", "It hosted the 1950 final too", "Mario Gotze scored the winner there in extra time"]),
    q("medium", "Schweinsteiger's Germany lost the Euro 2012 semi-final to which side, with Mario Balotelli scoring twice?", ["Italy", "Azzurri"], ["The match was in Warsaw", "Andrea Pirlo's side", "Wore blue and knocked out the hosts in a Panenka-filled shootout"]),
    q("medium", "Schweinsteiger missed a penalty in the 2012 Champions League final at which home ground of his club?", ["Allianz Arena", "Allianz"], ["Bayern's own stadium", "Hosted a final on home turf", "Munich arena that lights up red on match days"]),
    q("hard", "Schweinsteiger married which Serbian former world number one tennis player in 2016?", ["Ana Ivanovic", "Ivanovic"], ["She won the 2008 French Open", "A tennis star from Belgrade", "Former world number one on the women's tour"]),
  ],
  pogba: [
    q("easy", "Paul Pogba's parents come from which West African country, whose capital is Conakry?", ["Guinea"], ["A West African nation", "Capital is Conakry", "His brothers Florentin and Mathias chose to represent it"]),
    q("medium", "Pogba won his first Manchester United trophy in the 2017 League Cup final, beating which club 3-2 at Wembley?", ["Southampton", "Saints"], ["Zlatan scored a late winner", "A south-coast club", "Their ground is St Mary's"]),
    q("medium", "The 2018 World Cup final, in which Pogba scored France's third goal, was held at which Moscow stadium?", ["Luzhniki Stadium", "Luzhniki"], ["It was the 1980 Olympic stadium", "The Russian capital's biggest ground", "Its name comes from a floodplain on the Moskva river"]),
    q("hard", "Pogba played in Juventus's 2015 Champions League final defeat to Barcelona in which German city?", ["Berlin"], ["The capital of Germany", "Hosted the 2006 World Cup final too", "The stadium is the Olympiastadion"]),
  ],
  brunofernandes: [
    q("easy", "At which Manchester stadium, nicknamed the Theatre of Dreams, has Bruno Fernandes played home games since 2020?", ["Old Trafford", "Theatre of Dreams"], ["Home of the Red Devils", "Stretford is the area it stands in", "Built in 1910 and one of England's largest club grounds"]),
    q("medium", "Bruno Fernandes' Portugal were beaten in the 2022 World Cup quarter-finals by which African nation?", ["Morocco"], ["They were the first African team to reach a World Cup semi-final", "Walid Regragui was their coach", "The Atlas Lions"]),
    q("medium", "Bruno Fernandes captained Sporting at which Lisbon stadium, built for Euro 2004?", ["Estadio Jose Alvalade", "Jose Alvalade", "Alvalade"], ["Home of the Lions", "Built to host matches at Euro 2004", "Named after the club's founder"]),
    q("hard", "Bruno Fernandes' Manchester United lost the 2025 Europa League final in Bilbao 1-0 to which English club?", ["Tottenham Hotspur", "Tottenham", "Spurs"], ["Brennan Johnson scored the winner", "A London club", "Their first major trophy in years"]),
  ],
  rooney: [
    q("easy", "In which English city was Wayne Rooney born and raised, in the Croxteth area?", ["Liverpool"], ["He grew up in Croxteth", "A Merseyside city", "The Beatles came from there"]),
    q("medium", "Rooney scored his record-breaking 50th England goal from the penalty spot in 2015 against which country?", ["Switzerland", "Swiss"], ["It was a Euro 2016 qualifier at Wembley", "An Alpine nation", "Capital is Bern"]),
    q("medium", "Which Scottish manager gave Rooney his Everton debut in August 2002?", ["David Moyes", "Moyes"], ["He later took over from Alex Ferguson", "Also managed West Ham", "A Glaswegian who took over Everton in 2002"]),
    q("hard", "Rooney's England lost the Euro 2012 quarter-final on penalties to which team?", ["Italy", "Azzurri"], ["Andrea Pirlo chipped a Panenka", "The match was in Kiev", "Wore blue and had won the World Cup in 2006"]),
  ],
  aguero: [
    q("easy", "Aguero won the 2005 Under-20 World Cup alongside Lionel Messi in which European country?", ["Netherlands", "Holland", "Dutch"], ["A low-lying country in north-west Europe", "Capital is Amsterdam", "Famous for tulips, windmills and Total Football"]),
    q("medium", "Aguero won gold at which 2008 multi-sport event with Argentina, alongside Lionel Messi?", ["Olympic Games", "Olympics"], ["It was held in Beijing", "Argentina beat Nigeria in the final", "A quadrennial multi-sport event with gold, silver and bronze medals"]),
    q("medium", "Aguero's son Benjamin is the grandson of which Argentine legend?", ["Diego Maradona", "Maradona"], ["He won the 1986 World Cup as captain", "Hand of God scorer", "Napoli idol who wore number 10"]),
    q("hard", "Aguero retired in 2021 after being taken ill during a match for Barcelona against which Spanish club?", ["Alaves", "Deportivo Alaves"], ["A Basque club", "Their ground is Mendizorroza", "The game was in October 2021 and ended 1-1"]),
  ],
  ibrahimovic: [
    q("easy", "Which Swedish club gave Ibrahimovic his professional debut before he moved to Ajax?", ["Malmo FF", "Malmo"], ["Southern Sweden", "A city linked to Copenhagen by the Oresund Bridge", "His hometown club"]),
    q("medium", "Ibrahimovic scored a famous backheel goal at Euro 2004 against which team?", ["Italy", "Azzurri"], ["It was a group-stage game in Portugal", "Gianluigi Buffon was beaten", "Wore blue and later won the 2006 World Cup"]),
    q("medium", "At which stadium did Ibrahimovic play his home games for Barcelona in 2009-10?", ["Camp Nou", "Nou Camp"], ["Europe's largest club ground", "A Catalan arena", "Opened in 1957"]),
    q("hard", "Ibrahimovic holds a black belt in which Korean martial art that inspired his acrobatic goals?", ["Taekwondo", "Tae Kwon Do"], ["A Korean martial art", "A sport focused on kicks", "He earned a black belt as a youngster in Malmo"]),
  ],
  ronaldonazario: [
    q("easy", "In which Brazilian city was Ronaldo Nazario born in 1976?", ["Rio de Janeiro", "Rio"], ["Home of Cristo Redentor", "Sugarloaf Mountain overlooks it", "Hosted the 1950 and 2014 World Cup finals"]),
    q("medium", "Ronaldo won the 1997 Copa America with Brazil, which was hosted by which South American country?", ["Bolivia"], ["A landlocked Andean nation", "Capital La Paz hosted matches at altitude", "Brazil beat the hosts 3-1 in the final"]),
    q("medium", "The 2002 World Cup final, in which Ronaldo scored twice, was staged in which Japanese city?", ["Yokohama"], ["A port city near Tokyo", "Known for the Nissan Stadium", "Second-largest city in Japan by population"]),
    q("hard", "Which coach led Ronaldo's Inter to the 1998 UEFA Cup?", ["Gigi Simoni", "Luigi Simoni", "Simoni"], ["An Italian manager who won it in Paris", "Inter beat Lazio 3-0", "His first name is Luigi but nicknamed Gigi"]),
  ],
  shevchenko: [
    q("easy", "At which Manchester stadium did Shevchenko score the winning penalty in the 2003 Champions League final shoot-out?", ["Old Trafford"], ["The final was all-Italian", "Milan beat Juventus there", "The Red Devils' home"]),
    q("medium", "Shevchenko scored in the 2003 Champions League semi-final against which city rivals of Milan, who went out on away goals?", ["Inter", "Inter Milan", "Internazionale"], ["The Nerazzurri", "They share the San Siro stadium", "Cambiasso scored a late equaliser"]),
    q("medium", "Which Russian owner signed Shevchenko for Chelsea in 2006 for a club-record fee?", ["Roman Abramovich", "Abramovich"], ["He bought Chelsea in 2003", "A Russian oligarch", "Made his fortune in oil and metals"]),
    q("hard", "Which coach led Milan to the 1998-99 Serie A title in Shevchenko's first season?", ["Alberto Zaccheroni", "Zaccheroni"], ["He introduced a 3-4-3 formation", "Later coached Japan", "An Italian from Meldola"]),
  ],
  raul: [
    q("easy", "Raul scored in Real Madrid's 2000 Champions League final win over Valencia at which Paris stadium?", ["Stade de France"], ["Built for the 1998 World Cup", "In Saint-Denis", "France's national stadium"]),
    q("medium", "Raul missed a late penalty in the Euro 2000 quarter-final, which Spain lost to which team?", ["France"], ["The match ended 2-1", "A host nation of Euro 2016", "Raul blasted it over the bar in Bruges"]),
    q("medium", "Raul's Real Madrid beat Juventus in the 1998 Champions League final in which Dutch city?", ["Amsterdam"], ["The capital of the Netherlands", "Canal city", "Home of Ajax"]),
    q("hard", "Which Spain manager stopped selecting Raul for the national team after 2006?", ["Luis Aragones", "Aragones"], ["He later led Spain to Euro 2008", "Former Atletico player and coach", "Nicknamed the Wise Man of Hortaleza"]),
  ],
  vanpersie: [
    q("easy", "In which Dutch port city was Robin van Persie born?", ["Rotterdam"], ["Europe's busiest port city", "Home of Feyenoord", "Erasmus Bridge crosses its river"]),
    q("medium", "Van Persie's flying header against Spain at the 2014 World Cup came in which Brazilian city?", ["Salvador"], ["Capital of Bahia state", "Home of the Arena Fonte Nova", "A city on the north-east coast"]),
    q("medium", "The Netherlands were knocked out of Euro 2008 in the quarter-finals by which team coached by Guus Hiddink?", ["Russia"], ["Hiddink was their coach", "A 3-1 extra-time defeat", "Andrei Arshavin was their star"]),
    q("hard", "Van Persie started the 2010 World Cup final in which Johannesburg stadium?", ["Soccer City", "FNB Stadium", "Johannesburg"], ["A calabash-shaped stadium", "Hosted the opening game and the final", "Nelson Mandela's first speech after release was nearby"]),
  ],
  torres: [
    q("easy", "Torres lifted the 2010 World Cup with Spain in which country?", ["South Africa"], ["An African host nation", "Home of the vuvuzela", "The Rainbow Nation"]),
    q("medium", "Torres's boyhood club Atletico Madrid played at which stadium beside the Manzanares river until 2017?", ["Vicente Calderon", "Calderon"], ["Replaced by the Metropolitano", "Named after a former club president", "A stadium by the river in the south of the city"]),
    q("medium", "Torres won the 2012 Champions League with Chelsea, beating which German club on penalties at its own ground?", ["Bayern Munich", "Bayern"], ["Drogba scored the equaliser", "Played at the Allianz Arena", "Bavarian giants who hosted the final"]),
    q("hard", "Torres was top scorer and player of the 2002 Under-19 European Championship held in which Scandinavian country?", ["Norway"], ["Host of the 1994 Winter Olympics", "A Nordic country", "Capital is Oslo"]),
  ],
  villa: [
    q("easy", "Villa spent five seasons at Valencia playing home games at which historic stadium?", ["Mestalla"], ["Opened in 1923", "A ground in eastern Spain", "A ground with bats on the crest"]),
    q("medium", "Villa broke his leg at the 2011 Club World Cup in a semi-final against which Qatari club?", ["Al Sadd", "Al-Sadd"], ["A club from Doha", "Xavi later became its coach", "Raul played there too"]),
    q("medium", "Villa's Spain beat which team on penalties in the Euro 2008 quarter-finals?", ["Italy", "Azzurri"], ["Cesc Fabregas scored the winning kick", "The reigning European and world champions", "A side in blue with a famous catenaccio tradition"]),
    q("hard", "Villa scored twice in his first World Cup match in 2006, a 4-0 win over which team?", ["Ukraine"], ["Played in Leipzig", "Spain's opening match", "Andriy Shevchenko's side"]),
  ],
  kane: [
    q("easy", "In which English capital city was Harry Kane born?", ["London"], ["Born in Walthamstow", "The capital of England", "Home of Wembley Stadium"]),
    q("medium", "Kane scored many goals at Tottenham's old ground, which closed in 2017; what was it called?", ["White Hart Lane"], ["A ground on the High Road in north London", "Replaced by a new ground in 2019", "A former ground named after a street in N17"]),
    q("medium", "Kane's penalty put England ahead in the Euro 2024 semi-final win over which team?", ["Netherlands", "Holland", "Dutch"], ["Ollie Watkins scored the winner", "Played in Dortmund", "Wore orange"]),
    q("hard", "In which Italian city did Kane become England's all-time record scorer in March 2023?", ["Naples", "Napoli"], ["A city in the south of Italy", "Home of the pizza and Mount Vesuvius", "A ground named after a famous Argentine"]),
  ],
  son: [
    q("easy", "Son captained Tottenham to which European trophy in May 2025?", ["Europa League", "UEFA Europa League"], ["It was won in Bilbao", "A final against a Manchester club", "UEFA's second-tier competition"]),
    q("medium", "In which South Korean city was Son born?", ["Chuncheon"], ["A lake city in Gangwon Province", "North-east of Seoul", "Known for dakgalbi chicken"]),
    q("medium", "Son won which FIFA award in 2020 for his solo goal against Burnley?", ["Puskas Award", "FIFA Puskas Award", "Puskas"], ["An award for goal of the year", "Named after a Hungarian legend", "Voted on by fans and a panel"]),
    q("hard", "Which South Korean forward who won the UEFA Cup in Germany is seen as Son's predecessor?", ["Cha Bum-kun", "Cha Bum Kun"], ["Korean pioneer in the Bundesliga", "Won the UEFA Cup with Frankfurt", "Also won the UEFA Cup with Leverkusen"]),
  ],
  bale: [
    q("easy", "In which Welsh capital city was Gareth Bale born?", ["Cardiff"], ["Capital of Wales", "Born in Whitchurch", "Home of the Principality Stadium"]),
    q("medium", "Wales qualified for the 2022 World Cup, their first since 1958, held in which country?", ["Qatar"], ["A Gulf state", "Hosted in winter", "Capital is Doha"]),
    q("medium", "Which former Fulham defender managed Wales at Euro 2016 with Bale?", ["Chris Coleman", "Coleman"], ["He took over after Gary Speed's death", "Later managed Sunderland", "Wales boss from 2012 to 2017"]),
    q("hard", "Bale played in Real Madrid's 2016 Champions League final win over Atletico, held in which Italian city?", ["Milan", "Milano"], ["A fashion capital", "San Siro hosted it", "Home of the Duomo"]),
  ],
  hazard: [
    q("easy", "Hazard won which French league title with Lille in 2011, as part of a double?", ["Ligue 1"], ["French top flight", "Lille also won the cup", "France's top division"]),
    q("medium", "Hazard joined Real Madrid in 2019, a club coached by which French legend?", ["Zinedine Zidane", "Zidane"], ["Won three Champions Leagues as coach", "Former Juventus midfielder", "Famous for a headbutt in 2006"]),
    q("medium", "Hazard was sent off in 2013 for kicking a ball boy at which Welsh club's ground?", ["Swansea City", "Swansea"], ["A League Cup semi-final", "A Welsh club in the Premier League", "Known as the Swans"]),
    q("hard", "Hazard won the Europa League with Chelsea in 2013 in which city, beating Benfica?", ["Amsterdam"], ["The capital of the Netherlands", "A city of canals", "Home of Ajax"]),
  ],
  mane: [
    q("easy", "Mane lifted the 2021 Africa Cup of Nations hosted in which country?", ["Cameroon"], ["A Central African host", "The Indomitable Lions", "Yaounde was its capital"]),
    q("medium", "Mane finished runner-up in 2022 to Karim Benzema for which award?", ["Ballon d'Or", "Ballon dOr"], ["Awarded by France Football", "Benzema won it", "Named after a golden ball"]),
    q("medium", "Mane shared the 2018-19 Golden Boot with Mohamed Salah and which Arsenal striker?", ["Pierre-Emerick Aubameyang", "Aubameyang", "Auba"], ["A Gabonese international", "Joined from Dortmund", "Wore number 14"]),
    q("hard", "Mane was born in a village in which southern Senegalese region?", ["Casamance", "Sedhiou"], ["Southern region of Senegal", "Separated from the north by The Gambia", "Ziguinchor is its main city"]),
  ],
  sane: [
    q("easy", "In which Ruhr city was Leroy Sane born?", ["Essen"], ["An industrial city in North Rhine-Westphalia", "Home of Rot-Weiss", "Once home to Krupp steelworks"]),
    q("medium", "Sane tore his cruciate ligament in the 2019 Community Shield against which club?", ["Liverpool"], ["Played at Wembley", "Joe Gomez tackle", "Won on penalties"]),
    q("medium", "Which German manager replaced Julian Nagelsmann at Bayern in 2023 and coached Sane?", ["Thomas Tuchel", "Tuchel"], ["He won the Champions League with Chelsea in 2021", "He managed PSG and Dortmund", "Born in Krumbach"]),
    q("hard", "Sane's mother Regina Weber won an Olympic bronze medal in which sport?", ["Rhythmic gymnastics", "Gymnastics"], ["A sport with ribbons and hoops", "It is scored by judges", "She won it for West Germany in 1984"]),
  ],
  sterling: [
    q("easy", "In which Jamaican capital was Raheem Sterling born?", ["Kingston"], ["Capital of Jamaica", "Home of reggae", "Bob Marley's city"]),
    q("medium", "Sterling won the extra-time penalty in the Euro 2020 semi-final against which team?", ["Denmark", "Danish"], ["Kane scored the rebound", "Kasper Schmeichel saved the first one", "A Scandinavian side"]),
    q("medium", "Sterling scored in a 2019 qualifier in which Balkan country, where he was racially abused?", ["Montenegro"], ["The match was in Podgorica", "A Balkan nation", "England won 5-1"]),
    q("hard", "Sterling made his England debut in a 2012 friendly in Stockholm against which team?", ["Sweden", "Swedish"], ["Zlatan scored four", "A Nordic country", "The match had an overhead kick"]),
  ],
  griezmann: [
    q("easy", "In which Burgundy town was Antoine Griezmann born?", ["Macon"], ["It's on the Saone river", "A town in Burgundy", "A wine region"]),
    q("medium", "Atletico Madrid have played home games since 2017 at which stadium?", ["Wanda Metropolitano", "Metropolitano", "Civitas Metropolitano"], ["Hosted the 2019 Champions League final", "Formerly called La Peineta", "A ground in San Blas-Canillejas"]),
    q("medium", "Which English midfielder did Griezmann idolise, inspiring his number 7 shirt?", ["David Beckham", "Beckham"], ["A former England captain", "Famous for free-kicks", "Played for Real Madrid"]),
    q("hard", "Griezmann scored twice to beat Ireland in the Euro 2016 round of 16 in which city?", ["Lyon"], ["A city on the Rhone", "Home of Olympique", "France's gastronomic capital"]),
  ],
  muller: [
    q("easy", "Thomas Muller has played nearly his whole career in which Bavarian capital city?", ["Munich", "Munchen", "Muenchen"], ["Home of Oktoberfest", "Capital of Bavaria", "Allianz Arena stands there"]),
    q("medium", "Muller scored in Germany's 7-1 World Cup win over Brazil in which city?", ["Belo Horizonte"], ["Capital of Minas Gerais", "Hosted a 2014 semi-final", "Its name means beautiful horizon"]),
    q("medium", "Muller scored in his 2010 World Cup debut against which team in Durban?", ["Australia", "Socceroos"], ["A 4-0 win in the group stage", "Pim Verbeek coached them", "Nicknamed after a hopping marsupial"]),
    q("hard", "Which Italian coach managed Muller at Bayern in 2016-17?", ["Carlo Ancelotti", "Ancelotti"], ["He won the Champions League with Real Madrid", "Won Serie A with Milan", "Italian manager of Chelsea"]),
  ],
  totti: [
    q("easy", "In which Italian capital city was Francesco Totti born?", ["Rome"], ["The Eternal City", "Home of the Colosseum", "The capital of Italy"]),
    q("medium", "Totti received a ban at Euro 2004 for spitting at an opponent from which country?", ["Denmark", "Danish"], ["Christian Poulsen was spat on", "A Scandinavian team", "A group-stage match"]),
    q("medium", "Roma clinched the 2001 Serie A title on the final day by beating which club?", ["Parma"], ["Emilian club", "Nakata scored", "A 3-1 home win"]),
    q("hard", "Totti played for which Roman amateur club before joining Roma's youth system at age 13?", ["Lodigiani"], ["A Roman amateur club", "He left it for Roma", "Named after a building company"]),
  ],
  delpiero: [
    q("easy", "Del Piero spent most of his career in which northern Italian city?", ["Turin", "Torino"], ["Home of Fiat", "A city in Piedmont", "Home of the Mole Antonelliana"]),
    q("medium", "Del Piero scored in the 2006 World Cup semi-final against Germany in which city?", ["Dortmund"], ["A city in the Ruhr", "It was 120th minute", "Westphalian city"]),
    q("medium", "Which Renaissance painter's nickname did Gianni Agnelli give to Del Piero?", ["Pinturicchio"], ["A Renaissance painter from Perugia", "Painted frescoes in the Vatican", "Name means little painter"]),
    q("hard", "Del Piero began his youth career at which small club in the Veneto before joining Padova?", ["San Vendemiano"], ["A small club in the Treviso province", "Veneto club", "Before Padova"]),
  ],
  cavani: [
    q("easy", "In which Uruguayan city was Edinson Cavani born?", ["Salto"], ["A city in the north-west of Uruguay", "On the Uruguay River", "Luis Suarez was also born there"]),
    q("medium", "At which Buenos Aires stadium did Cavani play for Boca Juniors in 2023?", ["La Bombonera", "Bombonera"], ["Chocolate box shape", "Maradona's old ground", "Stands on three sides"]),
    q("medium", "Which Naples stadium did Cavani play in before it was renamed after Maradona?", ["Stadio San Paolo", "San Paolo"], ["In the Fuorigrotta district", "Renamed in 2020", "Home of Napoli"]),
    q("hard", "Cavani scored both goals in Uruguay's 2018 World Cup last-16 win over Portugal in which Russian city?", ["Sochi"], ["A Black Sea resort", "2014 Winter Olympics host", "Fisht Stadium"]),
  ],
  tevez: [
    q("easy", "Tevez, who played for Boca Juniors, faced which Buenos Aires rival in the Superclasico?", ["River Plate", "River"], ["Wear a red sash on a white shirt", "Play at the Monumental", "Known as Los Millonarios"]),
    q("medium", "Tevez refused to come on as a substitute in a 2011 Champions League game at which German club's ground?", ["Bayern Munich", "Bayern"], ["Bavarian giants", "Played at the Allianz Arena", "Mancini was furious"]),
    q("medium", "Tevez shared the 2010-11 Premier League Golden Boot with which Manchester United striker?", ["Dimitar Berbatov", "Berbatov"], ["A Bulgarian striker", "Joined from Tottenham", "Scored five against Blackburn"]),
    q("hard", "Tevez's goal for West Ham at Old Trafford in 2007 helped relegate which Yorkshire club?", ["Sheffield United", "Sheffield Utd", "Blades"], ["Neil Warnock was their manager", "They play at Bramall Lane", "A club from Yorkshire"]),
  ],
};


