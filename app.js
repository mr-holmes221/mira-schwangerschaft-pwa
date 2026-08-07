/* MIRA – privacy-first pregnancy PWA. No third-party libraries, ads, analytics or network calls. */
(() => {
  'use strict';

  const STORAGE_KEY = 'mira-pregnancy-v1';
  const DAY = 86400000;
  const app = document.getElementById('app');

  const icons = {
    home: '⌂', baby: '◉', learn: '✦', safe: '✓', track: '⌁', settings: '⚙', search: '⌕', close: '×', next: '›'
  };

  const weekData = {
    4:{length:'≈ 1 mm',weight:'< 1 g',size:'Mohnsamen',title:'Der Anfang nimmt Form an',facts:['Die befruchtete Eizelle hat sich in der Gebärmutter eingenistet.','Aus drei Zellschichten entstehen später Organe, Nervensystem, Muskeln und Haut.','Plazenta und Fruchtblase beginnen sich zu entwickeln.'],body:'Viele bemerken noch nichts. Ziehen, Müdigkeit oder empfindliche Brüste können auftreten.'},
    5:{length:'≈ 2 mm',weight:'< 1 g',size:'Sesamkorn',title:'Das Nervensystem startet',facts:['Das Neuralrohr, die frühe Anlage von Gehirn und Rückenmark, bildet sich.','Das winzige Herzrohr beginnt sich zu entwickeln.','Die Grundlagen für wichtige Organe werden angelegt.'],body:'Hormone steigen schnell. Müdigkeit, häufigeres Wasserlassen und Übelkeit sind möglich.'},
    6:{length:'≈ 5 mm',weight:'< 1 g',size:'Linse',title:'Ein winziger Herzschlag',facts:['Die Herzanlage kann bereits rhythmisch schlagen.','Knospen für Arme und Beine werden sichtbar.','Augen- und Ohrenanlagen beginnen sich zu formen.'],body:'Gerüche können intensiver wirken. Kleine, regelmäßige Mahlzeiten helfen manchen gegen Übelkeit.'},
    7:{length:'≈ 10 mm',weight:'< 1 g',size:'Heidelbeere',title:'Gehirnwachstum im Eiltempo',facts:['Das Gehirn entwickelt sich besonders rasch.','Arme und Beine werden länger, Hände und Füße sind noch paddelförmig.','Leber und Nierenanlagen arbeiten an ihrer weiteren Reifung.'],body:'Erschöpfung ist im ersten Trimester häufig und kein Zeichen mangelnder Fitness.'},
    8:{length:'≈ 16 mm',weight:'≈ 1 g',size:'Himbeere',title:'Erste kleine Bewegungen',facts:['Finger und Zehen beginnen sich voneinander abzugrenzen.','Der Embryo bewegt sich bereits, auch wenn es noch nicht spürbar ist.','Das Gesicht wird erkennbarer; Augenlider entstehen.'],body:'Die Gebärmutter wächst, ist von außen aber meist noch kaum sichtbar.'},
    9:{length:'≈ 23 mm',weight:'≈ 2 g',size:'Kirsche',title:'Immer menschlicher',facts:['Der kleine „Schwanz“ ist nahezu verschwunden.','Gelenke an Knien und Ellbogen entstehen.','Die wichtigsten Organsysteme sind angelegt und reifen weiter.'],body:'Übelkeit erreicht bei vielen rund um diese Wochen ihren Höhepunkt – sie wird oft später leichter.'},
    10:{length:'≈ 31 mm',weight:'≈ 4 g',size:'Erdbeere',title:'Vom Embryo zum Fötus',facts:['Ab jetzt wird medizinisch meist vom Fötus gesprochen.','Finger und Zehen sind deutlicher getrennt.','Zahnknospen und äußere Ohrstrukturen entwickeln sich.'],body:'Das Blutvolumen beginnt zuzunehmen. Ausreichend trinken und langsam aufstehen kann Kreislaufbeschwerden reduzieren.'},
    11:{length:'≈ 41 mm',weight:'≈ 7 g',size:'Feige',title:'Viele Details entstehen',facts:['Nägel und Haarfollikel werden angelegt.','Der Kopf ist noch sehr groß im Verhältnis zum Körper.','Schluckbewegungen und kleine Körperbewegungen werden häufiger.'],body:'Verdauung kann langsamer werden. Ballaststoffe, Flüssigkeit und Bewegung helfen oft.'},
    12:{length:'≈ 54 mm',weight:'≈ 14 g',size:'Limette',title:'Das erste Trimester endet bald',facts:['Reflexe entwickeln sich, Hände können sich öffnen und schließen.','Nieren produzieren Urin, der ins Fruchtwasser gelangt.','Die Plazenta übernimmt zunehmend die Versorgung.'],body:'Bei vielen lassen Übelkeit und extreme Müdigkeit in den nächsten Wochen nach – aber nicht bei allen.'},
    13:{length:'≈ 74 mm',weight:'≈ 23 g',size:'Pflaume',title:'Wachstum wird zum Hauptprogramm',facts:['Knochen beginnen stärker zu verhärten.','Die Stimmbänder entwickeln sich.','Individuelle Gesichtszüge werden deutlicher.'],body:'Das zweite Trimester beginnt. Energie und Appetit können zurückkehren.'},
    14:{length:'≈ 85 mm',weight:'≈ 43 g',size:'Zitrone',title:'Mimik im Training',facts:['Gesichtsmuskeln ermöglichen erste Grimassen.','Die Leber beginnt Gallenflüssigkeit zu bilden.','Feine Körperbehaarung, die Lanugo, kann entstehen.'],body:'Die Gebärmutter steigt aus dem Becken auf; ein kleiner Bauch kann sichtbar werden.'},
    15:{length:'≈ 10 cm',weight:'≈ 70 g',size:'Apfel',title:'Hören wird vorbereitet',facts:['Die Knochen des Innenohrs reifen.','Das Skelett ist im Ultraschall zunehmend sichtbar.','Das Baby übt Saugen und Schlucken.'],body:'Mehr Durchblutung kann zu verstopfter Nase oder Zahnfleischbluten führen.'},
    16:{length:'≈ 12 cm',weight:'≈ 100 g',size:'Avocado',title:'Stärkere Bewegungen',facts:['Muskeln und Nervensystem arbeiten koordinierter zusammen.','Augen bewegen sich langsam, obwohl die Lider geschlossen sind.','Manche Mehrgebärende spüren bereits erste zarte Bewegungen.'],body:'Rücken und Becken profitieren häufig von moderater Kraft- und Stabilitätsarbeit.'},
    17:{length:'≈ 13 cm',weight:'≈ 140 g',size:'Birne',title:'Ein eigenes Fettdepot beginnt',facts:['Braunes Fett beginnt sich zu bilden und hilft später bei der Wärmeversorgung.','Die Nabelschnur wird kräftiger.','Das Gehör entwickelt sich weiter.'],body:'Die Haut kann sich verändern; Pigmentierungen werden durch Hormone begünstigt.'},
    18:{length:'≈ 14 cm',weight:'≈ 190 g',size:'Paprika',title:'Geräusche kommen an',facts:['Das Baby kann zunehmend Geräusche und den Herzschlag der Mutter wahrnehmen.','Nerven werden mit schützender Myelinschicht umhüllt.','Bewegungen werden zielgerichteter.'],body:'Zwischen SSW 18 und 22 ist in Österreich ein Ultraschall im Eltern-Kind-Pass vorgesehen.'},
    19:{length:'≈ 15 cm',weight:'≈ 240 g',size:'Mango',title:'Schutz für die Haut',facts:['Käseschmiere schützt die empfindliche Haut im Fruchtwasser.','Die Sinnesbereiche im Gehirn differenzieren sich.','Bei weiblichen Föten sind bereits viele unreife Eizellen vorhanden.'],body:'Ziehende Schmerzen an den Mutterbändern sind bei Bewegung häufig, starke oder anhaltende Schmerzen gehören abgeklärt.'},
    20:{length:'≈ 26 cm',weight:'≈ 300 g',size:'Banane',title:'Halbzeit',facts:['Die Körperproportionen werden ausgeglichener.','Ein regelmäßiger Schlaf-Wach-Rhythmus beginnt.','Viele spüren nun deutlichere Bewegungen.'],body:'Der Energiebedarf steigt weniger stark als oft angenommen – Qualität zählt mehr als „für zwei“ zu essen.'},
    21:{length:'≈ 27 cm',weight:'≈ 360 g',size:'Karotte',title:'Geschmack im Fruchtwasser',facts:['Geschmacksrezeptoren sind aktiv.','Schlucken trainiert den Verdauungstrakt.','Knochenmark übernimmt zunehmend die Blutbildung.'],body:'Sodbrennen kann durch hormonell entspannte Muskulatur und den wachsenden Uterus zunehmen.'},
    22:{length:'≈ 28 cm',weight:'≈ 430 g',size:'Papaya',title:'Feine Sinne',facts:['Augenbrauen und Lider sind gut erkennbar.','Berührung wird intensiver wahrgenommen.','Die Lunge entwickelt ihre feinen Verzweigungen weiter.'],body:'Beckenbodenübungen können Kontinenz und Körpergefühl unterstützen – ohne maximal anzuspannen.'},
    23:{length:'≈ 29 cm',weight:'≈ 500 g',size:'Grapefruit',title:'Reaktion auf Stimmen',facts:['Vertraute Stimmen und Geräusche können Reaktionen auslösen.','Die Haut ist noch dünn und durchscheinend.','Lungenzellen beginnen wichtige Vorstufen für die spätere Atmung zu bilden.'],body:'Wadenkrämpfe sind häufig. Magnesium ist nicht automatisch nötig; Ernährung und ärztliche Abklärung zählen.'},
    24:{length:'≈ 30 cm',weight:'≈ 600 g',size:'Maiskolben',title:'Ein wichtiger Reifeschritt',facts:['Die Lunge bildet zunehmend Surfactant, das später die Lungenbläschen offen hält.','Das Gleichgewichtsorgan arbeitet weiter.','Das Gesicht ist weitgehend ausgebildet.'],body:'Ab jetzt wird die Wahrnehmung von Bewegungsmustern langsam relevanter; starre Kick-Zahlen sind meist erst später sinnvoll.'},
    25:{length:'≈ 35 cm',weight:'≈ 660 g',size:'Steckrübe',title:'Greifen und reagieren',facts:['Hände können greifen, auch die Nabelschnur.','Nasenstrukturen öffnen sich.','Startle-Reaktionen auf plötzliche Geräusche sind möglich.'],body:'Zwischen SSW 25 und 28 ist im österreichischen Programm eine weitere Laboruntersuchung vorgesehen.'},
    26:{length:'≈ 36 cm',weight:'≈ 760 g',size:'Zucchini',title:'Die Augen öffnen sich',facts:['Die Lider können sich erstmals öffnen.','Gehirnwellen werden komplexer.','Die Lunge übt Atembewegungen mit Fruchtwasser.'],body:'Schlafpositionen müssen nicht perfektionistisch sein. Seitlage ist später oft angenehmer; wacht man am Rücken auf, einfach umdrehen.'},
    27:{length:'≈ 37 cm',weight:'≈ 875 g',size:'Blumenkohl',title:'Ende des zweiten Trimesters',facts:['Das Nervensystem steuert Temperatur und Atmung zunehmend besser.','Das Baby erkennt Hell-Dunkel-Unterschiede.','Schluckauf kann als rhythmisches Zucken spürbar sein.'],body:'Kurzatmigkeit bei Belastung kann zunehmen. Plötzliche starke Atemnot oder Brustschmerz sind Warnzeichen.'},
    28:{length:'≈ 38 cm',weight:'≈ 1,0 kg',size:'Aubergine',title:'Das dritte Trimester beginnt',facts:['Die Gehirnoberfläche bildet deutlichere Furchen.','Fettpolster nehmen zu.','Augen können blinzeln und Licht wahrnehmen.'],body:'Bewegungen bekommen ein persönliches Muster. Eine deutliche Abnahme sollte zeitnah medizinisch abgeklärt werden.'},
    29:{length:'≈ 39 cm',weight:'≈ 1,15 kg',size:'Butternusskürbis',title:'Knochen brauchen Mineralstoffe',facts:['Knochen speichern mehr Kalzium, bleiben aber flexibel.','Muskeln werden kräftiger.','Das Gehirn reguliert erste Körperfunktionen immer besser.'],body:'Eisenbedarf ist erhöht. Supplemente sollten sich an Blutwerten und ärztlicher Empfehlung orientieren.'},
    30:{length:'≈ 40 cm',weight:'≈ 1,32 kg',size:'Kohlkopf',title:'Mehr Raum fürs Gehirn',facts:['Gehirnvolumen und Vernetzung wachsen stark.','Lanugo beginnt teilweise zu verschwinden.','Der Griff wird kräftiger.'],body:'In Österreich liegen Eltern-Kind-Pass-Untersuchung und Ultraschallfenster auch zwischen SSW 30 und 34.'},
    31:{length:'≈ 41 cm',weight:'≈ 1,5 kg',size:'Kokosnuss',title:'Fünf Sinne im Aufbau',facts:['Viele Sinnesreize können verarbeitet werden.','Die Pupillen reagieren auf Licht.','Fettreserven wachsen weiter.'],body:'Häufiges Wasserlassen und Schlafunterbrechungen sind typisch. Tagsüber trinken, abends etwas reduzieren kann helfen.'},
    32:{length:'≈ 42 cm',weight:'≈ 1,7 kg',size:'Chinakohl',title:'Üben für draußen',facts:['Atem-, Saug- und Schluckbewegungen werden koordiniert.','Finger- und Fußnägel sind gut entwickelt.','Die Haut wird glatter.'],body:'Jetzt lohnt sich ein konkreter Geburts- und Wochenbettplan inklusive Unterstützung im Alltag.'},
    33:{length:'≈ 44 cm',weight:'≈ 1,9 kg',size:'Ananas',title:'Antikörper auf dem Weg',facts:['Über die Plazenta gelangen schützende Antikörper zum Baby.','Das Skelett ist stabil, der Schädel bleibt beweglich.','Schlafphasen nehmen viel Zeit ein.'],body:'Schwellungen können normal sein. Plötzliche starke Schwellung mit Kopfschmerz oder Sehstörung ist ein Warnzeichen.'},
    34:{length:'≈ 45 cm',weight:'≈ 2,15 kg',size:'Honigmelone',title:'Lungenreife schreitet voran',facts:['Die Lunge ist deutlich reifer, entwickelt sich aber weiter.','Die Fingernägel reichen oft bis zu den Spitzen.','Das Baby lagert weiter Fett ein.'],body:'Geburtsvorbereitung darf praktisch sein: Wege, Tasche, Betreuung, Notfallnummern und Wünsche klären.'},
    35:{length:'≈ 46 cm',weight:'≈ 2,38 kg',size:'Cantaloupe',title:'Wenig Platz, kräftige Bewegungen',facts:['Drehungen werden schwieriger, Bewegungen bleiben aber wichtig.','Nieren und Leber sind weit entwickelt.','Das Unterhautfett macht den Körper runder.'],body:'Braxton-Hicks-Kontraktionen sind meist unregelmäßig und lassen bei Ruhe nach. Regelmäßige schmerzhafte Wehen abklären.'},
    36:{length:'≈ 48 cm',weight:'≈ 2,62 kg',size:'Romanasalat',title:'Fast geburtsbereit',facts:['Viele Babys drehen sich nun in Schädellage.','Käseschmiere und Lanugo nehmen häufig ab.','Saugen und Greifen sind kräftig.'],body:'Ab jetzt können Kontrollen enger werden. Fragen zur Geburt am besten schriftlich sammeln.'},
    37:{length:'≈ 49 cm',weight:'≈ 2,86 kg',size:'Mangoldbund',title:'Frühterm – nicht mehr frühgeboren',facts:['Ab 37+0 gilt eine Geburt meist nicht mehr als Frühgeburt.','Lunge und Gehirn reifen trotzdem bis zum Termin weiter.','Das Baby übt weiter Atmung und Saugen.'],body:'Geburtszeichen sind individuell. Ein Blasensprung, Blutung oder deutlich weniger Bewegung braucht Kontakt zur Geburtsstation.'},
    38:{length:'≈ 50 cm',weight:'≈ 3,08 kg',size:'Lauch',title:'Feinschliff',facts:['Fettreserven helfen nach der Geburt bei der Temperaturregulation.','Der Darm enthält Mekonium, den ersten Stuhl.','Das Nervensystem reift weiter.'],body:'Ruhe ist produktiv. Energie sparen und Hilfe annehmen ist Vorbereitung, nicht Untätigkeit.'},
    39:{length:'≈ 51 cm',weight:'≈ 3,29 kg',size:'kleiner Kürbis',title:'Der Termin rückt nahe',facts:['Die Plazenta versorgt das Baby weiterhin.','Schädelknochen bleiben für die Geburt beweglich.','Das Baby nimmt meist weiter etwas Gewicht zu.'],body:'Ein „Nestbautrieb“ kann auftauchen – schwere Arbeiten und riskante Höhen besser delegieren.'},
    40:{length:'≈ 52 cm',weight:'≈ 3,46 kg',size:'Wassermelone',title:'Rund um den errechneten Termin',facts:['Nur ein kleiner Teil der Babys kommt exakt am errechneten Termin.','Reife und Größe variieren stark.','Bewegungen bleiben bis zur Geburt wichtig.'],body:'Bei Unsicherheit lieber einmal mehr die Hebamme, Ordination oder Geburtsstation kontaktieren.'},
    41:{length:'≈ 52 cm',weight:'≈ 3,6 kg',size:'Jackfrucht',title:'Weiter gut überwacht',facts:['Das Baby ist bereit und wartet auf den Geburtsbeginn.','Haut und Nägel können nach dem Termin trockener bzw. länger sein.','Kontrollen beurteilen Versorgung, Fruchtwasser und Wohlbefinden.'],body:'Das Betreuungsteam legt individuell fest, wann engmaschiger kontrolliert oder eingeleitet wird.'},
    42:{length:'≈ 53 cm',weight:'≈ 3,7 kg',size:'große Wassermelone',title:'Individuelle Geburtsplanung',facts:['Die meisten Schwangerschaften enden vor oder in dieser Woche.','Die Entscheidung zur Einleitung richtet sich nach Befunden und lokalen Leitlinien.','Kontinuierliche medizinische Begleitung ist jetzt besonders wichtig.'],body:'Konkrete Empfehlungen kommen vom betreuenden Team; App-Information ersetzt hier keine Untersuchung.'}
  };

  const lessons = [
    {cat:'Baby',min:4,max:12,title:'Warum das Herz so früh schlägt',text:'Der frühe Kreislauf transportiert Sauerstoff und Nährstoffe, lange bevor ein voll ausgebildetes Herz existiert. Aus einem einfachen Herzrohr entsteht schrittweise ein komplexes Vier-Kammer-System.'},
    {cat:'Körper',min:4,max:16,title:'Müdigkeit ist echte biologische Arbeit',text:'Progesteron steigt, das Blutvolumen beginnt zuzunehmen und die Plazenta entsteht. Das kann sich wie eine ungewöhnlich tiefe Erschöpfung anfühlen – auch bei sehr fitten Menschen.'},
    {cat:'Ernährung',min:4,max:12,title:'Folsäure schützt in einer sehr frühen Phase',text:'Das Neuralrohr schließt sich früh. Deshalb wird Folsäure bereits vor der Schwangerschaft und bis zum Ende der 12. Woche empfohlen. Höhere Dosierungen gehören ärztlich abgestimmt.'},
    {cat:'Partner',min:4,max:42,title:'Die beste Hilfe ist oft konkret',text:'„Was brauchst du?“ kostet Energie. Besser: eine konkrete Aufgabe übernehmen – Essen organisieren, Termine notieren, Haushalt erledigen oder einfach Ruhe ermöglichen.'},
    {cat:'Mythos',min:4,max:42,title:'Man muss nicht für zwei essen',text:'Der Mehrbedarf an Energie ist deutlich kleiner als die Verdopplung. Nährstoffdichte, Eiweiß, Gemüse, Vollkorn und gute Fette sind wichtiger als große Portionen.'},
    {cat:'Sicherheit',min:4,max:42,title:'Pasteurisiert ist das Schlüsselwort',text:'Bei Milchprodukten senkt Pasteurisierung das Risiko relevanter Keime. Zusätzlich auf Kühlkette, Haltbarkeit und saubere Verarbeitung achten.'},
    {cat:'Körper',min:5,max:15,title:'Übelkeit ist häufig – aber behandelbar',text:'Schwangerschaftsübelkeit ist häufig und kann stark belasten. Kleine Mahlzeiten, trockene Snacks und ärztlich geprüfte Medikamente helfen. Bei kaum Flüssigkeit, Gewichtsverlust oder Kreislaufproblemen medizinisch melden.'},
    {cat:'Baby',min:8,max:18,title:'Bewegung beginnt lange vor dem Spüren',text:'Im Ultraschall können frühe Bewegungen sichtbar sein, Wochen bevor sie wahrgenommen werden. Erstgebärende spüren sie oft später als Menschen, die schon schwanger waren.'},
    {cat:'Mental',min:4,max:42,title:'Psychische Gesundheit gehört zur Vorsorge',text:'Depressive Symptome und Angst können während der Schwangerschaft auftreten. Frühe Hilfe ist sinnvoll und Behandlung ist möglich – auch medikamentös, wenn medizinisch angezeigt.'},
    {cat:'Körper',min:12,max:28,title:'Das Blutvolumen steigt deutlich',text:'Mehr Blut versorgt Plazenta und Körper. Dadurch arbeitet das Herz stärker; Puls, Wärmegefühl und leichte Kurzatmigkeit bei Belastung können zunehmen.'},
    {cat:'Baby',min:14,max:24,title:'Das Baby hört zuerst den Körper',text:'Bevor äußere Stimmen klar ankommen, hört das Baby vor allem Herzschlag, Blutfluss und Verdauungsgeräusche. Später werden Stimmen gedämpft durch Bauchdecke und Fruchtwasser wahrgenommen.'},
    {cat:'Bewegung',min:4,max:42,title:'Moderate Bewegung ist meist erwünscht',text:'Bei unkomplizierter Schwangerschaft ist regelmäßige Bewegung meist sinnvoll. Intensität, Sportart und individuelle Risiken mit dem Betreuungsteam abstimmen; Sturz- und Kontaktrisiken vermeiden.'},
    {cat:'Mythos',min:10,max:42,title:'Bauchform verrät nicht das Geschlecht',text:'Form und Größe hängen unter anderem von Körperbau, Muskulatur, Lage des Babys, Fruchtwassermenge und Schwangerschaftsanzahl ab – nicht zuverlässig vom Geschlecht.'},
    {cat:'Partner',min:12,max:32,title:'Termine gemeinsam vorbereiten',text:'Vor Untersuchungen drei Fragen notieren: Was ist heute wichtig? Welche Entscheidung steht an? Welche Beschwerden oder Medikamente müssen erwähnt werden?'},
    {cat:'Ernährung',min:12,max:42,title:'Eisen nicht blind hoch dosieren',text:'Der Bedarf steigt, aber Präparate können Nebenwirkungen verursachen und sind nicht immer nötig. Blutbild und Ferritin helfen bei der individuellen Entscheidung.'},
    {cat:'Baby',min:20,max:32,title:'Schlaf im Bauch ist anders',text:'Fötale Schlafphasen sind kurz und über den Tag verteilt. Aktivität am Abend fällt oft stärker auf, weil die Mutter zur Ruhe kommt und Bewegungen weniger überdeckt werden.'},
    {cat:'Körper',min:20,max:42,title:'Sodbrennen ist mechanisch und hormonell',text:'Progesteron entspannt den Schließmuskel am Mageneingang, später drückt die Gebärmutter zusätzlich. Kleinere Mahlzeiten, aufrechte Position und passende Arzneien können helfen.'},
    {cat:'Baby',min:24,max:42,title:'Lunge reift in vielen Schritten',text:'Verzweigungen, Lungenbläschen, Surfactant und Atemsteuerung entwickeln sich über Wochen. Auch kurz vor dem Termin laufen wichtige Reifungsprozesse weiter.'},
    {cat:'Praktisch',min:24,max:36,title:'Wochenbett ist ein Logistikprojekt',text:'Essen, Einkäufe, Wäsche, Besuchsregeln und Hilfe vorab planen. Entlastung schützt Erholung, Bindung und psychische Gesundheit.'},
    {cat:'Sicherheit',min:20,max:42,title:'Bewegungsmuster statt Vergleich',text:'Jedes Baby hat ein eigenes Aktivitätsmuster. Eine klare Abnahme gegenüber dem gewohnten Muster sollte zeitnah mit Hebamme oder Geburtsstation besprochen werden.'},
    {cat:'Geburt',min:28,max:42,title:'Ein Geburtsplan ist ein Gesprächswerkzeug',text:'Er ist keine Garantie für einen bestimmten Ablauf. Er hilft, Prioritäten, Ängste, Schmerztherapie und Kommunikation mit dem Team vorab zu klären.'},
    {cat:'Körper',min:28,max:42,title:'Schwellung ist nicht immer harmlos',text:'Leichte symmetrische Schwellungen sind häufig. Plötzliche starke Schwellung, heftiger Kopfschmerz, Oberbauchschmerz oder Sehstörung müssen rasch abgeklärt werden.'},
    {cat:'Partner',min:28,max:42,title:'Partner können Geburtsruhe schützen',text:'Reize reduzieren, Getränke anbieten, Positionen unterstützen, Wünsche kommunizieren und unnötige Entscheidungen abfangen – das sind konkrete Rollen.'},
    {cat:'Praktisch',min:30,max:42,title:'Nicht nur die Kliniktasche packen',text:'Auch Heimweg, Babyschale, Dokumente, Essen für die ersten Tage, Apotheke und Kontaktpersonen vorbereiten.'},
    {cat:'Mental',min:24,max:42,title:'Bindung muss nicht sofort magisch sein',text:'Nähe kann sofort entstehen oder langsam wachsen. Beides ist normal. Druck und idealisierte Erwartungen können den Start unnötig erschweren.'},
    {cat:'Geburt',min:34,max:42,title:'Übungswehen haben kein perfektes Muster',text:'Sie sind häufig unregelmäßig und verändern den Muttermund meist nicht relevant. Regelmäßige, stärker werdende Wehen oder Fruchtwasserabgang gehören mit der Geburtsstation besprochen.'}
  ];

  const safetyItems = [
    {name:'Alkohol',category:'Getränke',status:'red',short:'Nicht empfohlen',detail:'Für Alkohol ist in der Schwangerschaft keine sichere Menge bekannt. Am sichersten ist vollständiger Verzicht.'},
    {name:'Koffein',category:'Getränke',status:'yellow',short:'Menge begrenzen',detail:'Koffein aus Kaffee, Tee, Cola, Kakao und Energy-Drinks zusammenrechnen. Übliche Leitlinien empfehlen eine Begrenzung; individuelle Fragen ärztlich klären.'},
    {name:'Energy-Drinks',category:'Getränke',status:'red',short:'Besser vermeiden',detail:'Hoher Koffeingehalt und weitere stimulierende Inhaltsstoffe machen Energy-Drinks in der Schwangerschaft ungeeignet.'},
    {name:'Pasteurisierte Milch',category:'Milchprodukte',status:'green',short:'In Ordnung',detail:'Pasteurisierte oder hocherhitzte Milch ist grundsätzlich geeignet, sofern Kühlkette und Haltbarkeit stimmen.'},
    {name:'Rohmilchkäse',category:'Milchprodukte',status:'yellow',short:'Nur gut durcherhitzt',detail:'Rohmilchprodukte können Listerien enthalten. Hartkäse ist anders zu bewerten als weicher Rohmilchkäse; im Zweifel nur gut durcherhitzt essen.'},
    {name:'Weichkäse mit Rinde',category:'Milchprodukte',status:'yellow',short:'Vorsicht',detail:'Weichkäse kann ein höheres Listerienrisiko haben. Pasteurisierung, Rinde, Lagerung und Erhitzung beachten.'},
    {name:'Parmesan / Hartkäse',category:'Milchprodukte',status:'green',short:'Meist in Ordnung',detail:'Hartkäse hat wegen geringer Feuchtigkeit ein niedrigeres Risiko. Rinde entfernen und hygienisch lagern.'},
    {name:'Rohe Eier',category:'Eier',status:'yellow',short:'Besser vermeiden',detail:'Speisen mit rohen oder nicht ausreichend erhitzten Eiern können Salmonellen enthalten. Eier vollständig erhitzen oder pasteurisierte Produkte nutzen.'},
    {name:'Durchgegarte Eier',category:'Eier',status:'green',short:'In Ordnung',detail:'Vollständig gegarte Eier sind eine gute Protein- und Nährstoffquelle.'},
    {name:'Rohes Fleisch / Tatar',category:'Fleisch',status:'red',short:'Vermeiden',detail:'Rohes oder nicht durchgegartes Fleisch kann Toxoplasmen und andere Erreger übertragen.'},
    {name:'Prosciutto / Rohschinken',category:'Fleisch',status:'yellow',short:'Nicht roh empfohlen',detail:'Roh gereifte Fleischwaren werden in der Schwangerschaft meist gemieden. Sicherer ist vollständiges Durcherhitzen.'},
    {name:'Durchgegartes Fleisch',category:'Fleisch',status:'green',short:'In Ordnung',detail:'Fleisch vollständig durcherhitzen, getrennte Schneidebretter verwenden und Kühlkette beachten.'},
    {name:'Leber',category:'Fleisch',status:'red',short:'Vor allem früh vermeiden',detail:'Leber enthält sehr viel vorgebildetes Vitamin A. Das österreichische Gesundheitsportal empfiehlt sie im ersten Trimester nicht.'},
    {name:'Roher Fisch / Sushi',category:'Fisch',status:'red',short:'Vermeiden',detail:'Roher Fisch kann Parasiten und Keime enthalten. Gekochte vegetarische Varianten sind eine Alternative.'},
    {name:'Geräucherter Fisch',category:'Fisch',status:'yellow',short:'Nur gut erhitzt',detail:'Kalt geräucherter Fisch kann Listerien enthalten. Sicherer ist der Verzehr nach vollständigem Erhitzen.'},
    {name:'Lachs, gut gegart',category:'Fisch',status:'green',short:'Gute Wahl',detail:'Gut gegarter, quecksilberarmer Fisch liefert Eiweiß und Omega-3-Fettsäuren. Abwechslung bei Fischarten ist sinnvoll.'},
    {name:'Schwertfisch / Hai',category:'Fisch',status:'red',short:'Meiden',detail:'Große Raubfische können viel Quecksilber enthalten und werden in der Schwangerschaft gemieden.'},
    {name:'Shrimps, gut gegart',category:'Fisch',status:'green',short:'In Ordnung',detail:'Gut durchgegarte, frisch gelagerte Garnelen sind grundsätzlich geeignet.'},
    {name:'Ungewaschener Salat',category:'Pflanzlich',status:'red',short:'Gründlich waschen',detail:'Obst, Gemüse und Kräuter gründlich unter fließendem Wasser waschen; Erdreste entfernen.'},
    {name:'Tiefkühlbeeren',category:'Pflanzlich',status:'yellow',short:'Vorher erhitzen',detail:'Tiefkühlbeeren können Viren tragen. Vor dem Verzehr ausreichend erhitzen.'},
    {name:'Sprossen roh',category:'Pflanzlich',status:'red',short:'Vermeiden',detail:'Rohe Sprossen können trotz Waschen mit Keimen belastet sein. Nur gut durcherhitzt essen.'},
    {name:'Lakritz',category:'Süßes',status:'yellow',short:'Nur wenig',detail:'Größere Mengen Lakritz beziehungsweise Glycyrrhizin sind in der Schwangerschaft nicht empfehlenswert.'},
    {name:'Pfefferminztee',category:'Tee',status:'green',short:'In üblichen Mengen meist okay',detail:'Als normaler Tee in moderaten Mengen meist vertretbar. Bei starkem Sodbrennen kann Pfefferminze Beschwerden verstärken.'},
    {name:'Salbeitee',category:'Tee',status:'yellow',short:'Nicht regelmäßig hoch dosiert',detail:'Küchenübliche kleine Mengen unterscheiden sich von hoch konzentrierten Tees oder Extrakten. Regelmäßige Nutzung ärztlich abklären.'},
    {name:'Ingwer',category:'Tee',status:'green',short:'In üblichen Mengen meist okay',detail:'Ingwer kann gegen Übelkeit helfen. Hoch dosierte Präparate sollten mit Fachpersonal abgestimmt werden.'},
    {name:'Unbekannte Kräutermischung',category:'Tee',status:'yellow',short:'Zutaten prüfen',detail:'„Natürlich“ bedeutet nicht automatisch schwangerschaftsgeeignet. Einzelne Zutaten und Dosierungen prüfen.'},
    {name:'Ibuprofen',category:'Medikamente',status:'red',short:'Nicht eigenständig nehmen',detail:'NSAR wie Ibuprofen haben je nach Schwangerschaftsphase relevante Risiken. Nur nach ärztlicher Anweisung verwenden.'},
    {name:'Paracetamol',category:'Medikamente',status:'yellow',short:'Nur bei Bedarf und korrekt dosiert',detail:'Paracetamol gilt häufig als Mittel der Wahl, sollte aber nur so kurz und niedrig dosiert wie nötig und nach medizinischer Empfehlung genommen werden.'},
    {name:'Nahrungsergänzung mit Retinol',category:'Supplemente',status:'red',short:'Vermeiden',detail:'Keine hoch dosierten Vitamin-A-Präparate mit Retinol ohne klare ärztliche Indikation verwenden.'},
    {name:'Folsäure',category:'Supplemente',status:'green',short:'Früh empfohlen',detail:'Standardempfehlung: 400 µg täglich vor der Schwangerschaft und bis Ende der 12. Woche; Risikogruppen brauchen ärztlich festgelegte höhere Dosen.'}
  ];

  const supplements = [
    {name:'Folsäure',dose:'Typisch 400 µg/Tag bis Ende SSW 12',status:'Empfohlen',tone:'sage',text:'Bereits bei Kinderwunsch beginnen. Höhere Dosen gelten nur für bestimmte Risikosituationen und gehören ärztlich verordnet.',evidence:'NHS / internationale Leitlinien'},
    {name:'Jod',dose:'Individuell abklären',status:'Besprechen',tone:'amber',text:'Der Bedarf steigt. Jodiertes Salz, Milchprodukte und Fisch können beitragen. Präparate besonders bei Schilddrüsenerkrankungen nur nach ärztlicher Rücksprache.',evidence:'Österreichisches Gesundheitsportal'},
    {name:'Eisen',dose:'Nach Blutwerten',status:'Nicht pauschal',tone:'amber',text:'Eisenbedarf steigt, aber eine Ergänzung sollte sich an Blutbild, Ferritin, Ernährung und Verträglichkeit orientieren.',evidence:'Österreichisches Gesundheitsportal'},
    {name:'Vitamin D',dose:'Nach Versorgung und Blutwerten',status:'Individuell',tone:'amber',text:'Österreich empfiehlt keine generelle Einnahme für alle Schwangeren, sondern eine individuelle Beurteilung, besonders bei nachgewiesenem Mangel.',evidence:'Österreichisches Gesundheitsportal'},
    {name:'DHA / Omega-3',dose:'Bei wenig fettem Fisch besprechen',status:'Situativ',tone:'amber',text:'Ein bis zwei Portionen geeigneter Fisch pro Woche können DHA liefern. Bei geringem Fischverzehr kann ein Präparat sinnvoll sein.',evidence:'Österreichisches Gesundheitsportal'},
    {name:'Vitamin B12',dose:'Bei veganer Ernährung zwingend planen',status:'Ernährungsabhängig',tone:'amber',text:'Bei veganer Ernährung ist eine zuverlässige B12-Versorgung essenziell; Dosis und Kontrollen fachlich begleiten lassen.',evidence:'Ernährungsmedizinischer Standard'},
    {name:'Vitamin A als Retinol',dose:'Keine hoch dosierten Präparate',status:'Vermeiden',tone:'rose',text:'Zu viel vorgebildetes Vitamin A kann schaden. Produkte mit Retinol sowie Leber besonders im ersten Trimester meiden.',evidence:'Österreichisches Gesundheitsportal / NHS'}
  ];

  const sources = [
    {name:'Österreichisches Gesundheitsportal',desc:'Ernährung, Supplemente und Schwangerschaft',url:'https://www.gesundheit.gv.at/leben/eltern/schwangerschaft/gesund-schwanger/ernaehrung-schwangerschaft.html'},
    {name:'Österreich.gv.at',desc:'Eltern-Kind-Pass und Fristen',url:'https://www.oesterreich.gv.at/de/themen/familie_und_partnerschaft/eltern-kind-pass/Seite.082201'},
    {name:'Gesundheitsportal Österreich',desc:'Notruf 144 und Gesundheitsberatung 1450',url:'https://www.gesundheit.gv.at/service/notruf/notrufnummern.html'},
    {name:'NHS',desc:'Folsäure, Vitamin D und Vitamin A',url:'https://www.nhs.uk/best-start-in-life/pregnancy/vitamins-and-supplements-in-pregnancy/'},
    {name:'NHS',desc:'Ibuprofen in der Schwangerschaft',url:'https://www.nhs.uk/medicines/ibuprofen-for-adults/pregnancy-breastfeeding-and-fertility-while-taking-ibuprofen/'},
    {name:'WHO',desc:'Schwangerschaftsvorsorge und Warnzeichen',url:'https://www.who.int/tools/your-life-your-health/life-phase/pregnancy--birth-and-after-childbirth/keeping-well-during-pregnancy-and-after-childbirth'},
    {name:'NHS Inform',desc:'Entwicklung des Babys Woche für Woche',url:'https://www.nhsinform.scot/ready-steady-baby/pregnancy/your-baby-s-development/how-your-baby-develops-week-to-week/'}
  ];

  const appointmentTemplates = [
    {weekStart:1,weekEnd:16,title:'1. Eltern-Kind-Pass-Untersuchung',desc:'Geburtshilfliche Untersuchung und Labor; muss grundsätzlich bis Ende SSW 16 erfolgen.'},
    {weekStart:8,weekEnd:12,title:'1. vorgesehener Ultraschall',desc:'Lage, Entwicklung und Terminbeurteilung; nicht Voraussetzung für volles Kinderbetreuungsgeld.'},
    {weekStart:17,weekEnd:20,title:'2. Eltern-Kind-Pass-Untersuchung',desc:'Geburtshilfliche Untersuchung und interne Untersuchung.'},
    {weekStart:18,weekEnd:22,title:'2. vorgesehener Ultraschall',desc:'Biometrie, Fruchtwasser und Entwicklung.'},
    {weekStart:25,weekEnd:28,title:'3. Eltern-Kind-Pass-Untersuchung',desc:'Geburtshilfliche Untersuchung inklusive zweiter Laborphase.'},
    {weekStart:30,weekEnd:34,title:'4. Eltern-Kind-Pass-Untersuchung',desc:'Geburtshilfliche Untersuchung; zusätzlich vorgesehenes Ultraschallfenster.'},
    {weekStart:35,weekEnd:38,title:'5. Eltern-Kind-Pass-Untersuchung',desc:'Abschlusskontrolle im vorgesehenen Schwangerschaftsprogramm.'}
  ];

  const partnerActions = [
    'Heute eine Mahlzeit organisieren, ohne Rückfragen zu erzeugen.',
    'Eine konkrete Haushaltsaufgabe vollständig übernehmen.',
    'Zehn Minuten zuhören, ohne sofort Lösungen anzubieten.',
    'Die nächsten Termine prüfen und offene Fragen notieren.',
    'Für Wasser, Snacks und eine echte Ruhepause sorgen.',
    'Einen kleinen Spaziergang oder eine ruhige gemeinsame Pause anbieten.',
    'Besuchs- und Familienkommunikation abfangen.',
    'Ein praktisches Wochenbett-Thema planen: Essen, Wäsche oder Einkäufe.'
  ];

  const defaultState = {
    config: {dueDate:'', babyName:'Unser Baby', role:'both', initialized:false},
    view:'home', selectedWeek:null, safetyQuery:'', safetyFilter:'Alle',
    logs:[], favorites:[], modal:null, toast:null, installPrompt:null
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const next = {...defaultState, ...saved, config:{...defaultState.config, ...(saved?.config || {})}, view:'home', modal:null, toast:null, installPrompt:null};
      if (!isValidDateValue(next.config.dueDate)) next.config.initialized = false;
      if (!Array.isArray(next.logs)) next.logs = [];
      if (!Array.isArray(next.favorites)) next.favorites = [];
      return next;
    } catch { return structuredClone(defaultState); }
  }

  function persist() {
    try {
      const safe = {...state};
      delete safe.modal; delete safe.toast; delete safe.installPrompt;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    } catch { /* App remains usable where storage is blocked. */ }
  }

  function isValidDateValue(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
    const parsed = parseDate(value);
    return !Number.isNaN(parsed.getTime()) && dateKey(parsed) === value;
  }
  function dateOnly(date) { return new Date(date.getFullYear(), date.getMonth(), date.getDate()); }
  function dateKey(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
  function calendarDay(date) { return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY; }
  function parseDate(value) { const [y,m,d] = String(value).split('-').map(Number); return new Date(y,m-1,d); }
  function addDays(date, n) { const d = new Date(date); d.setDate(d.getDate()+n); return d; }
  function formatDate(date, opts={day:'2-digit',month:'short',year:'numeric'}) { return new Intl.DateTimeFormat('de-AT',opts).format(date); }
  function clamp(v,min,max){ return Math.max(min,Math.min(max,v)); }

  function pregnancy() {
    const due = parseDate(state.config.dueDate);
    const lmp = addDays(due,-280);
    const today = dateOnly(new Date());
    const diff = calendarDay(today) - calendarDay(lmp);
    const rawWeek = Math.floor(diff/7);
    const day = ((diff%7)+7)%7;
    const week = clamp(rawWeek,0,42);
    const displayWeek = clamp(week+1,1,42);
    const trimester = diff < 13*7 ? 1 : diff < 28*7 ? 2 : 3;
    const daysLeft = Math.max(0, Math.ceil((due-today)/DAY));
    const progress = clamp((diff/280)*100,0,100);
    return {due,lmp,today,diff,week,day,displayWeek,trimester,daysLeft,progress};
  }

  function activeWeek() {
    const p = pregnancy();
    return clamp(state.selectedWeek || p.displayWeek,4,42);
  }

  function daySeed() {
    const d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY);
  }

  function dailyLesson() {
    const w = pregnancy().displayWeek;
    const eligible = lessons.filter(x => w >= x.min && w <= x.max);
    return eligible[Math.abs(daySeed()) % eligible.length] || lessons[0];
  }

  function escapeHtml(value='') { return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }

  function render() {
    if (!state.config.initialized) return renderOnboarding();
    app.innerHTML = `<a class="skip-link" href="#main-content">Zum Inhalt springen</a><main class="page" id="main-content">${topbar()}${viewContent()}</main>${bottomNav()}${renderModal()}${state.toast ? `<div class="toast" role="status">${escapeHtml(state.toast)}</div>`:''}`;
    bindEvents();
    if (state.modal) requestAnimationFrame(() => document.querySelector('.modal-close')?.focus());
  }

  function topbar() {
    return `<header class="topbar">
      <div class="brand"><div class="brand-mark">M</div><div class="brand-copy"><strong>MIRA</strong><span>Schwangerschaft, klar erklärt</span></div></div>
      <button class="icon-button" data-action="settings" aria-label="Einstellungen">${icons.settings}</button>
    </header>`;
  }

  function bottomNav() {
    const items = [
      ['home',icons.home,'Heute'],['baby',icons.baby,'Baby'],['learn',icons.learn,'Wissen'],['safe',icons.safe,'Sicher?'],['track',icons.track,'Tracken']
    ];
    return `<nav class="bottom-nav" aria-label="Hauptnavigation">${items.map(([id,ic,label])=>`<button class="nav-item ${state.view===id?'active':''}" data-view="${id}" ${state.view===id?'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${ic}</span><span class="nav-label">${label}</span></button>`).join('')}</nav>`;
  }

  function viewContent() {
    switch(state.view){
      case 'baby': return babyView();
      case 'learn': return learnView();
      case 'safe': return safeView();
      case 'track': return trackView();
      case 'settings': return settingsView();
      default: return homeView();
    }
  }

  function homeView() {
    const p = pregnancy();
    const w = clamp(p.displayWeek,4,42);
    const wd = weekData[w];
    const lesson = dailyLesson();
    const action = partnerActions[Math.abs(daySeed()) % partnerActions.length];
    return `
      <section class="hero">
        <div class="hero-content">
          <div class="eyebrow">Heute · ${formatDate(p.today,{weekday:'long',day:'2-digit',month:'long'})}</div>
          <h1>${escapeHtml(state.config.babyName)}</h1>
          <p>${wd ? wd.title : 'Eure gemeinsame Reise'} · Errechneter Termin ${formatDate(p.due)}</p>
          <div class="week-row">
            <div class="week-big"><small>Schwangerschaft</small>${p.week}+${p.day}</div>
            <div class="baby-orbit"><div class="baby-glyph"></div></div>
          </div>
          <div class="progress-track" role="progressbar" aria-label="Schwangerschaftsfortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p.progress)}"><div class="progress-fill" style="width:${p.progress}%"></div></div>
          <div class="progress-labels"><span>Start</span><span>${Math.round(p.progress)} %</span><span>${p.daysLeft} Tage bis ET</span></div>
        </div>
      </section>

      <div class="section-head"><div><h2>Heute wichtig</h2><p>Ein schneller Überblick ohne Informationsflut</p></div></div>
      <section class="grid">
        <article class="card stat-card"><div class="stat-icon">◌</div><div><div class="stat-value">${wd?.size || '–'}</div><div class="stat-label">Größenvergleich · nur ungefähr</div></div></article>
        <article class="card stat-card"><div class="stat-icon">↗</div><div><div class="stat-value">${wd?.length || '–'}</div><div class="stat-label">ungefähre Länge</div></div></article>
        <article class="card full lesson-card">
          <div class="lesson-meta"><span class="pill rose">${escapeHtml(lesson.cat)}</span><span class="pill">3 Min.</span></div>
          <h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.text)}</p>
          <div class="action-row"><button class="button" data-view="learn">Mehr entdecken</button><button class="button secondary" data-action="favorite-lesson" aria-pressed="${state.favorites.includes(lesson.title)}">${state.favorites.includes(lesson.title)?'★ Gespeichert':'☆ Merken'}</button></div>
        </article>
        ${(state.config.role==='partner'||state.config.role==='both')?`<article class="card full"><div class="lesson-meta"><span class="pill sage">Partner-Impuls</span></div><h3>Konkrete Hilfe für heute</h3><p>${escapeHtml(action)}</p></article>`:''}
      </section>

      <div class="section-head"><div><h2>Diese Woche</h2><p>Was sich gerade entwickelt</p></div><button class="text-button" data-view="baby">Details</button></div>
      <article class="card development-card">
        <h3>SSW ${w}: ${escapeHtml(wd?.title || '')}</h3>
        <div class="fact-list">${(wd?.facts||[]).slice(0,2).map(f=>`<div class="fact"><div class="fact-dot">✓</div><p>${escapeHtml(f)}</p></div>`).join('')}</div>
      </article>

      <div class="section-head"><div><h2>Nächster Vorsorgepunkt</h2><p>Österreichischer Eltern-Kind-Pass</p></div></div>
      ${nextAppointmentCard()}

      <div class="section-head"><div><h2>Bei Warnzeichen</h2><p>Nicht in der App abwarten</p></div></div>
      ${emergencyAlert()}
    `;
  }

  function babyView() {
    const p = pregnancy();
    const w = activeWeek();
    const d = weekData[w];
    const scale = .72 + ((w-4)/38)*.38;
    const chips = Array.from({length:39},(_,i)=>i+4);
    return `<h1 class="page-title">Dein Baby</h1><p class="page-subtitle">Entwicklung Woche für Woche. Maße sind Durchschnittswerte und können deutlich variieren.</p>
      <div class="week-selector" aria-label="Schwangerschaftswoche auswählen">${chips.map(x=>`<button class="week-chip ${x===w?'active':''}" data-week="${x}" aria-pressed="${x===w}">SSW ${x}</button>`).join('')}</div>
      <article class="card development-card">
        <div class="development-visual"><div class="development-baby" style="--baby-scale:${scale}"></div></div>
        <div class="lesson-meta" style="margin-top:18px"><span class="pill rose">SSW ${w}</span><span class="pill">${escapeHtml(d.size)}</span></div>
        <h2 style="margin:0;font-size:28px;letter-spacing:-.04em">${escapeHtml(d.title)}</h2>
        <div class="measure-grid">
          <div class="measure"><strong>${escapeHtml(d.length)}</strong><span>Länge</span></div>
          <div class="measure"><strong>${escapeHtml(d.weight)}</strong><span>Gewicht</span></div>
          <div class="measure"><strong>${escapeHtml(d.size)}</strong><span>Vergleich</span></div>
        </div>
        <div class="fact-list">${d.facts.map(f=>`<div class="fact"><div class="fact-dot">✓</div><p>${escapeHtml(f)}</p></div>`).join('')}</div>
      </article>
      <div class="section-head"><div><h2>Im Körper</h2><p>Was werdende Mütter häufig bemerken</p></div></div>
      <article class="card"><p style="margin:0;color:#4d4844">${escapeHtml(d.body)}</p></article>
      <div class="alert" style="margin-top:14px"><div>i</div><div><strong>Kein Diagnosewerkzeug</strong><p>Entwicklung verläuft individuell. Ultraschall, Symptome und Laborwerte lassen sich nicht mit Größenvergleichen beurteilen.</p></div></div>`;
  }

  function learnView() {
    const p = pregnancy();
    const eligible = lessons.filter(x=>p.displayWeek>=x.min&&p.displayWeek<=x.max);
    const all = [...eligible, ...lessons.filter(x=>!eligible.includes(x))];
    return `<h1 class="page-title">Jeden Tag klüger</h1><p class="page-subtitle">Kompakte Erklärungen für Baby, Körper, Partner, Ernährung und Geburt.</p>
      <section class="grid">${all.map((l,i)=>`<article class="card ${i<2?'full':''}">
        <div class="lesson-meta"><span class="pill ${l.cat==='Sicherheit'?'amber':l.cat==='Partner'?'sage':'rose'}">${escapeHtml(l.cat)}</span><span class="pill">${l.min===4&&l.max===42?'jederzeit':`SSW ${l.min}–${l.max}`}</span></div>
        <h3>${escapeHtml(l.title)}</h3><p>${escapeHtml(l.text)}</p>
        <button class="text-button" data-action="toggle-favorite" data-title="${escapeHtml(l.title)}" aria-pressed="${state.favorites.includes(l.title)}">${state.favorites.includes(l.title)?'★ Gespeichert':'☆ Merken'}</button>
      </article>`).join('')}</section>`;
  }

  function safeView() {
    const filters = ['Alle',...new Set(safetyItems.map(x=>x.category))];
    const q = state.safetyQuery.toLowerCase().trim();
    const filtered = safetyItems.filter(x=>(state.safetyFilter==='Alle'||x.category===state.safetyFilter)&&(!q||`${x.name} ${x.category} ${x.short}`.toLowerCase().includes(q)));
    return `<h1 class="page-title">Kann ich das?</h1><p class="page-subtitle">Schnelle Orientierung zu Lebensmitteln, Getränken, Medikamenten und Supplementen.</p>
      <div class="search-box"><span class="search-symbol">${icons.search}</span><input id="safety-search" value="${escapeHtml(state.safetyQuery)}" placeholder="z. B. Parmesan, Ingwer, Ibuprofen" autocomplete="off"></div>
      <div class="filter-row" aria-label="Kategorien">${filters.map(f=>`<button class="filter-chip ${state.safetyFilter===f?'active':''}" data-filter="${escapeHtml(f)}" aria-pressed="${state.safetyFilter===f}">${escapeHtml(f)}</button>`).join('')}</div>
      <div class="safety-list">${filtered.length?filtered.map(x=>`<button class="safety-item" data-safety="${escapeHtml(x.name)}"><span class="status-dot ${x.status}" aria-hidden="true">${x.status==='green'?'✓':x.status==='yellow'?'!':'×'}</span><span class="safety-copy"><strong>${escapeHtml(x.name)}</strong><span>${escapeHtml(x.short)} · ${escapeHtml(x.category)}</span></span><span class="chevron" aria-hidden="true">›</span></button>`).join(''):`<div class="empty-state">Kein passender Eintrag. Zutaten oder Produktbezeichnung genauer prüfen und im Zweifel medizinisch nachfragen.</div>`}</div>
      <div class="alert" style="margin-top:18px"><div>i</div><div><strong>Produktdetails entscheiden</strong><p>Erhitzung, Pasteurisierung, Menge, Schwangerschaftswoche, Vorerkrankungen und konkrete Inhaltsstoffe können die Bewertung ändern.</p></div></div>`;
  }

  function trackView() {
    const todayKey = dateKey();
    const todayLog = state.logs.find(x=>x.date===todayKey) || {date:todayKey,nausea:3,energy:5,sleep:7,water:6,mood:3,note:''};
    const recent = [...state.logs].sort((a,b)=>a.date.localeCompare(b.date)).slice(-7);
    return `<h1 class="page-title">Wie geht es euch?</h1><p class="page-subtitle">Ein privates Tagebuch im Browser. Keine Cloud, keine Werbung, kein Tracking.</p>
      <article class="card">
        <h3>Heute · ${formatDate(new Date(),{day:'2-digit',month:'long'})}</h3>
        <div class="track-grid" style="margin-top:16px">
          ${rangeControl('nausea','Übelkeit',todayLog.nausea,0,10)}
          ${rangeControl('energy','Energie',todayLog.energy,0,10)}
          ${rangeControl('sleep','Schlafstunden',todayLog.sleep,0,12)}
          ${rangeControl('water','Gläser Wasser',todayLog.water,0,15)}
        </div>
        <div class="form-group" style="margin-top:18px"><span class="field-label">Stimmung</span><div class="mood-row" role="group" aria-label="Stimmung">${['sehr schlecht','schlecht','neutral','gut','sehr gut'].map((label,i)=>`<button class="mood-button ${todayLog.mood===i+1?'active':''}" data-mood="${i+1}" aria-label="${label}" aria-pressed="${todayLog.mood===i+1}">${['😞','🙁','😐','🙂','😊'][i]}</button>`).join('')}</div></div>
        <div class="form-group"><label for="note">Notiz</label><textarea class="field" id="note" rows="3" placeholder="Beschwerden, Fragen, schöne Momente …">${escapeHtml(todayLog.note||'')}</textarea></div>
        <button class="button wide" data-action="save-log">Heute speichern</button>
      </article>
      <div class="section-head"><div><h2>Letzte Einträge</h2><p>Übelkeit von 0 bis 10</p></div></div>
      <article class="card">${recent.length?`<div class="chart">${recent.map(x=>`<div class="chart-bar" style="height:${Math.max(5,x.nausea*10)}%" title="${x.nausea}/10"><span>${formatDate(parseDate(x.date),{day:'2-digit',month:'2-digit'})}</span></div>`).join('')}</div><div style="height:24px"></div>`:'<div class="empty-state">Noch keine Einträge. Der erste Wert erscheint nach dem Speichern.</div>'}</article>
      <div style="margin-top:16px">${emergencyAlert('Tracking ersetzt keine medizinische Hilfe')}</div>`;
  }

  function rangeControl(id,label,value,min,max) {
    return `<div class="track-input"><label for="${id}">${label}</label><div class="track-control"><input id="${id}" type="range" min="${min}" max="${max}" value="${value}" data-range="${id}"><span class="track-number" id="${id}-value">${value}</span></div></div>`;
  }

  function settingsView() {
    const p = pregnancy();
    return `<h1 class="page-title">Einstellungen</h1><p class="page-subtitle">Profil, Daten, Installation und medizinische Quellen.</p>
      <article class="card">
        <div class="form-group"><label for="babyName">Anzeigename</label><input class="field" id="babyName" value="${escapeHtml(state.config.babyName)}"></div>
        <div class="form-group"><label for="dueDate">Errechneter Geburtstermin</label><input class="field" id="dueDate" type="date" value="${escapeHtml(state.config.dueDate)}"></div>
        <div class="form-group"><span class="field-label">Ansicht</span><div class="segmented" role="group" aria-label="Ansicht">${[['pregnant','Schwangere'],['partner','Partner'],['both','Gemeinsam']].map(([id,l])=>`<button class="${state.config.role===id?'active':''}" data-role="${id}" aria-pressed="${state.config.role===id}">${l}</button>`).join('')}</div></div>
        <button class="button wide" data-action="save-settings">Einstellungen speichern</button>
      </article>
      <div class="section-head"><div><h2>Berechnung</h2></div></div>
      <article class="card compact"><p style="margin:0">Rechnerisch: <strong>${p.week}+${p.day}</strong> · Beginn ${formatDate(p.lmp)} · ET ${formatDate(p.due)}</p></article>
      <div class="section-head"><div><h2>Vorsorge Österreich</h2><p>Berechnete Zeitfenster</p></div></div>
      <div class="timeline">${appointmentTimeline()}</div>
      <div class="section-head"><div><h2>Supplement-Kompass</h2><p>Orientierung, keine Verordnung</p></div></div>
      <div class="supplement-list">${supplements.map(s=>`<article class="supplement-card"><div class="supplement-top"><div><h3>${escapeHtml(s.name)}</h3><div class="supplement-dose">${escapeHtml(s.dose)}</div></div><span class="pill ${s.tone}">${escapeHtml(s.status)}</span></div><p>${escapeHtml(s.text)}</p><div class="evidence">Basis: ${escapeHtml(s.evidence)}</div></article>`).join('')}</div>
      <div class="section-head"><div><h2>Daten & App</h2></div></div>
      <article class="card">
        <div class="action-row" style="margin-top:0"><button class="button" data-action="install">App installieren</button><button class="button secondary" data-action="export">Daten exportieren</button><button class="button ghost" data-action="sources">Quellen</button><button class="button danger" data-action="clear">Daten löschen</button></div>
        <p style="font-size:12px">Alle Eingaben liegen ausschließlich im lokalen Browserspeicher. Der Prototyp sendet keine Daten an Server.</p>
      </article>
      <div class="alert" style="margin-top:16px"><div>i</div><div><strong>Medizinischer Hinweis</strong><p>MIRA ist ein Informationsprototyp und kein Medizinprodukt. Diagnosen, Dosierungen und individuelle Entscheidungen gehören in ärztliche oder hebammengeleitete Betreuung.</p></div></div>`;
  }

  function nextAppointmentCard() {
    const p = pregnancy();
    const current = p.displayWeek;
    const next = appointmentTemplates.find(x=>x.weekEnd>=current) || appointmentTemplates.at(-1);
    const start = addDays(p.lmp,(next.weekStart-1)*7);
    const end = addDays(p.lmp,next.weekEnd*7-1);
    return `<article class="card compact"><div class="lesson-meta"><span class="pill amber">SSW ${next.weekStart}–${next.weekEnd}</span></div><h3>${escapeHtml(next.title)}</h3><p>${escapeHtml(next.desc)}</p><strong style="font-size:13px;color:var(--accent-dark)">${formatDate(start)} bis ${formatDate(end)}</strong></article>`;
  }

  function appointmentTimeline() {
    const p = pregnancy();
    return appointmentTemplates.map((x,i)=>{
      const start=addDays(p.lmp,(x.weekStart-1)*7), end=addDays(p.lmp,x.weekEnd*7-1);
      const current=p.displayWeek>=x.weekStart&&p.displayWeek<=x.weekEnd;
      return `<div class="timeline-item ${current?'current':''}"><div class="timeline-dot">${i+1}</div><div class="timeline-card"><h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.desc)}</p><span class="timeline-date">${formatDate(start)} – ${formatDate(end)}</span></div></div>`;
    }).join('');
  }

  function emergencyAlert(title = 'Rasch medizinisch abklären') {
    return `<aside class="alert danger" aria-label="Medizinische Warnzeichen"><div aria-hidden="true">!</div><div><strong>${escapeHtml(title)}</strong><p>Starke Blutung, heftige oder anhaltende Bauchschmerzen, Krampfanfall, schwere Atemnot, hohes Fieber, starke Kopfschmerzen mit Sehproblemen oder deutlich weniger Kindsbewegungen nicht in der App abwarten.</p><div class="emergency-actions"><a href="tel:144">Notfall: 144</a><a href="tel:1450">Gesundheitsberatung: 1450</a></div></div></aside>`;
  }

  function renderModal() {
    if (!state.modal) return '';
    let body=''; let title='';
    if (state.modal.type==='safety') {
      const x=safetyItems.find(i=>i.name===state.modal.name); title=x.name;
      body=`<div class="lesson-meta"><span class="pill ${x.status==='green'?'sage':x.status==='yellow'?'amber':'rose'}">${escapeHtml(x.short)}</span><span class="pill">${escapeHtml(x.category)}</span></div><p style="font-size:16px;line-height:1.55">${escapeHtml(x.detail)}</p><div class="alert"><div>i</div><div><strong>Im Zweifel konkret prüfen</strong><p>Marke, Zutatenliste, Lagerung, Erhitzung, Menge und individuelle Erkrankungen können relevant sein.</p></div></div>`;
    } else if (state.modal.type==='sources') {
      title='Medizinische Quellen'; body=`<div class="source-list">${sources.map(s=>`<a class="source-link" href="${s.url}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(s.name)}</strong><span>${escapeHtml(s.desc)}</span></a>`).join('')}</div><p class="source-note">Quellenlinks zuletzt geprüft: 6. August 2026. Die vereinfachten App-Texte wurden nicht individuell medizinisch geprüft und ersetzen keine Beratung.</p>`;
    } else if (state.modal.type==='install') {
      title='MIRA installieren'; body=`<p>Auf iPhone/iPad: In Safari auf <strong>Teilen</strong> tippen und <strong>„Zum Home-Bildschirm“</strong> wählen.</p><p>Auf Android/Desktop erscheint je nach Browser eine Installationsschaltfläche in der Adressleiste oder im Browsermenü.</p>`;
    }
    return `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${escapeHtml(title)}</h2><button class="modal-close" data-action="close-modal" aria-label="Dialog schließen">×</button></div><div class="modal-body">${body}</div></section></div>`;
  }

  function renderOnboarding() {
    app.innerHTML=`<main class="onboarding"><section class="onboarding-card"><div class="onboarding-logo" aria-hidden="true">M</div><h1>Schwangerschaft,<br>klar erklärt.</h1><p class="onboarding-intro">Tägliches Wissen, Entwicklung, Sicherheit, Vorsorge und Partner-Impulse – ohne Werbung und ohne Cloudkonto.</p><div class="form-group"><label for="onboard-name">Anzeigename</label><input class="field" id="onboard-name" value="Unser Baby" autocomplete="off"></div><div class="form-group"><label for="onboard-due">Errechneter Geburtstermin</label><input class="field" id="onboard-due" type="date" required aria-describedby="due-help"><div class="field-help" id="due-help">Damit berechnet MIRA deine aktuelle Schwangerschaftswoche.</div></div><div class="form-error" id="onboard-error" role="alert"></div><button class="button wide" data-action="start">MIRA starten</button><div class="privacy-note">Daten bleiben lokal auf diesem Gerät. Medizinische Entscheidungen immer mit Fachpersonal abstimmen.</div></section></main>`;
    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>{state.view=el.dataset.view; if(state.view!=='baby') state.selectedWeek=null; persist(); render(); window.scrollTo(0,0);}));
    document.querySelectorAll('[data-week]').forEach(el=>el.addEventListener('click',()=>{state.selectedWeek=Number(el.dataset.week); render(); el.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});}));
    document.querySelectorAll('[data-filter]').forEach(el=>el.addEventListener('click',()=>{state.safetyFilter=el.dataset.filter; render();}));
    document.querySelectorAll('[data-safety]').forEach(el=>el.addEventListener('click',()=>{state.modal={type:'safety',name:el.dataset.safety}; render();}));
    document.querySelectorAll('[data-role]').forEach(el=>el.addEventListener('click',()=>{state.config.role=el.dataset.role; render();}));
    document.querySelectorAll('[data-mood]').forEach(el=>el.addEventListener('click',()=>{document.querySelectorAll('[data-mood]').forEach(x=>x.classList.remove('active'));el.classList.add('active');}));
    document.querySelectorAll('[data-range]').forEach(el=>el.addEventListener('input',()=>{document.getElementById(`${el.id}-value`).textContent=el.value;}));
    const search=document.getElementById('safety-search');
    if(search) search.addEventListener('input',e=>{state.safetyQuery=e.target.value; const pos=e.target.selectionStart; render(); const n=document.getElementById('safety-search'); n.focus(); n.setSelectionRange(pos,pos);});
    document.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',event=>handleAction(el.dataset.action,el,event)));
  }

  function handleAction(action,el,event) {
    if(action==='settings'){state.view='settings';render();window.scrollTo(0,0);}
    if(action==='close-modal'){if(event.target===el||el.classList.contains('modal-close')){state.modal=null;render();}}
    if(action==='sources'){state.modal={type:'sources'};render();}
    if(action==='install'){
      if(state.installPrompt){state.installPrompt.prompt();state.installPrompt.userChoice.finally(()=>{state.installPrompt=null;});}
      else {state.modal={type:'install'};render();}
    }
    if(action==='save-settings'){
      const name=document.getElementById('babyName').value.trim(); const due=document.getElementById('dueDate').value;
      if(!isValidDateValue(due)){showToast('Bitte einen gültigen Geburtstermin wählen');return;}
      if(name)state.config.babyName=name;state.config.dueDate=due;persist();showToast('Einstellungen gespeichert');
    }
    if(action==='save-log'){
      const date=dateKey();
      const log={date,nausea:+document.getElementById('nausea').value,energy:+document.getElementById('energy').value,sleep:+document.getElementById('sleep').value,water:+document.getElementById('water').value,mood:+(document.querySelector('[data-mood].active')?.dataset.mood||3),note:document.getElementById('note').value.trim()};
      state.logs=state.logs.filter(x=>x.date!==date);state.logs.push(log);state.logs=state.logs.slice(-365);persist();showToast('Tagescheck gespeichert');
    }
    if(action==='favorite-lesson') toggleFavorite(dailyLesson().title);
    if(action==='toggle-favorite') toggleFavorite(el.dataset.title);
    if(action==='export') exportData();
    if(action==='clear'){
      if(confirm('Alle lokal gespeicherten MIRA-Daten wirklich löschen?')){localStorage.removeItem(STORAGE_KEY);state=structuredClone(defaultState);render();}
    }
    if(action==='start'){
      const due=document.getElementById('onboard-due').value; const name=document.getElementById('onboard-name').value.trim();
      if(!isValidDateValue(due)){
        const error=document.getElementById('onboard-error');
        error.textContent='Bitte wähle zuerst den errechneten Geburtstermin.';
        document.getElementById('onboard-due').focus();
        return;
      }
      state.config={...state.config,dueDate:due,babyName:name||'Unser Baby',initialized:true};persist();render();
    }
  }

  function toggleFavorite(title){
    state.favorites=state.favorites.includes(title)?state.favorites.filter(x=>x!==title):[...state.favorites,title];persist();showToast(state.favorites.includes(title)?'Gespeichert':'Entfernt');
  }

  function showToast(message){state.toast=message;render();setTimeout(()=>{state.toast=null;render();},1600);}

  function exportData(){
    const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),config:state.config,logs:state.logs,favorites:state.favorites},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mira-daten.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);showToast('Export erstellt');
  }

  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();state.installPrompt=e;});
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && state.modal) { state.modal=null; render(); }
  });
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').then(registration => {
      if (registration.waiting) registration.waiting.postMessage({type:'SKIP_WAITING'});
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) worker.postMessage({type:'SKIP_WAITING'});
        });
      });
    }).catch(()=>{});
  }
  render();
})();
