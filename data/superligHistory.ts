export type SuperligSeason = { season: string; champion: string; runnerUp: string; thirdPlace: string; topScorer: string; goals: number };
export type SuperligAllTimeEntry = { club: string; seasons: number; played: number; won: number; drawn: number; lost: number; goalsFor: number; goalsAgainst: number; points: number; titles: number };

// Season standings: https://derstarih.com/turkiye-super-lig-tarihi/
// Scorers: https://www.rsssf.org/tablest/turktops.html
// 1998-99 scoring total: https://www.worldfootball.net/goalgetter/tur-sueperlig-1998-1999/
const history = `1959|Fenerbahçe|Galatasaray|—|Metin Oktay|11
1959-60|Beşiktaş|Fenerbahçe|Galatasaray|Metin Oktay|33
1960-61|Fenerbahçe|Galatasaray|Beşiktaş|Metin Oktay|36
1961-62|Galatasaray|Fenerbahçe|Beşiktaş|Fikri Elma|21
1962-63|Galatasaray|Beşiktaş|Fenerbahçe|Metin Oktay|38
1963-64|Fenerbahçe|Beşiktaş|Galatasaray|Güven Önüt|19
1964-65|Fenerbahçe|Beşiktaş|Galatasaray|Metin Oktay|17
1965-66|Beşiktaş|Galatasaray|Gençlerbirliği|Ertan Adatepe|20
1966-67|Beşiktaş|Fenerbahçe|Galatasaray|Ertan Adatepe|18
1967-68|Fenerbahçe|Beşiktaş|Galatasaray|Fevzi Zemzem|19
1968-69|Galatasaray|Eskişehirspor|Beşiktaş|Metin Oktay|17
1969-70|Fenerbahçe|Eskişehirspor|Altay|Fethi Heper|13
1970-71|Galatasaray|Fenerbahçe|Göztepe|Ogün Altıparmak|16
1971-72|Galatasaray|Eskişehirspor|Fenerbahçe|Fethi Heper|20
1972-73|Galatasaray|Fenerbahçe|Eskişehirspor|Osman Arpacıoğlu|16
1973-74|Fenerbahçe|Beşiktaş|Boluspor|Cemil Turan|14
1974-75|Fenerbahçe|Galatasaray|Eskişehirspor|Ömer Kaner|14
1975-76|Trabzonspor|Fenerbahçe|Galatasaray|Cemil Turan / Ali Osman Renklibay|17
1976-77|Trabzonspor|Fenerbahçe|Altay|Necmi Perekli|18
1977-78|Fenerbahçe|Trabzonspor|Galatasaray|Cemil Turan|17
1978-79|Trabzonspor|Galatasaray|Fenerbahçe|Özer Umdu|15
1979-80|Trabzonspor|Fenerbahçe|Zonguldakspor|Mustafa Denizli / Bahtiyar Yorulmaz|12
1980-81|Trabzonspor|Adanaspor|Galatasaray|Bora Öztürk|15
1981-82|Beşiktaş|Trabzonspor|Fenerbahçe|Selçuk Yula|16
1982-83|Fenerbahçe|Trabzonspor|Galatasaray|Selçuk Yula|19
1983-84|Trabzonspor|Fenerbahçe|Galatasaray|Tarik Hodžić|16
1984-85|Fenerbahçe|Beşiktaş|Trabzonspor|Aykut Yiğit|20
1985-86|Beşiktaş|Galatasaray|Samsunspor|Tanju Çolak|33
1986-87|Galatasaray|Beşiktaş|Samsunspor|Tanju Çolak|25
1987-88|Galatasaray|Beşiktaş|Malatyaspor|Tanju Çolak|39
1988-89|Fenerbahçe|Beşiktaş|Galatasaray|Aykut Kocaman|29
1989-90|Beşiktaş|Fenerbahçe|Trabzonspor|Feyyaz Uçar|28
1990-91|Beşiktaş|Galatasaray|Trabzonspor|Tanju Çolak|31
1991-92|Beşiktaş|Fenerbahçe|Galatasaray|Aykut Kocaman|25
1992-93|Galatasaray|Beşiktaş|Trabzonspor|Tanju Çolak|27
1993-94|Galatasaray|Fenerbahçe|Trabzonspor|Bülent Uygun|22
1994-95|Beşiktaş|Trabzonspor|Galatasaray|Aykut Kocaman|27
1995-96|Fenerbahçe|Trabzonspor|Beşiktaş|Shota Arveladze|25
1996-97|Galatasaray|Beşiktaş|Fenerbahçe|Hakan Şükür|38
1997-98|Galatasaray|Fenerbahçe|Trabzonspor|Hakan Şükür|33
1998-99|Galatasaray|Beşiktaş|Fenerbahçe|Hakan Şükür|19
1999-00|Galatasaray|Beşiktaş|Gaziantepspor|Serkan Aykut|30
2000-01|Fenerbahçe|Galatasaray|Gaziantepspor|Okan Yılmaz|23
2001-02|Galatasaray|Fenerbahçe|Beşiktaş|Arif Erdem / İlhan Mansız|21
2002-03|Beşiktaş|Galatasaray|Gençlerbirliği|Okan Yılmaz|24
2003-04|Fenerbahçe|Trabzonspor|Beşiktaş|Zafer Biryol|25
2004-05|Fenerbahçe|Trabzonspor|Galatasaray|Fatih Tekke|31
2005-06|Galatasaray|Fenerbahçe|Beşiktaş|Gökhan Ünal|25
2006-07|Fenerbahçe|Beşiktaş|Galatasaray|Alex|19
2007-08|Galatasaray|Fenerbahçe|Beşiktaş|Semih Şentürk|17
2008-09|Beşiktaş|Sivasspor|Trabzonspor|Milan Baroš|20
2009-10|Bursaspor|Fenerbahçe|Galatasaray|Ariza Makukula|21
2010-11|Fenerbahçe|Trabzonspor|Bursaspor|Alex|28
2011-12|Galatasaray|Fenerbahçe|Trabzonspor|Burak Yılmaz|33
2012-13|Galatasaray|Fenerbahçe|Beşiktaş|Burak Yılmaz|24
2013-14|Fenerbahçe|Galatasaray|Beşiktaş|Aatif Chahechouhe|17
2014-15|Galatasaray|Fenerbahçe|Beşiktaş|Fernandão|22
2015-16|Beşiktaş|Fenerbahçe|Konyaspor|Mario Gómez|26
2016-17|Beşiktaş|İstanbul Başakşehir|Fenerbahçe|Vágner Love|23
2017-18|Galatasaray|Fenerbahçe|İstanbul Başakşehir|Bafétimbi Gomis|29
2018-19|Galatasaray|İstanbul Başakşehir|Beşiktaş|Mbaye Diagne|30
2019-20|İstanbul Başakşehir|Trabzonspor|Beşiktaş|Alexander Sørloth|24
2020-21|Beşiktaş|Galatasaray|Fenerbahçe|Aaron Boupendza|22
2021-22|Trabzonspor|Fenerbahçe|Konyaspor|Umut Bozok|20
2022-23|Galatasaray|Fenerbahçe|Beşiktaş|Enner Valencia|29
2023-24|Galatasaray|Fenerbahçe|Trabzonspor|Mauro Icardi|25
2024-25|Galatasaray|Fenerbahçe|Samsunspor|Victor Osimhen|26
2025-26|Galatasaray|Fenerbahçe|Trabzonspor|Eldor Shomurodov / Paul Onuachu|22`;

export const superligSeasons: SuperligSeason[] = history.split("\n").map((line) => {
  const [season, champion, runnerUp, thirdPlace, topScorer, goals] = line.split("|");
  return { season, champion, runnerUp, thirdPlace, topScorer, goals: Number(goals) };
});

// https://www.rsssf.org/tablest/tur59.html
export const superlig1959Groups = [
  {
    season: "1959", name: "Kırmızı Grup (Red Group)",
    rows: [
      { club: "Galatasaray", played: 14, won: 7, drawn: 6, lost: 1, goalsFor: 18, goalsAgainst: 7, points: 20 },
      { club: "Vefa", played: 14, won: 7, drawn: 6, lost: 1, goalsFor: 21, goalsAgainst: 10, points: 20 },
      { club: "Ankara Demirspor", played: 14, won: 4, drawn: 8, lost: 2, goalsFor: 12, goalsAgainst: 11, points: 16 },
      { club: "Göztepe", played: 14, won: 5, drawn: 5, lost: 4, goalsFor: 23, goalsAgainst: 21, points: 15 },
      { club: "Karagümrük", played: 14, won: 4, drawn: 4, lost: 6, goalsFor: 17, goalsAgainst: 17, points: 12 },
      { club: "Karşıyaka", played: 14, won: 2, drawn: 6, lost: 6, goalsFor: 13, goalsAgainst: 21, points: 10 },
      { club: "Gençlerbirliği", played: 14, won: 1, drawn: 8, lost: 5, goalsFor: 10, goalsAgainst: 18, points: 10 },
      { club: "Adalet", played: 14, won: 1, drawn: 7, lost: 6, goalsFor: 12, goalsAgainst: 21, points: 9 },
    ],
  },
  {
    season: "1959", name: "Beyaz Grup (White Group)",
    rows: [
      { club: "Fenerbahçe", played: 14, won: 12, drawn: 2, lost: 0, goalsFor: 29, goalsAgainst: 7, points: 26 },
      { club: "Beşiktaş", played: 14, won: 8, drawn: 2, lost: 4, goalsFor: 22, goalsAgainst: 16, points: 18 },
      { club: "Altay", played: 14, won: 5, drawn: 5, lost: 4, goalsFor: 18, goalsAgainst: 16, points: 15 },
      { club: "İzmirspor", played: 14, won: 4, drawn: 5, lost: 5, goalsFor: 11, goalsAgainst: 12, points: 13 },
      { club: "Ankaragücü", played: 14, won: 5, drawn: 3, lost: 6, goalsFor: 16, goalsAgainst: 19, points: 13 },
      { club: "Hacettepe", played: 14, won: 5, drawn: 1, lost: 8, goalsFor: 14, goalsAgainst: 20, points: 11 },
      { club: "Beykoz", played: 14, won: 3, drawn: 4, lost: 7, goalsFor: 17, goalsAgainst: 21, points: 10 },
      { club: "İstanbulspor", played: 14, won: 1, drawn: 4, lost: 9, goalsFor: 6, goalsAgainst: 22, points: 6 },
    ],
  },
];

// The cumulative table is deliberately limited to entries with cross-checked totals; season counts and match totals require a single consistent end-of-season source.
export const superligAllTime: SuperligAllTimeEntry[] = [
  { club: "Fenerbahçe", seasons: 68, played: 2276, won: 1314, drawn: 586, lost: 376, goalsFor: 4135, goalsAgainst: 2023, points: 4528, titles: 19 },
  { club: "Galatasaray", seasons: 68, played: 2276, won: 1316, drawn: 555, lost: 405, goalsFor: 4089, goalsAgainst: 2005, points: 4503, titles: 26 },
  { club: "Beşiktaş", seasons: 68, played: 2273, won: 1226, drawn: 615, lost: 432, goalsFor: 3740, goalsAgainst: 1997, points: 4293, titles: 16 },
  { club: "Trabzonspor", seasons: 52, played: 1765, won: 882, drawn: 477, lost: 406, goalsFor: 2767, goalsAgainst: 1762, points: 3123, titles: 7 },
];

