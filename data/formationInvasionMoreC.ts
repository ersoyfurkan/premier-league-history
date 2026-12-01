import type { FormationQuestion } from "@/data/formationInvasion";
import { tieredQuestion as q } from "@/data/formationInvasionPlayerBuilder";

export const MORE_QUESTIONS_C: Record<string, FormationQuestion[]> = {
  donnarumma: [
    q("easy", "Which London stadium hosted the Euro 2020 final in which Donnarumma's Italy beat England on penalties?", ["Wembley Stadium", "Wembley"], [
      "Its famous arch replaced the old twin towers.", "It is England's national stadium in north-west London.", "It also hosts the FA Cup final and Champions League finals.",
    ]),
    q("medium", "Which country knocked Donnarumma's Italy out of the 2022 World Cup qualifying play-offs in Palermo?", ["North Macedonia", "Macedonia"], [
      "A late goal from Aleksandar Trajkovski stunned the Azzurri.", "It is a small Balkan nation that had reached Euro 2020.", "Its capital is Skopje.",
    ]),
    q("medium", "In which Campania town on the Bay of Naples was Donnarumma born in 1999?", ["Castellammare di Stabia", "Castellammare"], [
      "It is known for its thermal springs and shipyard.", "It lies at the foot of Mount Vesuvius.", "It sits close to the ruins of Pompeii.",
    ]),
    q("hard", "Which English club did Donnarumma's PSG beat on penalties in the 2025 UEFA Super Cup in Udine?", ["Tottenham Hotspur", "Tottenham", "Spurs"], [
      "They had won the Europa League a few months earlier.", "They led 2-0 in the second half before PSG fought back.", "Thomas Frank's north London side.",
    ]),
  ],
  lloris: [
    q("easy", "Which country hosted the 2018 World Cup that Lloris won as France captain?", ["Russia"], [
      "It is the largest country in the world by area.", "The final was played at the Luzhniki Stadium.", "Its capital is Moscow.",
    ]),
    q("medium", "Which country did Lloris's France beat 2-0 in the Euro 2016 semi-final in Marseille?", ["Germany"], [
      "Antoine Griezmann scored both goals.", "They were the reigning world champions at the time.", "Joachim Low's side had won the 2014 World Cup.",
    ]),
    q("medium", "Which Portuguese manager was in charge of Tottenham when Lloris signed from Lyon in 2012?", ["Andre Villas-Boas", "Villas-Boas", "AVB"], [
      "He had won the Europa League with Porto in 2011.", "He had been sacked by Chelsea earlier in 2012.", "He lost his Tottenham job in December 2013 and was replaced by Tim Sherwood.",
    ]),
    q("hard", "Which manager was in charge of Lyon when Lloris joined from Nice in 2008?", ["Claude Puel", "Puel"], [
      "He had won Ligue 1 as a manager with Monaco in 2000.", "He had just left Lille after six years in charge.", "He later managed Southampton and Leicester in England.",
    ]),
  ],
  vandersar: [
    q("easy", "Which London stadium hosted Van der Sar's final professional match, the 2011 Champions League final?", ["Wembley Stadium", "Wembley"], [
      "Its famous arch is visible across north-west London.", "It is England's national stadium.", "It hosts the FA Cup final every May.",
    ]),
    q("medium", "Which Frenchman was Fulham's manager when Van der Sar signed from Juventus in 2001?", ["Jean Tigana", "Tigana"], [
      "He had managed Monaco to the French league title in 1997.", "He was part of France's celebrated midfield quartet of the 1980s.", "He played alongside Michel Platini and Alain Giresse.",
    ]),
    q("medium", "Which country beat Van der Sar's Netherlands on penalties in the Euro 2000 semi-final in Amsterdam?", ["Italy"], [
      "They won despite Gianluca Zambrotta being sent off.", "Francesco Toldo was their hero in goal.", "The team is nicknamed the Azzurri.",
    ]),
    q("hard", "In which South Holland village was Van der Sar born in 1970?", ["Voorhout"], [
      "It lies in the bulb-growing region of South Holland.", "It sits between Leiden and Haarlem.", "It is close to the Keukenhof tulip gardens.",
    ]),
  ],
  vandijk: [
    q("easy", "Which Spanish city hosted the 2019 Champions League final in which Van Dijk lifted the trophy?", ["Madrid"], [
      "The final was played at the Wanda Metropolitano.", "It is the home of Atletico and Real.", "It is the capital of Spain.",
    ]),
    q("medium", "Which veteran coach led Van Dijk's Netherlands at the 2022 World Cup in Qatar?", ["Louis van Gaal", "Van Gaal"], [
      "He had previously managed Barcelona, Bayern Munich and Manchester United.", "He had already led the Dutch to third place at the 2014 World Cup.", "He coached Ajax to the 1995 Champions League title.",
    ]),
    q("medium", "In which Turkish city did Van Dijk's Liverpool win the 2019 UEFA Super Cup on penalties against Chelsea?", ["Istanbul"], [
      "It straddles two continents across the Bosphorus.", "Liverpool had also won a famous 2005 Champions League final there.", "It was formerly known as Constantinople.",
    ]),
    q("hard", "In which Dutch city was Van Dijk born in 1991?", ["Breda"], [
      "It lies in North Brabant close to the Belgian border.", "Its Grote Kerk tower dominates the skyline.", "The Royal Military Academy is based there and NAC are the local football club.",
    ]),
  ],
  ferdinand: [
    q("easy", "Which city's Luzhniki Stadium hosted the 2008 Champions League final that Ferdinand won with United?", ["Moscow"], [
      "The final was played in heavy rain.", "John Terry slipped taking his penalty in the shootout.", "It is the capital of Russia.",
    ]),
    q("medium", "Which Italian manager's England squad did Ferdinand miss at the 2010 World Cup through injury?", ["Fabio Capello", "Capello"], [
      "He had won Serie A with Milan and Juventus.", "He had also won La Liga with Real Madrid.", "He managed England from 2008 to 2012.",
    ]),
    q("medium", "Which Spanish side did Ferdinand's Leeds beat in the 2001 Champions League quarter-finals?", ["Deportivo La Coruna", "Deportivo", "La Coruna"], [
      "The Galician club had won La Liga in 2000.", "Leeds won the tie 3-2 on aggregate.", "It is based in the north-west Spanish city of A Coruna.",
    ]),
    q("hard", "In which south London district was Ferdinand born in 1978?", ["Peckham"], [
      "It lies in the London Borough of Southwark.", "It was the setting for the sitcom Only Fools and Horses.", "Del Boy and Rodney lived there.",
    ]),
  ],
  terry: [
    q("easy", "Which German city hosted the 2012 Champions League final in which Terry's Chelsea beat the hosts on penalties?", ["Munich"], [
      "The final was played at the Allianz Arena.", "It is the capital of Bavaria.", "It hosts the Oktoberfest each year.",
    ]),
    q("medium", "Which Italian manager stripped Terry of the England captaincy in February 2010?", ["Fabio Capello", "Capello"], [
      "He resigned in 2012 when the FA removed Terry again.", "He had won Serie A with Milan and Juventus.", "He managed England at the 2010 World Cup.",
    ]),
    q("medium", "Which north-east club did Chelsea beat 5-1 in Terry's final match at Stamford Bridge in May 2017?", ["Sunderland", "Sunderland AFC"], [
      "They had already been relegated that season.", "Terry was substituted in the 26th minute to a guard of honour.", "The Black Cats play at the Stadium of Light.",
    ]),
    q("hard", "In which east London district was Terry born in December 1980?", ["Barking"], [
      "It is part of a borough that also includes Dagenham.", "It lies on the River Roding near Ilford.", "It is served by the District and Hammersmith & City lines.",
    ]),
  ],
  nesta: [
    q("easy", "In which Italian city was Nesta born in 1976?", ["Rome"], [
      "It is built on seven hills.", "It hosted the 1960 Summer Olympics.", "It is Italy's capital and home to the Colosseum.",
    ]),
    q("medium", "Which co-host nation did Nesta's Italy beat on penalties in the Euro 2000 semi-final?", ["Netherlands", "Holland", "Dutch"], [
      "Italy won despite playing most of the match with ten men.", "The hosts missed several penalties during the match and the shootout.", "They share the Euro 2000 hosting duties with Belgium and wear orange.",
    ]),
    q("medium", "Which Manchester stadium hosted Nesta's AC Milan in the 2003 Champions League final against Juventus?", ["Old Trafford"], [
      "It was the first final contested by two Italian clubs.", "It is nicknamed the Theatre of Dreams.", "It is the home of Manchester United.",
    ]),
    q("hard", "Which Lazio president funded the team that won the 1999-2000 Serie A title with Nesta in defence?", ["Sergio Cragnotti", "Cragnotti"], [
      "His Cirio food group collapsed in 2002.", "He financed signings such as Vieri, Mihajlovic and Veron.", "He owned Lazio from 1992 to 2003.",
    ]),
  ],
  maldini: [
    q("easy", "In which northern Italian city was Maldini born in 1968?", ["Milan", "Milano"], [
      "It is the capital of Lombardy.", "Its Duomo is one of the largest cathedrals in Europe.", "It is Italy's fashion capital and home to San Siro.",
    ]),
    q("medium", "Which Japanese city hosted the Intercontinental Cup finals that Maldini's Milan won in 1989 and 1990?", ["Tokyo"], [
      "Both matches were played at the National Stadium built for the 1964 Olympics.", "Milan beat Colombian and Paraguayan opponents there.", "It is the capital of Japan.",
    ]),
    q("medium", "Which Bulgarian won the 1994 Ballon d'Or, with Maldini finishing third?", ["Hristo Stoichkov", "Stoichkov"], [
      "He starred for Johan Cruyff's Barcelona Dream Team.", "He shared the 1994 World Cup Golden Boot.", "He led Bulgaria to the 1994 World Cup semi-finals.",
    ]),
    q("hard", "Which Colombian club did Maldini's Milan beat 1-0 after extra time in the 1989 Intercontinental Cup?", ["Atletico Nacional"], [
      "They had won the Copa Libertadores earlier that year.", "Alberigo Evani scored Milan's late free-kick winner.", "The club comes from Medellin.",
    ]),
  ],
  cannavaro: [
    q("easy", "In which southern Italian city was Cannavaro born in 1973?", ["Naples", "Napoli"], [
      "It sits at the foot of Mount Vesuvius.", "It is the birthplace of pizza.", "Diego Maradona is revered there.",
    ]),
    q("medium", "Which Eastern European side did Cannavaro's Italy beat 3-0 in the 2006 World Cup quarter-finals in Hamburg?", ["Ukraine"], [
      "They were debutants at the World Cup coached by Oleg Blokhin.", "Luca Toni scored twice in the win.", "They were captained by Andriy Shevchenko and their capital is Kyiv.",
    ]),
    q("medium", "Which country knocked Cannavaro's Italy out of Euro 2008 on penalties in the quarter-finals?", ["Spain"], [
      "The match in Vienna finished 0-0 after extra time.", "Iker Casillas saved two penalties in the shootout.", "They went on to win the tournament by beating Germany in the final.",
    ]),
    q("hard", "Which 2006 Italian match-fixing scandal led to Juventus losing titles and Cannavaro leaving for Real Madrid?", ["Calciopoli", "Calciopoli scandal"], [
      "It broke in May 2006, just before the World Cup.", "Wiretaps implicated referees and Juventus executive Luciano Moggi.", "The name echoes the 1990s Tangentopoli bribery scandal.",
    ]),
  ],
  bonucci: [
    q("easy", "Which country did Bonucci's Italy beat 2-0 in their Euro 2016 opening match in Lyon?", ["Belgium"], [
      "Emanuele Giaccherini and Graziano Pelle scored the goals.", "Their golden generation included Eden Hazard and Kevin De Bruyne.", "Brussels is their capital.",
    ]),
    q("medium", "Which former midfielder replaced Vincenzo Montella as Milan coach during Bonucci's single season there?", ["Gennaro Gattuso", "Gattuso", "Rino", "Ringhio"], [
      "He had coached Pisa and Milan's youth team before getting the job.", "A snarling midfield enforcer, he won the 2006 World Cup.", "He later coached Napoli and Marseille.",
    ]),
    q("medium", "Which coach led Italy, with Bonucci in defence, to the Euro 2012 final?", ["Cesare Prandelli", "Prandelli"], [
      "He had managed Fiorentina from 2005 to 2010.", "He took over from Marcello Lippi after the 2010 World Cup.", "His side lost 4-0 to Spain in Kyiv.",
    ]),
    q("hard", "In which Lazio town north of Rome was Bonucci born in 1987?", ["Viterbo"], [
      "It is known as the City of the Popes.", "Its medieval quarter of San Pellegrino is well preserved.", "It lies about 80 kilometres north of Rome.",
    ]),
  ],
  robertson: [
    q("easy", "In which Scottish city was Robertson born in 1994?", ["Glasgow"], [
      "It is Scotland's largest city.", "It is home to Celtic and Rangers.", "Hampden Park is located there.",
    ]),
    q("medium", "Which country did Scotland beat on penalties in the November 2020 play-off final to reach Euro 2020?", ["Serbia"], [
      "The play-off final finished 1-1 after extra time.", "David Marshall saved the decisive penalty.", "The match was played in Belgrade.",
    ]),
    q("medium", "Which host nation beat Robertson's Scotland 5-1 in the opening match of Euro 2024?", ["Germany"], [
      "Florian Wirtz scored the opening goal after ten minutes.", "Ryan Porteous was sent off in the first half.", "The match was played in Munich.",
    ]),
    q("hard", "Which former Scotland defender managed Dundee United when Robertson won PFA Scotland's Young Player of the Year award?", ["Jackie McNamara", "McNamara"], [
      "He also played for Celtic and won Scottish titles.", "He became United manager in 2010.", "He took the club to the 2014 Scottish Cup final.",
    ]),
  ],
  marcelo: [
    q("easy", "In which Brazilian city was Marcelo born in 1988?", ["Rio de Janeiro", "Rio"], [
      "Copacabana beach is located there.", "Christ the Redeemer overlooks it.", "It hosted the 2016 Summer Olympics.",
    ]),
    q("medium", "Which South American neighbour did Marcelo's Brazil beat on penalties in the 2014 World Cup round of sixteen?", ["Chile"], [
      "The match was played in Belo Horizonte.", "Julio Cesar saved two spot-kicks in the shootout.", "Its capital is Santiago.",
    ]),
    q("medium", "Which Portuguese city hosted the 2014 Champions League final in which Marcelo scored in extra time?", ["Lisbon"], [
      "The final was played at the Estadio da Luz.", "Benfica play their home games there.", "It is the capital of Portugal.",
    ]),
    q("hard", "Which Argentine club did Marcelo's Real Madrid beat 2-0 in the 2014 Club World Cup final in Marrakech?", ["San Lorenzo"], [
      "Sergio Ramos and Gareth Bale scored the goals.", "It is a Buenos Aires club.", "It is the favourite club of Pope Francis.",
    ]),
  ],
  ashleycole: [
    q("easy", "Which stadium hosted the 2007 FA Cup final, the first at the rebuilt ground, in which Cole's Chelsea beat Manchester United?", ["Wembley Stadium", "Wembley"], [
      "Didier Drogba scored the winner in extra time.", "The ground reopened in 2007 after years of reconstruction.", "It has a famous arch over the north London skyline.",
    ]),
    q("medium", "Which Spanish club did Cole's Arsenal beat 1-0 on aggregate in the 2006 Champions League semi-finals?", ["Villarreal"], [
      "Juan Roman Riquelme missed a late penalty in the second leg.", "The side is nicknamed the Yellow Submarine.", "They are based in a town in the province of Castellon.",
    ]),
    q("medium", "At which north London rival's ground did Cole's Arsenal clinch the 2003-04 title in April 2004?", ["Tottenham Hotspur", "Tottenham", "Spurs"], [
      "The match finished 2-2.", "Patrick Vieira and Robert Pires scored for Arsenal.", "The ground was White Hart Lane.",
    ]),
    q("hard", "In which east London district was Cole born in December 1980?", ["Stepney"], [
      "It lies in the London Borough of Tower Hamlets.", "It is part of the traditional East End.", "Mile End and Whitechapel are nearby.",
    ]),
  ],
  carvajal: [
    q("easy", "Which French capital hosted the 2022 Champions League final in which Carvajal won his fifth European Cup?", ["Paris"], [
      "The final was played at the Stade de France.", "Kick-off was delayed by crowd problems outside the stadium.", "It is home to the Eiffel Tower.",
    ]),
    q("medium", "Which country did Carvajal's Spain beat 4-1 in the Euro 2024 round of sixteen in Cologne?", ["Georgia"], [
      "It was the nation's first appearance at a major tournament.", "Khvicha Kvaratskhelia was their star player.", "Tbilisi is its capital.",
    ]),
    q("medium", "Which coach gave Carvajal his senior Spain debut in 2014?", ["Vicente del Bosque", "Del Bosque"], [
      "He had led Spain to the 2010 World Cup.", "He had also won two Champions Leagues as Real Madrid manager.", "He retired from the Spain job after Euro 2016.",
    ]),
    q("hard", "In which town in the Madrid region was Carvajal born in 1992?", ["Leganes"], [
      "It is a municipality south-west of the Spanish capital.", "Its local club plays at Butarque.", "The club reached La Liga for the first time in 2016.",
    ]),
  ],
  alexanderarnold: [
    q("easy", "Which Madrid stadium became Alexander-Arnold's home ground after his 2025 move?", ["Santiago Bernabeu", "Bernabeu"], [
      "It was renovated with a retractable roof.", "It is named after a former club president.", "It is the home of Real Madrid.",
    ]),
    q("medium", "Which Mexican club did Alexander-Arnold's Liverpool beat 2-1 in the 2019 Club World Cup semi-final in Doha?", ["Monterrey", "CF Monterrey"], [
      "Roberto Firmino scored a late winner.", "The club is nicknamed Rayados.", "It is based in the city of the same name in northern Mexico.",
    ]),
    q("medium", "Which London club's win over Manchester City in June 2020 made Liverpool champions mathematically?", ["Chelsea"], [
      "They won 2-1 at Stamford Bridge.", "Willian and Christian Pulisic scored.", "They play in blue.",
    ]),
    q("hard", "Which Liverpool training ground in West Derby was the first team's base until 2020?", ["Melwood"], [
      "It was used by Bill Shankly's side.", "The club moved to a new base in Kirkby.", "Its name rhymes with a type of forest and wood.",
    ]),
  ],
  zabaleta: [
    q("easy", "Which Chinese capital hosted the 2008 Olympic final in which Zabaleta's Argentina beat Nigeria?", ["Beijing"], [
      "The final was played at the Bird's Nest.", "Angel Di Maria scored the only goal.", "It hosted the 2022 Winter Olympics too.",
    ]),
    q("medium", "Which Croatian manager was in charge of West Ham when Zabaleta joined in 2015?", ["Slaven Bilic", "Bilic"], [
      "He had managed Croatia at Euro 2008.", "He played for West Ham as a defender in the late 1990s.", "He led the club in their final season at Upton Park.",
    ]),
    q("medium", "In which capital city was Zabaleta born in 1985?", ["Buenos Aires"], [
      "It lies on the Rio de la Plata.", "It is known as the birthplace of tango.", "It is the capital of Argentina.",
    ]),
    q("hard", "Which manager led Zabaleta's Espanyol to the 2007 UEFA Cup final?", ["Ernesto Valverde", "Valverde"], [
      "He would later manage Barcelona to two league titles.", "He had played for Barcelona and Espanyol.", "He later coached Athletic Bilbao.",
    ]),
  ],
  cancelo: [
    q("easy", "Which Portuguese city hosted the 2021 Champions League final that Cancelo's City lost to Chelsea?", ["Porto"], [
      "The final was played at the Estadio do Dragao.", "It is a northern city on the Douro river.", "It is famous for its port wine.",
    ]),
    q("medium", "Which Portuguese coach managed Valencia in 2014-15 when Cancelo arrived on loan?", ["Nuno Espirito Santo", "Nuno"], [
      "He was a former goalkeeper for Porto.", "He later managed Wolves in the Premier League.", "He also coached Tottenham and Nottingham Forest.",
    ]),
    q("medium", "In which town across the Tagus from Lisbon was Cancelo born?", ["Barreiro"], [
      "It lies on the south bank of the river.", "It was historically an industrial and railway town.", "Its local club is Barreirense.",
    ]),
    q("hard", "Which Singaporean businessman bought Valencia in 2014, the year Cancelo arrived?", ["Peter Lim", "Lim"], [
      "He owns several football-related businesses.", "He was previously a stakeholder in Manchester United.", "He made his fortune in Singapore.",
    ]),
  ],
  gerrard: [
    q("easy", "Which Welsh city hosted the 2006 FA Cup final in which Gerrard scored a stunning late equaliser?", ["Cardiff"], [
      "The match was played at the Millennium Stadium.", "It is the capital of Wales.", "It is also home to a Premier League club.",
    ]),
    q("medium", "Which Chelsea striker scored the winner after Gerrard slipped at Anfield in April 2014?", ["Demba Ba", "Ba"], [
      "He was a Senegalese forward formerly of Newcastle.", "He scored in a 2-0 win for Jose Mourinho's side.", "His surname is shared with a famous Senegalese singer.",
    ]),
    q("medium", "Which country was awarded a goal-line decision that wrongly cost them a goal against Gerrard's England at Euro 2012?", ["Ukraine"], [
      "England won 1-0 in Donetsk.", "John Terry cleared the ball off the line.", "Kyiv is their capital.",
    ]),
    q("hard", "In which Merseyside town was Gerrard born in 1980?", ["Whiston"], [
      "It lies in the Metropolitan Borough of Knowsley.", "It is close to Huyton and Prescot.", "It is where he grew up before moving to Huyton.",
    ]),
  ],
  lampard: [
    q("easy", "Which west London stadium was Lampard's home ground for most of his Chelsea career?", ["Stamford Bridge"], [
      "It has held Chelsea's home games since 1905.", "It is located in Fulham.", "Its name includes a type of crossing.",
    ]),
    q("medium", "Which country did Lampard score against in England's opening match at Euro 2004?", ["France"], [
      "He scored with a header before half-time.", "Zinedine Zidane scored twice late on to turn the game around.", "Les Bleus.",
    ]),
    q("medium", "Which French club knocked Lampard's Chelsea out of the 2004 Champions League semi-finals?", ["Monaco", "AS Monaco"], [
      "The club was coached by Didier Deschamps.", "They went on to lose the final to Porto.", "They are based in the Mediterranean principality.",
    ]),
    q("hard", "In which Essex town was Lampard born in 1978?", ["Romford"], [
      "It is part of the London Borough of Havering.", "It is famous for its market.", "Its nickname is the Gateway to Essex.",
    ]),
  ],
  scholes: [
    q("easy", "Which German club did Manchester United beat in the 1999 Champions League final that Scholes missed through suspension?", ["Bayern Munich", "Bayern"], [
      "United scored twice in injury time.", "The match was played at the Camp Nou.", "Their stadium is the Allianz Arena.",
    ]),
    q("medium", "Which Italian club's second-leg booking in Turin ruled Scholes out of the 1999 final?", ["Juventus"], [
      "United came back from 2-0 down in the match.", "Their ground at the time was the Delle Alpi.", "The club is known as the Old Lady.",
    ]),
    q("medium", "Which England manager gave Scholes his senior debut in 1997?", ["Glenn Hoddle", "Hoddle"], [
      "He had been a flair midfielder for Tottenham.", "He also managed Swindon and Chelsea.", "He was sacked in 1999 after controversial comments.",
    ]),
    q("hard", "In which Greater Manchester city was Scholes born in 1974?", ["Salford"], [
      "It lies on the River Irwell.", "It is home to MediaCityUK.", "It is adjacent to Manchester city centre.",
    ]),
  ],
  vieira: [
    q("easy", "Which north London stadium was Vieira's home ground throughout his Arsenal career?", ["Highbury"], [
      "It was the club's home from 1913 to 2006.", "It was known for its marble halls and art-deco East Stand.", "The Clock End and North Bank were famous ends.",
    ]),
    q("medium", "Which Irish captain famously clashed with Vieira in the Highbury tunnel before a 2005 match?", ["Roy Keane", "Keane"], [
      "He captained Manchester United for years.", "He later managed Sunderland and Ipswich.", "He was a Cork-born midfield enforcer.",
    ]),
    q("medium", "Which suburb of Paris hosted the 1998 World Cup final in which Vieira played?", ["Saint-Denis", "Saint Denis"], [
      "It is home to the Stade de France.", "It lies north of the French capital.", "It is the burial place of French kings.",
    ]),
    q("hard", "Which Paris suburb did Vieira grow up in after moving from Dakar as a boy?", ["Trappes"], [
      "It is in the Yvelines department.", "It lies south-west of Paris near Versailles.", "It is also the hometown of Nicolas Anelka's family.",
    ]),
  ],
  makelele: [
    q("easy", "Which Glasgow stadium hosted the 2002 Champions League final in which Makelele's Real Madrid beat Bayer Leverkusen?", ["Hampden Park", "Hampden"], [
      "Zinedine Zidane scored a famous volley there.", "It is Scotland's national stadium.", "It is located in the south of Glasgow.",
    ]),
    q("medium", "Which Italian manager signed Makelele for Chelsea in 2003?", ["Claudio Ranieri", "Ranieri"], [
      "He was nicknamed the Tinkerman.", "He had previously managed Valencia and Fiorentina.", "He later won the Premier League with Leicester.",
    ]),
    q("medium", "Which Real Madrid president's refusal to improve Makelele's contract preceded his 2003 move to Chelsea?", ["Florentino Perez", "Perez"], [
      "He was the architect of the Galacticos policy.", "He was an engineering and construction magnate.", "He signed Zidane, Figo and Beckham.",
    ]),
    q("hard", "Which long-serving Nantes coach developed Makelele's early career at the club in the 1990s?", ["Jean-Claude Suaudeau", "Suaudeau", "Coco Suaudeau"], [
      "He was nicknamed Coco.", "He was known for the jeu a la nantaise.", "He led Nantes to the 1995 French title.",
    ]),
  ],
  busquets: [
    q("easy", "Which stadium was Busquets' home ground throughout his Barcelona career?", ["Camp Nou", "Spotify Camp Nou"], [
      "It is the largest stadium in Europe.", "It has been used since 1957.", "Its name means New Field in Catalan.",
    ]),
    q("medium", "Which country did Busquets' Spain beat on penalties in the Euro 2012 semi-final?", ["Portugal"], [
      "Cristiano Ronaldo was left waiting to take a penalty.", "Cesc Fabregas scored the decisive spot-kick.", "Its capital is Lisbon.",
    ]),
    q("medium", "Which Italian city hosted Barcelona's 2009 Champions League final win over Manchester United?", ["Rome"], [
      "The final was played at the Stadio Olimpico.", "Lionel Messi headed the second goal.", "It is the capital of Italy.",
    ]),
    q("hard", "In which Catalan city was Busquets born in 1988?", ["Sabadell"], [
      "It lies in the province of Barcelona.", "It is an industrial city north of Barcelona.", "Its football club is nicknamed the Arlequinats.",
    ]),
  ],
  xabialonso: [
    q("easy", "Which stadium was Alonso's home ground during his five years at Liverpool?", ["Anfield"], [
      "It has been the club's home since 1892.", "It is known for The Kop.", "It is in the north of Liverpool.",
    ]),
    q("medium", "Which Turkish city hosted the 2005 Champions League final in which Alonso scored the rebound?", ["Istanbul"], [
      "The final was played at the Ataturk Olympic Stadium.", "Liverpool came back from 3-0 down.", "It straddles Europe and Asia.",
    ]),
    q("medium", "Which Austrian capital hosted Alonso's Spain in the Euro 2008 final?", ["Vienna"], [
      "The match was played at the Ernst Happel Stadium.", "Fernando Torres scored the winner.", "It is the capital of Austria.",
    ]),
    q("hard", "In which Basque town was Alonso born in 1981?", ["Tolosa"], [
      "It lies in the province of Gipuzkoa.", "It is famous for its Basque pastries and bean festival.", "It is close to San Sebastian.",
    ]),
  ],
  fabregas: [
    q("easy", "Which new stadium did Arsenal move into in 2006 while Fabregas was the club's midfield star?", ["Emirates Stadium", "Emirates"], [
      "It is located in Holloway in north London.", "It replaced Highbury as the club's home.", "It is sponsored by an airline.",
    ]),
    q("medium", "Which country did Fabregas' Spain beat on penalties in the Euro 2012 semi-final, with Fabregas scoring the winner?", ["Portugal"], [
      "The match finished 0-0 after extra time.", "Cristiano Ronaldo did not get to take a penalty.", "Lisbon is its capital.",
    ]),
    q("medium", "Which country did Fabregas' Spain beat 1-0 in the 2010 World Cup semi-final in Durban?", ["Germany"], [
      "Carles Puyol scored the winning header.", "They had beaten England and Argentina earlier in the tournament.", "Joachim Low coached the side.",
    ]),
    q("hard", "In which Catalan coastal town was Fabregas born in 1987?", ["Arenys de Mar"], [
      "It lies in the Maresme region.", "It is on the coast north-east of Barcelona.", "It has a fishing port and a Mediterranean beach.",
    ]),
  ],
  davidsilva: [
    q("easy", "Which Ukrainian capital hosted the Euro 2012 final in which Silva scored Spain's opening goal?", ["Kyiv", "Kiev"], [
      "The match was played at the Olympic Stadium.", "Spain won 4-0.", "It is the capital of Ukraine.",
    ]),
    q("medium", "Which London stadium hosted Silva's FA Cup final wins with Manchester City in 2011 and 2019?", ["Wembley Stadium", "Wembley"], [
      "It has an arch over the stadium.", "It is England's national stadium.", "It sits in north-west London.",
    ]),
    q("medium", "On which island in the Canaries was Silva born in 1986?", ["Gran Canaria"], [
      "It is part of an archipelago off north-west Africa.", "Its capital is Las Palmas.", "Its football club plays in La Liga.",
    ]),
    q("hard", "Which Dutchman managed Valencia when Silva won the 2008 Copa del Rey?", ["Ronald Koeman", "Koeman"], [
      "He scored a famous free-kick in the 1992 European Cup final.", "He played for Barcelona's Dream Team.", "He managed Southampton and Everton in England.",
    ]),
  ],
  debruyne: [
    q("easy", "Which Manchester stadium was De Bruyne's home ground during his City career?", ["Etihad Stadium", "Etihad"], [
      "It was built for the 2002 Commonwealth Games.", "It is in east Manchester.", "Its name comes from an airline sponsor.",
    ]),
    q("medium", "Which Turkish city hosted the 2023 Champions League final that De Bruyne's City won?", ["Istanbul"], [
      "The final was played at the Ataturk Olympic Stadium.", "Rodri scored the only goal.", "It straddles Europe and Asia.",
    ]),
    q("medium", "In which Belgian city was De Bruyne born in 1991?", ["Ghent", "Gent", "Drongen"], [
      "It lies in the Flemish region.", "It is known for its medieval castle, Gravensteen.", "It lies at the confluence of the Scheldt and Leie rivers.",
    ]),
    q("hard", "Which Belgian coach led Genk to the 2010-11 league title with De Bruyne in the squad?", ["Frank Vercauteren", "Vercauteren"], [
      "He had previously won titles with Anderlecht.", "He is a former Belgium international midfielder.", "He later managed Anderlecht and Genk in separate spells.",
    ]),
  ],
  ozil: [
    q("easy", "Which stadium was Ozil's home ground during his Arsenal career?", ["Emirates Stadium", "Emirates"], [
      "It opened in 2006.", "It is in Holloway.", "It replaced Highbury.",
    ]),
    q("medium", "In which German city was Ozil born in 1988?", ["Gelsenkirchen"], [
      "It lies in the Ruhr region.", "It is home to Schalke 04.", "The Veltins-Arena is located there.",
    ]),
    q("medium", "Which country did Ozil's Germany beat 4-1 in the 2010 World Cup round of sixteen in Bloemfontein?", ["England"], [
      "Frank Lampard had a shot ruled out despite crossing the line.", "Thomas Muller scored twice.", "Fabio Capello was the opposing manager.",
    ]),
    q("hard", "Which Spanish manager sidelined Ozil from Arsenal's squad in 2018-19?", ["Unai Emery", "Emery"], [
      "He had won the Europa League three times with Sevilla.", "He succeeded Arsene Wenger.", "He managed PSG before joining Arsenal.",
    ]),
  ],
  yayatoure: [
    q("easy", "Which stadium was Toure's home ground during his Barcelona career?", ["Camp Nou", "Spotify Camp Nou"], [
      "It is the largest stadium in Europe.", "It opened in 1957.", "Its name means New Field in Catalan.",
    ]),
    q("medium", "Which Central African country hosted the 2015 Africa Cup of Nations won by Toure's Ivory Coast?", ["Equatorial Guinea"], [
      "It replaced Morocco as hosts at short notice.", "The final was played in Bata.", "Malabo is its capital.",
    ]),
    q("medium", "Which Swedish manager coached Ivory Coast at the 2010 World Cup?", ["Sven-Goran Eriksson", "Eriksson"], [
      "He had previously managed England.", "He won Serie A with Lazio.", "He is nicknamed Svennis.",
    ]),
    q("hard", "In which Ivorian city was Toure born in 1983?", ["Bouake"], [
      "It is the second-largest city in the country.", "It lies in the centre of Ivory Coast.", "It was the rebel stronghold during the Ivorian civil war.",
    ]),
  ],
  essien: [
    q("easy", "Which stadium was Essien's home ground throughout his Chelsea career?", ["Stamford Bridge"], [
      "It has been Chelsea's home since 1905.", "It is located in Fulham.", "It is in west London.",
    ]),
    q("medium", "What is the nickname of Essien's Ghana national team?", ["Black Stars"], [
      "It is also the name of a star on Ghana's flag.", "The nickname refers to the symbol on the flag.", "Their shirts are usually white or yellow.",
    ]),
    q("medium", "On which Mediterranean island did Essien play for Bastia?", ["Corsica"], [
      "It lies north of Sardinia.", "It is a French island.", "Napoleon Bonaparte was born there.",
    ]),
    q("hard", "Which Lyon president sold Essien to Chelsea in 2005?", ["Jean-Michel Aulas", "Aulas"], [
      "He founded the software company Cegid.", "He has been president since 1987.", "He led the club to seven consecutive league titles.",
    ]),
  ],
  seedorf: [
    q("easy", "Which Milan stadium was Seedorf's home ground during his AC Milan career?", ["San Siro", "Giuseppe Meazza"], [
      "It is shared with Inter.", "It is officially named after a former footballer.", "It is one of Europe's most famous stadiums.",
    ]),
    q("medium", "Which Austrian capital hosted Seedorf's Ajax in the 1995 Champions League final?", ["Vienna"], [
      "The match was played at the Ernst Happel Stadium.", "Patrick Kluivert scored the winner.", "It is the capital of Austria.",
    ]),
    q("medium", "Which Dutch city hosted Seedorf's Real Madrid in the 1998 Champions League final?", ["Amsterdam"], [
      "The match was played at the home ground of Ajax.", "Predrag Mijatovic scored the only goal.", "It is the capital of the Netherlands.",
    ]),
    q("hard", "Which Dutch city did Seedorf's family move to when he was a boy?", ["Almere"], [
      "It is a planned city founded in 1976.", "It lies in the province of Flevoland.", "It was built on reclaimed land.",
    ]),
  ],
  gattuso: [
    q("easy", "Which stadium was Gattuso's home ground during his AC Milan career?", ["San Siro", "Giuseppe Meazza"], [
      "It is shared with Inter.", "It is officially named after a former footballer.", "It is one of Europe's most famous stadiums.",
    ]),
    q("medium", "Which Glasgow stadium was Gattuso's home ground at Rangers?", ["Ibrox", "Ibrox Stadium"], [
      "It was designed by Archibald Leitch.", "It is on the south side of the River Clyde.", "It is also known as the Home of Rangers.",
    ]),
    q("medium", "Which Tuscan club appointed Gattuso in June 2021 and saw him resign after a few weeks?", ["Fiorentina"], [
      "He left after a dispute over transfers.", "The club's home is the Stadio Artemio Franchi.", "They play in purple.",
    ]),
    q("hard", "In which Calabrian town was Gattuso born in 1978?", ["Corigliano Calabro", "Corigliano"], [
      "It lies in the province of Cosenza.", "It sits on the Ionian coast.", "It is known for its Ducal Castle.",
    ]),
  ],
};
