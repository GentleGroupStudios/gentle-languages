const { C, Z, M } = require('../h');
module.exports = {
  id: 'bs-g-prepositions-place', cat: 'prepositions',
  t: 'Prepositions of place // Ortspräpositionen // Yer edatları',
  e: [
    'Each preposition requires a specific case. For place, most take the **genitive**:\n\n| preposition | meaning | case | example |\n|---|---|---|---|\n| u | in | locative (where) / accusative (where to) | u parku / u park |\n| na | on, at | locative / accusative | na stolu / na sto |\n| pored | next to | genitive | pored banke |\n| preko puta | opposite | genitive | preko puta pošte |\n| blizu | near | genitive | blizu centra |\n| kod | at, by, at someone’s | genitive | kod mosta, kod Amre |\n| ispred | in front of | genitive | ispred hotela |\n| iza | behind | genitive | iza zgrade |\n| iznad | above | genitive | iznad kauča |\n| ispod | under | genitive | ispod stola |\n| oko | around | genitive | oko trga |\n| do | up to, next to | genitive | do rijeke |\n| između | between | instrumental | između banke i pošte |\n\nUseful phrases: *s lijeve / s desne strane* (on the left/right), *na uglu* (on the corner), *u blizini* (nearby), *nedaleko od* (not far from).',
    'Jede Präposition verlangt einen bestimmten Fall. Für Orte meist **Genitiv**:\n\n| Präposition | Bedeutung | Fall | Beispiel |\n|---|---|---|---|\n| u | in | Lokativ / Akkusativ | u parku / u park |\n| na | auf, an | Lokativ / Akkusativ | na stolu / na sto |\n| pored | neben | Genitiv | pored banke |\n| preko puta | gegenüber | Genitiv | preko puta pošte |\n| blizu | in der Nähe von | Genitiv | blizu centra |\n| kod | bei, an | Genitiv | kod mosta, kod Amre |\n| ispred | vor | Genitiv | ispred hotela |\n| iza | hinter | Genitiv | iza zgrade |\n| iznad | über | Genitiv | iznad kauča |\n| ispod | unter | Genitiv | ispod stola |\n| oko | um … herum | Genitiv | oko trga |\n| do | bis zu, neben | Genitiv | do rijeke |\n| između | zwischen | Instrumental | između banke i pošte |\n\nWendungen: *s lijeve / desne strane, na uglu, u blizini, nedaleko od*.',
    'Her edat belirli bir hâl ister. Yer bildirenlerin çoğu **tamlayan** hâl alır. Türkçede bunlar çoğunlukla *-in yanında, -in karşısında* gibi tamlama yapılarıdır – mantık benzer!\n\n| edat | anlam | hâl | örnek |\n|---|---|---|---|\n| u | içinde | bulunma / belirtme | u parku / u park |\n| na | üstünde | bulunma / belirtme | na stolu / na sto |\n| pored | yanında | tamlayan | pored banke |\n| preko puta | karşısında | tamlayan | preko puta pošte |\n| blizu | yakınında | tamlayan | blizu centra |\n| kod | yanında, -de | tamlayan | kod mosta, kod Amre |\n| ispred | önünde | tamlayan | ispred hotela |\n| iza | arkasında | tamlayan | iza zgrade |\n| iznad | üstünde | tamlayan | iznad kauča |\n| ispod | altında | tamlayan | ispod stola |\n| oko | etrafında | tamlayan | oko trga |\n| do | -e kadar, yanında | tamlayan | do rijeke |\n| između | arasında | araç | između banke i pošte |\n\nKalıplar: *s lijeve / desne strane* (solda/sağda), *na uglu* (köşede), *u blizini* (yakında).',
  ],
  rules: [
    ['Genitive prepositions // Präpositionen mit Genitiv // Tamlayan edatlar', 'pored, preko puta, blizu, kod, ispred, iza … // pored, preko puta … // pored, preko puta …', [['Parking je iza zgrade.', 'The car park is behind the building. // Der Parkplatz ist hinter dem Gebäude. // Otopark binanın arkasında.']]],
    ['Između + instrumental // između + Instrumental // između + araç', 'između kuće i škole. // između … // između …', [['Kafić je između apoteke i banke.', 'The café is between the pharmacy and the bank. // Das Café ist zwischen Apotheke und Bank. // Kafe eczane ile bankanın arasında.']]],
  ],
  mist: [
    ['pored banka', 'pored banke', 'pored + genitive. // pored + Genitiv. // pored + tamlayan.'],
    ['preko puta od pošte', 'preko puta pošte', 'No od: preko puta + genitive. // Ohne od. // od kullanılmaz.'],
  ],
  x: [
    M('word_matching', [['ispred', 'in front of // vor // önünde'], ['iza', 'behind // hinter // arkasında'], ['oko', 'around // um … herum // etrafında'], ['između', 'between // zwischen // arasında']]),
    Z('affix_exercise', 'ispred škol___, iza hotel___, blizu trg___', ['e', 'a', 'a'], 'in front of the school, behind the hotel, near the square // vor der Schule, hinter dem Hotel, nahe dem Platz // okulun önünde, otelin arkasında, meydana yakın'),
    C('case_selection', 'Restoran je pored ___. (rijeka) // Restoran je pored ___. (rijeka) // Restoran je pored ___. (rijeka)', ['rijeke', 'rijeci', 'rijeku'], 0),
  ],
  rel: ['bs-g-genitive', 'bs-g-locative', 'bs-g-direction-location', 'bs-g-instrumental'],
};
