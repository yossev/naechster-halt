// Built-in cards. One per line.
// Sentence: emoji | German, *stars* around the grammar to learn | English | grammar tag | why | their line before it (German) | (English)
// A line that starts with > belongs to the scene's dialogue, in order.
// Word: emoji | German with article | English | plural or note
// Progress is keyed on the German text, so changing the German of a line resets that card.
window.SCENES = [
  ['alltag', 'Day to day', 'Im Alltag', '🤙'],
  ['markt', 'At the supermarket', 'Im Supermarkt', '🛒'],
  ['bahnhof', 'At the train station', 'Am Bahnhof', '🚆'],
  ['weg', 'Asking the way', 'Nach dem Weg fragen', '🧭'],
  ['cafe', 'Café and restaurant', 'Im Café', '☕'],
  ['amt', 'At the Bürgeramt', 'Auf dem Amt', '🗂️'],
  ['uni', 'At university', 'An der Uni', '🎓'],
  ['wohnung', 'Flat and flatmates', 'In der WG', '🛋️'],
  ['arzt', 'Doctor and pharmacy', 'Beim Arzt', '🩺'],
  ['job', 'Student job', 'Im Job', '💼'],
  ['reden', 'Small talk', 'Plaudern', '💬'],
  ['kind', 'When I was a child', 'Als Kind', '🧸']
];

window.GRAMMAR = [
  ['akk', 'Accusative', 'den Apfel'],
  ['dat', 'Dative', 'mit dem Zug'],
  ['wechsel', 'Two-way prepositions', 'in die / in der'],
  ['modal', 'Modal verbs', 'ich kann'],
  ['perfekt', 'Perfect tense', 'ich habe gekauft'],
  ['praet', 'Past of modals', 'ich wollte'],
  ['wort', 'Word order and questions', 'Wo ist …?'],
  ['neben', 'weil, dass, wenn', 'weil ich … bin'],
  ['trenn', 'Separable verbs', 'ich steige um'],
  ['konj', 'Polite forms', 'ich hätte gern'],
  ['adj', 'Adjective endings', 'ein neuer Job'],
  ['slang', 'How people really talk', 'Mit Karte, bitte!']
];

window.SENTENCES = {
alltag: `
>💳👋 | *Mit* *Karte*, bitte! | By card, please! | slang | Nobody says the full sentence at the till. Mit + dative: die Karte becomes mit Karte, no article. | Zwölf fünfzig, bitte. Bar oder mit Karte? | Twelve fifty, please. Cash or card?
>🧾✋ | Nee, *passt* *schon*. | Nah, it's fine. | slang | nee is casual nein. Passt schon works for almost everything. | Brauchst du den Bon? | Do you need the receipt?
>👋😄 | Danke, *dir* *auch*! | Thanks, you too! | slang | dir is dative, from: Ich wünsche dir auch einen schönen Tag. With Sie it's Ihnen auch. | Schönen Tag noch! | Have a nice day!
>😎👍 | Na, *alles* *klar*? | Hey, you good? | slang | Na? alone already means: hey, how are you? | Hey! | Hey!
>🤷‍♂️🙂 | *Muss* *ja*. | Can't complain. | slang | Literally: it has to. A very German answer to how are you. | Und, wie geht's? | So, how's it going?
>🏃‍♂️💨 | Ich *muss* *los*. | I've got to go. | slang | gehen is left out. los means off, away. | Bleibst du noch? | Are you staying a bit longer?
>✌️😁 | *Mach's* *gut*! | Take care! | slang | Short for mach es gut. Casual goodbye. | Okay, bis dann! | Okay, see you then!
☕🥐 | *Einmal* Kaffee und Croissant, bitte. | One coffee and a croissant, please. | slang | einmal, zweimal: the normal way to order. No ich hätte gern needed.
🥙🌶️ | Einmal Döner *mit* *alles*, bitte. | One kebab with everything, please. | slang | Grammar says mit allem. At the kebab shop everyone says mit alles.
🥡👉 | *Zum* *Mitnehmen*, bitte. | To go, please. | slang | The answer to: Zum hier Essen oder zum Mitnehmen?
🙅‍♂️🛍️ | Ohne Tüte, *geht* *so*. | No bag, it's fine like this. | slang | geht so here means: works like this. As an answer to how are you it means: so-so.
✅🧾 | *Das* *war's*, danke. | That's all, thanks. | slang | When the cashier asks: Sonst noch was?
🙋‍♂️💶 | *Zahlen*, bitte! | The bill, please! | slang | One word and the waiter comes.
🚪🙏 | *Darf* ich mal *durch*? | Can I get past? | slang | gehen is left out. mal makes it friendly.
🪑❓ | Ist *hier* noch *frei*? | Is this seat taken? | slang | Shorter than: Ist dieser Platz noch frei?
😬🙏 | *Sorry*, mein Deutsch ist nicht so gut. | Sorry, my German isn't that good. | slang | sorry is completely normal in German.
👂❓ | *Wie* *bitte*? | Sorry, what? | slang | Politer than was? and shorter than: Können Sie das wiederholen?
💡😮 | *Ach* *so*! | Oh, I see! | slang | Say it the moment you understand something.
👌😌 | *Kein* *Problem*! | No problem! | slang | Also: kein Ding, kein Stress.
🤝👍 | *Kein* *Ding*! | No worries! | slang | A casual answer to danke.
😮❓ | *Echt* *jetzt*? | For real? | slang | echt = real, really.
💯😂 | *Auf* *jeden* *Fall*! | Definitely! | akk | Often shortened to: auf jeden!
🙅‍♂️❌ | *Auf* *keinen* *Fall*! | No way! | akk | der Fall becomes keinen Fall.
🔥😎 | Das ist *voll* *cool*. | That's really cool. | slang | voll, mega and krass all mean very.
🤯🔥 | *Krass*, ey! | Wow, crazy! | slang | krass can be good or bad. ey is like hey or man.
😴💤 | Ich hab *keinen* *Bock*. | I can't be bothered. | akk | keinen Bock haben: no desire at all. Friends only. hab is spoken habe.
🍻🕗 | *Hast* *du* *Bock* auf ein Bier? | Do you fancy a beer? | akk | Bock haben auf + accusative.
📱💬 | Ich *schreib* *dir* später. | I'll text you later. | dat | Spoken German drops the -e: ich schreib. dir is dative.
⏰😬 | Bin *gleich* *da*! | Be right there! | slang | ich is left out, very common in texts.
🚆😩 | Die Bahn *hat* *schon* *wieder* Verspätung. | The train is late yet again. | slang | schon wieder = again, and I'm annoyed about it.
🤦‍♂️💸 | Das ist mir *zu* *teuer*. | That's too expensive for me. | dat | mir: for me, in my opinion.
🤷‍♂️🤔 | *Keine* *Ahnung*. | No idea. | slang | Short for: Ich habe keine Ahnung.
😐🤷‍♂️ | *Ist* *mir* *egal*. | I don't care. | dat | es is dropped. Neutral about pizza, rude about feelings.
⚖️👌 | *Passt*! | Works for me! | slang | The most useful word in Germany.
🆗👀 | Ich *guck* *mal*. | I'll have a look. | slang | gucken is everyday schauen. Northerners say kucken.
🫵🙂 | *Sag* *mal*, hast du kurz Zeit? | Hey, do you have a second? | slang | sag mal opens a question, like: tell me.
🌙🥱 | Ich bin *total* *müde*. | I'm totally tired. | slang | Or: ich bin fix und fertig.
🎉😃 | *Geil*, es hat geklappt! | Awesome, it worked! | perfekt | geil is slang for great, friends only. klappen = to work out.
🤞🍀 | Ich *drück* *dir* die Daumen! | Fingers crossed for you! | dat | Germans press their thumbs instead of crossing fingers.
🍽️😋 | *Mahlzeit*! | Enjoy your lunch! | slang | Also how colleagues say hello around noon.
🏙️👋 | *Ei* *gude*, wie? | Hey, how's it going? | slang | Pure Frankfurt. Answer with: Gude!
🛋️🍿 | Ich *chill* heute zu Hause. | I'm chilling at home today. | slang | chillen is a normal German verb now.
🌧️🙄 | So ein *Mist*! | Damn it! | slang | Mist is a harmless swear word, literally manure.
😄🆗 | Na gut, *von* *mir* *aus*. | Alright, fine by me. | dat | von + dative: mir.`,
markt: `
>🧑‍💼👋 | Entschuldigung, *wo* *finde* *ich* die Milch? | Excuse me, where do I find the milk? | wort | In a W-question the verb comes second, then the subject: wo + finde + ich. | Kann ich Ihnen helfen? | Can I help you?
>🥚➡️ | Und wo *sind* die Eier? | And where are the eggs? | wort | Eier is plural, so it takes sind, not ist. | Die Milch ist ganz hinten links. | The milk is at the very back on the left.
>💳❓ | *Kann* ich mit Karte *zahlen*? | Can I pay by card? | modal | The modal verb goes first in a yes/no question, the infinitive goes to the end. | Das macht zwölf Euro fünfzig. | That's twelve euros fifty.
>🛍️🙏 | Ich *brauche* *eine* Tüte, bitte. | I need a bag, please. | akk | brauchen takes the accusative. die Tüte stays eine. | Brauchen Sie eine Tüte? | Do you need a bag?
>🧾👍 | Nein danke, ich brauche *keinen* Bon. | No thanks, I don't need a receipt. | akk | der Bon becomes keinen Bon in the accusative. | Möchten Sie den Bon? | Would you like the receipt?
🍎🛒 | Ich kaufe *den* Apfel. | I'm buying the apple. | akk | der Apfel is the thing being bought, so der becomes den.
🧀⚖️ | Ich *hätte* *gern* zweihundert Gramm Käse. | I'd like two hundred grams of cheese. | konj | ich hätte gern is the polite way to order at a counter.
🥖❓ | Haben Sie noch *frisches* Brot? | Do you still have fresh bread? | adj | das Brot without an article: the adjective shows the -es.
💶🤔 | *Wie* *viel* kostet das? | How much does that cost? | wort | wie viel asks for an amount or a price.
♻️🍾 | Wo kann ich *die* Flaschen *abgeben*? | Where can I return the bottles? | trenn | ab|geben stays together as an infinitive at the end.
🚶‍♂️🛒 | Ich gehe *in* *den* Supermarkt. | I'm going to the supermarket. | wechsel | Movement towards a place: in + accusative.
🏪📍 | Ich bin *im* Supermarkt. | I'm in the supermarket. | wechsel | No movement, just location: in + dem = im.
🥛✅ | Ich *habe* Milch und Brot *gekauft*. | I bought milk and bread. | perfekt | haben in position two, the participle gekauft at the end.
🏷️🤑 | Ist das *im* Angebot? | Is that on offer? | dat | im Angebot is a fixed phrase with the dative.
🌾🚫 | Ich suche *einen* Joghurt ohne Zucker. | I'm looking for a yogurt without sugar. | akk | der Joghurt becomes einen Joghurt after suchen.
⏰🔒 | Ich muss heute einkaufen, *weil* morgen Sonntag *ist*. | I have to go shopping today because tomorrow is Sunday. | neben | After weil the verb goes to the very end.`,
bahnhof: `
>🙋‍♂️🚉 | Entschuldigung, *bin* *ich* hier am richtigen Gleis? | Excuse me, am I on the right platform here? | wort | In a yes/no question the verb comes first: bin ich. | Ja, bitte? | Yes?
>🚆🏙️ | Ich möchte *nach* Darmstadt *fahren*. | I'd like to go to Darmstadt. | modal | möchte in position two, fahren at the end. Cities take nach. | Wohin möchten Sie denn? | Where do you want to go?
>🔢❓ | Von *welchem* Gleis fährt der Zug ab? | Which platform does the train leave from? | dat | von always takes the dative: das Gleis becomes welchem Gleis. | Nein, hier fährt der Zug nach Mainz. | No, the train to Mainz leaves from here.
>🔁🤔 | *Muss* ich *umsteigen*? | Do I have to change trains? | modal | The separable verb um|steigen stays in one piece after a modal. | Von Gleis acht, in fünf Minuten. | From platform eight, in five minutes.
>🙏😊 | Vielen Dank *für* *Ihre* Hilfe! | Thank you very much for your help! | akk | für always takes the accusative. | Nein, der Zug ist direkt. | No, the train is direct.
🚆✅ | Ist das *der* *richtige* Zug nach Frankfurt? | Is this the right train to Frankfurt? | adj | After der in the nominative the adjective just takes -e.
🎫📍 | Wo kann ich *eine* Fahrkarte *kaufen*? | Where can I buy a ticket? | modal | Modal second, infinitive last.
⏱️😩 | Der Zug *hat* zehn Minuten Verspätung. | The train is ten minutes late. | wort | German trains "have" a delay: Verspätung haben.
🚆🎒 | Ich fahre *mit* *dem* Zug. | I'm going by train. | dat | mit always takes the dative: der Zug becomes dem Zug.
🔁📍 | Ich *steige* in Mainz *um*. | I change trains in Mainz. | trenn | um|steigen splits: the verb goes second, um goes to the end.
🕘🚉 | *Wann* *kommt* der nächste Zug? | When does the next train come? | wort | Question word, then verb, then subject.
💺❓ | Ist *dieser* Platz noch frei? | Is this seat still free? | wort | der Platz in the nominative: dieser Platz.
😱🚆 | Ich *habe* meinen Zug *verpasst*. | I missed my train. | perfekt | Verbs with ver- don't add ge-: verpasst.
🛑🚋 | An *welcher* Haltestelle muss ich *aussteigen*? | At which stop do I have to get off? | dat | an + location takes the dative: die Haltestelle becomes welcher.
🚪⬅️ | Bitte *steigen* Sie hier *aus*. | Please get off here. | trenn | Polite command: verb, Sie, and aus at the end.
📢😕 | Ich habe *die* Durchsage nicht *verstanden*. | I didn't understand the announcement. | perfekt | verstehen becomes verstanden, without ge-.
🏃‍♂️💨 | Ich muss laufen, *weil* der Zug gleich *abfährt*. | I have to run because the train is about to leave. | neben | In the weil clause ab|fahren joins up again at the end: abfährt.`,
weg: `
>🙋‍♂️🏛️ | Entschuldigung, *wie* *komme* *ich* zum Bahnhof? | Excuse me, how do I get to the station? | dat | zu + dem = zum. der Bahnhof is dative after zu. | Guten Tag! | Hello!
>🚶‍♂️❓ | Kann ich *zu* *Fuß* gehen? | Can I walk there? | dat | zu Fuß gehen is a fixed phrase: to go on foot. | Gehen Sie geradeaus und dann links. | Go straight on and then left.
>🗣️🐢 | *Könnten* Sie bitte langsamer sprechen? | Could you speak more slowly, please? | konj | könnten is the polite version of können. | Ja, es ist nur zehn Minuten von hier. | Yes, it's only ten minutes from here.
>👍🙂 | Also *an* *der* Ampel links, richtig? | So left at the traffic light, right? | wechsel | Location at a point: an + dative. die Ampel becomes der Ampel. | Natürlich. An der Ampel gehen Sie links. | Of course. At the traffic light you go left.
🧭😅 | Ich glaube, ich *habe* mich *verlaufen*. | I think I'm lost. | perfekt | sich verlaufen: no ge-, because of ver-.
🏧📍 | *Gibt* *es* hier *einen* Geldautomaten? | Is there a cash machine here? | akk | es gibt always takes the accusative.
↪️🏦 | Die Bank ist *neben* *der* Post. | The bank is next to the post office. | wechsel | Location: neben + dative. die Post becomes der Post.
➡️🛣️ | Gehen Sie *die* Straße entlang. | Walk along the street. | akk | entlang comes after the noun, which is accusative.
🌉🚶‍♂️ | Gehen Sie *über* *die* Brücke. | Go over the bridge. | wechsel | Movement across: über + accusative.
📍🗺️ | Können Sie mir das *auf* *der* Karte zeigen? | Can you show me that on the map? | wechsel | It's already on the map, so location: auf + dative.
📏❓ | *Ist* es *weit* von hier? | Is it far from here? | wort | Yes/no question: the verb goes first.
🚌🔢 | *Welcher* Bus fährt zur Uni? | Which bus goes to the university? | wort | der Bus is the subject, so welcher. zu + der = zur.
🛑👉 | Das Café ist *gegenüber* *vom* Park. | The café is opposite the park. | dat | von + dem = vom.
🤷‍♂️🏠 | Ich weiß nicht, *wo* das Hotel *ist*. | I don't know where the hotel is. | neben | An indirect question sends the verb to the end.`,
cafe: `
>🍽️👥 | Einen Tisch *für* *zwei* Personen, bitte. | A table for two, please. | akk | für takes the accusative. Einen Tisch is short for: I want a table. | Guten Abend! Haben Sie reserviert? | Good evening! Do you have a reservation?
>☕🙏 | Ich *hätte* *gern* *einen* Kaffee. | I'd like a coffee. | konj | hätte gern + accusative: der Kaffee becomes einen Kaffee. | Was möchten Sie trinken? | What would you like to drink?
>🥗❓ | Ist das *ohne* Fleisch? | Is that without meat? | akk | ohne always takes the accusative. | Die Suppe ist heute sehr gut. | The soup is very good today.
>😋👌 | Dann nehme ich *die* Suppe. | Then I'll have the soup. | wort | dann is in first place, so the verb comes before ich. | Ja, sie ist vegetarisch. | Yes, it's vegetarian.
>🧾💶 | *Könnten* wir bitte *zahlen*? | Could we pay, please? | konj | Politer than können. zahlen goes to the end. | Hat es Ihnen geschmeckt? | Did you enjoy it?
📖👀 | Könnte ich *die* Speisekarte *haben*? | Could I have the menu? | konj | könnte + infinitive at the end.
🧊🥤 | Ich möchte *ein* *kaltes* Wasser. | I'd like a cold water. | adj | das Wasser after ein: the adjective takes -es.
🥛🌱 | Haben Sie auch *Hafermilch*? | Do you have oat milk too? | wort | Verb first for yes/no questions.
💳💵 | Zusammen *oder* getrennt? | Together or separately? | wort | What the waiter asks when you pay.
💶👍 | *Stimmt* so. | Keep the change. | wort | Say it when you hand over the money with the tip in it.
🥡🏃‍♂️ | Den Kaffee *zum* Mitnehmen, bitte. | The coffee to go, please. | dat | zu + dem = zum. The verb becomes a noun, so capital M.
😋🍰 | Der Kuchen *schmeckt* *mir* sehr gut. | I really like the cake. | dat | schmecken takes a dative person: it tastes good to me.
🍳😕 | Ich habe *das* nicht *bestellt*. | I didn't order that. | perfekt | be- verbs take no ge-: bestellt.
🌧️🪑 | Wir sitzen lieber drinnen, *weil* es *regnet*. | We'd rather sit inside because it's raining. | neben | weil sends regnet to the end.
📅☎️ | Ich möchte *einen* Tisch *reservieren*. | I'd like to reserve a table. | modal | möchte second, reservieren last.`,
amt: `
>📄🙋‍♂️ | Guten Morgen, ich *habe* *einen* Termin. | Good morning, I have an appointment. | akk | haben takes the accusative: der Termin becomes einen Termin. | Der Nächste, bitte! | Next, please!
>🏠✍️ | Ich möchte *mich* *anmelden*. | I'd like to register. | trenn | sich an|melden: after möchte it stays in one piece. | Was kann ich für Sie tun? | What can I do for you?
>🛂👉 | Ja, hier *ist* *mein* Pass. | Yes, here is my passport. | wort | hier is in first place, so the verb comes before the subject. | Haben Sie Ihren Ausweis dabei? | Do you have your ID with you?
>📝😕 | Ich *verstehe* *dieses* Wort nicht. | I don't understand this word. | akk | das Wort stays dieses Wort in the accusative. nicht goes last. | Bitte füllen Sie dieses Formular aus. | Please fill in this form.
>✍️❓ | Wo *muss* ich *unterschreiben*? | Where do I have to sign? | modal | Modal second, infinitive at the end. | Das bedeutet "Name des Vermieters". | That means "name of the landlord".
📋✏️ | Ich *fülle* das Formular *aus*. | I'm filling in the form. | trenn | aus|füllen splits in a main clause.
📅❓ | Ich *brauche* *einen* neuen Termin. | I need a new appointment. | akk | brauchen + accusative: einen neuen Termin.
🏠📄 | Ich habe die Bestätigung *vom* Vermieter. | I have the confirmation from the landlord. | dat | von + dem = vom.
⏳🪑 | *Wie* *lange* dauert das? | How long does that take? | wort | wie lange asks about duration.
🗣️🇬🇧 | Sprechen Sie *vielleicht* Englisch? | Do you speak English, perhaps? | wort | vielleicht makes it softer.
📬📆 | Wann *bekomme* ich *den* Brief? | When will I get the letter? | akk | der Brief becomes den Brief.
🌍🏡 | Ich *wohne* *seit* Oktober in Frankfurt. | I've been living in Frankfurt since October. | dat | seit + present tense for something that still goes on.
📑😬 | Ich *habe* ein Dokument *vergessen*. | I forgot a document. | perfekt | vergessen looks the same in the infinitive and the perfect.
🔁🗣️ | Können Sie das bitte *wiederholen*? | Can you repeat that, please? | modal | wiederholen at the end and, here, it does not split.
🏢🕗 | Das Amt *macht* um acht Uhr *auf*. | The office opens at eight. | trenn | auf|machen: auf goes to the end.`,
uni: `
>👋🎓 | Ja, ich *studiere* Informatik *im* Master. | Yes, I'm doing a master's in computer science. | dat | in + dem = im. | Studierst du auch hier? | Do you study here too?
>📚🤝 | *Wollen* wir zusammen *lernen*? | Shall we study together? | modal | wollen wir ... is the natural way to suggest something. | Cool! Die Klausur ist im März. | Cool! The exam is in March.
>🕓📍 | Ich *kann* *am* Mittwoch. | I can do Wednesday. | dat | Days take am (an + dem). | Gern! Wann hast du Zeit? | Sure! When do you have time?
>👋📱 | *Schreib* *mir* eine Nachricht! | Send me a message! | dat | schreiben: the person is dative, the message accusative. | Perfekt, in der Bibliothek? | Perfect, in the library?
🏫🚶‍♂️ | Ich gehe *in* *die* Vorlesung. | I'm going to the lecture. | wechsel | Movement: in + accusative. die stays die.
🏫🪑 | Ich bin *in* *der* Vorlesung. | I'm in the lecture. | wechsel | Location: in + dative. die Vorlesung becomes der Vorlesung.
📝😰 | Ich *muss* *für* *die* Prüfung lernen. | I have to study for the exam. | modal | muss second, lernen last. für takes the accusative.
💻📤 | Ich *gebe* die Aufgabe morgen *ab*. | I'm handing in the assignment tomorrow. | trenn | ab|geben splits: ab at the end.
🙋‍♂️❓ | Ich *habe* *eine* Frage. | I have a question. | akk | die Frage stays eine Frage in the accusative.
🎉✅ | Ich *habe* die Prüfung *bestanden*! | I passed the exam! | perfekt | bestehen becomes bestanden, without ge-.
🍝🏛️ | Wir essen *in* *der* Mensa. | We're eating in the canteen. | wechsel | Location: die Mensa becomes der Mensa.
📖⏰ | *Bis* *wann* muss ich das abgeben? | By when do I have to hand that in? | wort | bis wann asks for a deadline.
🤯📈 | Ich denke, *dass* der Kurs schwer *ist*. | I think that the course is difficult. | neben | dass sends the verb to the end.
😴📚 | Ich *bin* gestern lange *geblieben*. | I stayed late yesterday. | perfekt | bleiben takes sein in the perfect, even without movement.
👥💡 | Ich arbeite *mit* *meinem* Freund an dem Projekt. | I'm working on the project with my friend. | dat | mit + dative: mein Freund becomes meinem Freund.`,
wohnung: `
>🏠👋 | Hallo, ich *interessiere* *mich* für das Zimmer. | Hello, I'm interested in the room. | akk | sich interessieren für + accusative. | Hallo, hier ist Lena. | Hi, this is Lena.
>💶❓ | *Wie* *hoch* ist die Miete? | How much is the rent? | wort | Rent is high or low in German, so wie hoch. | Schön! Das Zimmer ist noch frei. | Great! The room is still available.
>👀📅 | *Kann* ich das Zimmer *besichtigen*? | Can I view the room? | modal | Modal first, infinitive last. | Vierhundert Euro warm. | Four hundred euros including utilities.
>👍🕕 | Ja, *um* sechs Uhr passt *mir* gut. | Yes, six o'clock suits me well. | dat | um for clock times. passen takes a dative person. | Morgen um sechs? | Tomorrow at six?
🧹🍽️ | Wer *ist* heute *dran*? | Whose turn is it today? | wort | dran sein: to be up next. Useful for the cleaning rota.
🗑️🚛 | Ich *bringe* den Müll *raus*. | I'm taking out the rubbish. | trenn | raus|bringen splits. der Müll becomes den Müll.
🧽🚿 | Du *musst* das Bad *putzen*. | You have to clean the bathroom. | modal | Modal second, infinitive last.
🔑😱 | Ich *habe* meinen Schlüssel *verloren*. | I lost my key. | perfekt | der Schlüssel becomes meinen Schlüssel. verlieren becomes verloren.
🔧💡 | Die Heizung *funktioniert* nicht. | The heating isn't working. | wort | nicht goes to the end of a simple sentence.
🛏️📦 | Ich stelle das Bett *an* *die* Wand. | I'm putting the bed against the wall. | wechsel | Movement to a place: an + accusative.
🛏️🧱 | Das Bett steht *an* *der* Wand. | The bed is against the wall. | wechsel | Location: an + dative.
🍳👨‍🍳 | Ich *koche* heute *für* *uns*. | I'm cooking for us today. | akk | für + accusative: wir becomes uns.
🔇🌙 | *Könntest* du bitte leiser *sein*? | Could you please be quieter? | konj | könntest is polite, also with du.
🧺🕐 | Darf ich *die* Waschmaschine *benutzen*? | May I use the washing machine? | modal | dürfen asks for permission.
🪟❄️ | Mach bitte *das* Fenster *zu*. | Please close the window. | trenn | zu|machen: zu goes to the end.`,
arzt: `
>🤒🙋‍♂️ | Ich *fühle* *mich* nicht gut. | I don't feel well. | akk | sich fühlen: ich fühle mich. | Guten Tag, was fehlt Ihnen? | Hello, what's the matter?
>🤕🌡️ | Ich habe *seit* *zwei* *Tagen* Fieber. | I've had a fever for two days. | dat | seit + dative plural: zwei Tagen. Present tense, it still goes on. | Was haben Sie für Beschwerden? | What symptoms do you have?
>💊❓ | Wie *oft* soll ich die Tabletten *nehmen*? | How often should I take the tablets? | modal | soll second, nehmen last. | Ich gebe Ihnen Tabletten. | I'll give you tablets.
>📄🏢 | Ich *brauche* *eine* Krankmeldung. | I need a sick note. | akk | brauchen + accusative. | Dreimal am Tag, nach dem Essen. | Three times a day, after meals.
📞📅 | Ich möchte *einen* Termin *vereinbaren*. | I'd like to make an appointment. | modal | möchte second, vereinbaren last.
😖🧠 | *Mir* *tut* der Kopf weh. | My head hurts. | dat | weh|tun: the person in pain is dative.
🤧🌸 | Ich *bin* *gegen* Pollen allergisch. | I'm allergic to pollen. | akk | gegen always takes the accusative.
🪪👉 | Hier ist *meine* Versichertenkarte. | Here is my insurance card. | wort | die Karte in the nominative: meine.
💊🏪 | Ich gehe *zur* Apotheke. | I'm going to the pharmacy. | dat | zu + der = zur.
🛌😷 | Ich *bleibe* heute *im* Bett. | I'm staying in bed today. | wechsel | Location: in + dem = im.
🦷😬 | Ich muss *zum* Zahnarzt. | I have to go to the dentist. | dat | zu + dem = zum. For people it's zu, not nach. gehen can be left out.
🌬️👂 | Es tut weh, *wenn* ich *schlucke*. | It hurts when I swallow. | neben | wenn sends the verb to the end.
🍵😌 | *Gute* Besserung! | Get well soon! | adj | die Besserung without an article: gute.
🥜🚫 | Ich *darf* keine Nüsse *essen*. | I'm not allowed to eat nuts. | modal | nicht dürfen / kein ... dürfen: not allowed.`,
job: `
>🤝😊 | Danke *für* *die* Einladung! | Thank you for the invitation! | akk | für + accusative. | Schön, dass Sie da sind. | Good to have you here.
>👨‍💻🎓 | Ich *habe* Informatik *studiert*. | I studied computer science. | perfekt | -ieren verbs take no ge-: studiert. | Erzählen Sie etwas über sich. | Tell us something about yourself.
>⚙️🧪 | Ich *habe* *als* Praktikant *gearbeitet*. | I worked as an intern. | perfekt | als + job, without an article. | Haben Sie schon Erfahrung? | Do you already have experience?
>⏰📆 | Ich *kann* zwanzig Stunden *pro* Woche *arbeiten*. | I can work twenty hours a week. | modal | kann second, arbeiten at the very end. | Wie viele Stunden können Sie arbeiten? | How many hours can you work?
>📅🚀 | Ich *könnte* sofort *anfangen*. | I could start immediately. | konj | könnte is polite. an|fangen stays together at the end. | Und wann können Sie anfangen? | And when can you start?
📨👔 | Ich *bewerbe* *mich* um die Stelle. | I'm applying for the position. | akk | sich bewerben um + accusative.
🔎💼 | Ich suche *einen* Job *als* Werkstudent. | I'm looking for a job as a working student. | akk | der Job becomes einen Job.
🐛💻 | Ich *habe* den Fehler *gefunden*. | I found the bug. | perfekt | finden becomes gefunden. der Fehler becomes den Fehler.
📧🕓 | Ich *schicke* *Ihnen* heute eine Mail. | I'll send you an email today. | dat | schicken: the person is dative: Ihnen.
🤒📞 | Ich kann heute nicht kommen, *weil* ich krank *bin*. | I can't come today because I'm ill. | neben | weil sends bin to the end.
🗓️👥 | Das Meeting *fängt* um neun *an*. | The meeting starts at nine. | trenn | an|fangen splits and changes its vowel: er fängt.
✨💼 | Das ist *ein* *neuer* Job. | That's a new job. | adj | After ein the adjective shows the gender: der Job, ein neuer Job.
🏠💻 | Ich arbeite heute *von* *zu* *Hause*. | I'm working from home today. | dat | von zu Hause is a fixed phrase.
🙋‍♂️🆘 | *Kannst* du mir kurz *helfen*? | Can you help me for a moment? | dat | helfen takes the dative: mir, not mich.
💶📄 | Wann *bekomme* ich *den* Vertrag? | When will I get the contract? | akk | der Vertrag becomes den Vertrag.`,
reden: `
>👋😄 | Ich *komme* *aus* Ägypten. | I come from Egypt. | dat | aus for origin. Ägypten has no article. | Hallo! Woher kommst du? | Hi! Where are you from?
>🏙️📍 | Ich *wohne* *in* Frankfurt. | I live in Frankfurt. | wechsel | wohnen + in for location. | Und wo wohnst du jetzt? | And where do you live now?
>🇩🇪📚 | Ich *lerne* *seit* einem Jahr Deutsch. | I've been learning German for a year. | dat | seit + dative: ein Jahr becomes einem Jahr. | Dein Deutsch ist gut! | Your German is good!
>♟️🎮 | In *meiner* Freizeit spiele ich Schach. | In my free time I play chess. | dat | die Freizeit, dative: meiner. Then verb before subject. | Danke! Was machst du gern? | Thanks! What do you like doing?
>👋🌆 | *Bis* *bald*! | See you soon! | wort | Like bis morgen, bis später, bis Montag. | Cool, wir sehen uns! | Cool, see you around!
🌦️🥶 | Heute *ist* *es* sehr kalt. | It's very cold today. | wort | heute is first, so the verb comes before es.
🎬🍿 | *Hast* du Lust *auf* einen Film? | Do you feel like watching a film? | akk | Lust haben auf + accusative.
🌅⏰ | Ich *stehe* um sieben Uhr *auf*. | I get up at seven. | trenn | auf|stehen: auf goes to the end.
✈️👨‍👩‍👦 | Ich *habe* meine Familie *besucht*. | I visited my family. | perfekt | besuchen becomes besucht, without ge-.
🚶‍♂️🏠 | Ich *bin* nach Hause *gegangen*. | I went home. | perfekt | Movement verbs take sein: ich bin gegangen.
🗣️😅 | *Wie* *sagt* *man* das auf Deutsch? | How do you say that in German? | wort | man means people in general.
😊👍 | Es *freut* *mich*, dich kennenzulernen. | Nice to meet you. | akk | mich is accusative. In kennen|zu|lernen the zu slips inside.
🎂🎉 | Alles Gute *zum* Geburtstag! | Happy birthday! | dat | zu + dem = zum.
🏖️☀️ | Wenn ich Zeit *habe*, *fahre* ich ans Meer. | When I have time, I go to the sea. | neben | The wenn clause counts as position one, so the next verb comes right after the comma.
🎄🚶‍♂️ | Ich gehe *auf* *den* Weihnachtsmarkt. | I'm going to the Christmas market. | wechsel | Movement to a place: auf + accusative. der Markt becomes den Markt.
🎄📍 | Wir treffen uns *auf* *dem* Weihnachtsmarkt. | We're meeting at the Christmas market. | wechsel | Location: auf + dative. der Markt becomes dem Markt.
🎁❓ | Was *machst* *du* an Weihnachten? | What are you doing at Christmas? | wort | Question word, then the verb, then the subject.
🎆🥂 | Guten Rutsch *ins* neue Jahr! | Happy New Year! (said before midnight) | wechsel | in + das = ins. You slide into the new year, so accusative.
☕🤝 | Wollen wir *einen* Kaffee *trinken*? | Shall we have a coffee? | modal | wollen wir + infinitive at the end.`,
kind: `
>👨‍🚀❓ | Was *wollten* Sie als Kind *werden*? | What did you want to be as a child? | praet | wollen, past: ich wollte, Sie wollten.
>🥦🙅‍♂️ | Was *wollten* Sie als Kind nicht *machen*? | What did you not want to do as a child? | praet | wollte + nicht + infinitive at the end.
>🚫📺 | Was *durften* Sie als Kind nicht *machen*? | What were you not allowed to do as a child? | praet | dürfen loses its umlaut in the past: durfte.
🚀🧒 | Als Kind *wollte* ich Pilot *werden*. | As a child I wanted to become a pilot. | praet | als Kind is first, so the verb comes before ich.
🌙🛏️ | Ich *musste* früh ins Bett *gehen*. | I had to go to bed early. | praet | müssen becomes musste, without the umlaut.
🎮⛔ | Ich *durfte* nicht lange *spielen*. | I wasn't allowed to play for long. | praet | dürfen becomes durfte.
🏊‍♂️😟 | Ich *konnte* noch nicht *schwimmen*. | I couldn't swim yet. | praet | können becomes konnte, without the umlaut.
🧹🙄 | Ich *sollte* mein Zimmer *aufräumen*. | I was supposed to tidy my room. | praet | sollen becomes sollte. auf|räumen stays together.
🐕❤️ | Wir *wollten* *einen* Hund *haben*. | We wanted to have a dog. | praet | wollten for wir. der Hund becomes einen Hund.
🍫😋 | *Durftest* du viel Schokolade *essen*? | Were you allowed to eat a lot of chocolate? | praet | du gets -st: durftest.
👵📖 | Meine Oma *konnte* gut *erzählen*. | My grandma was good at telling stories. | praet | konnte for ich, er, sie and es.
⚽🌧️ | Ich *wollte* draußen *spielen*, aber es regnete. | I wanted to play outside, but it was raining. | praet | aber does not change the word order after it.`
};

window.WORDS = {
alltag: `🆗|genau|exactly|you'll hear it in every sentence
👌|klar|sure, of course|also: na klar
👍|stimmt|true, that's right|das stimmt
🔥|krass|crazy, intense|good or bad
😎|geil|awesome|slang, friends only
🙄|nervig|annoying|das nervt: that's annoying
🤏|bisschen|a bit|ein bisschen
⏳|gleich|in a moment|gleich also means same
👀|gucken|to look|everyday for schauen
🏃|abhauen|to take off, leave|ich hau ab
💸|die Kohle|the cash (slang)|literally coal
🍻|die Kneipe|the pub|die Kneipen
🏪|der Kiosk|the corner shop|die Kioske
🥤|die Schorle|the juice with sparkling water|die Schorlen
📱|das Handy|the mobile phone|die Handys
😅|peinlich|embarrassing|
🤯|der Quatsch|the nonsense|no plural
🧑‍🤝‍🧑|der Kumpel|the mate, buddy|die Kumpel
😴|der Feierabend|the end of the workday|die Feierabende
🛠️|klappen|to work out|es hat geklappt
🤝|quatschen|to chat|ich habe gequatscht
🙃|trotzdem|anyway, still|
🤷|halt|just, simply|das ist halt so: that's just how it is
😋|lecker essen|to eat something tasty|lecker essen gehen`,
markt: `🍎|der Apfel|the apple|die Äpfel
🥚|das Ei|the egg|die Eier
🥛|die Milch|the milk|no plural
🍞|das Brot|the bread|die Brote
🧀|der Käse|the cheese|no common plural
🥔|die Kartoffel|the potato|die Kartoffeln
🧅|die Zwiebel|the onion|die Zwiebeln
🥩|das Fleisch|the meat|no plural
🐟|der Fisch|the fish|die Fische
🥬|das Gemüse|the vegetables|singular in German
🍓|das Obst|the fruit|singular in German
🛍️|die Tüte|the bag|die Tüten
🧾|der Kassenbon|the receipt|die Kassenbons
💶|das Geld|the money|no common plural
🛒|der Einkaufswagen|the shopping trolley|die Einkaufswagen
🏷️|das Angebot|the special offer|die Angebote
🍾|die Flasche|the bottle|die Flaschen
♻️|das Pfand|the bottle deposit|no common plural
💸|teuer|expensive|opposite: billig
🤑|billig|cheap|opposite: teuer
🛒|einkaufen|to go shopping|ich kaufe ein, habe eingekauft`,
bahnhof: `🚆|der Zug|the train|die Züge
🚉|der Bahnhof|the train station|die Bahnhöfe
🛤️|das Gleis|the platform, track|die Gleise
🎫|die Fahrkarte|the ticket|die Fahrkarten
⏱️|die Verspätung|the delay|die Verspätungen
🕘|die Abfahrt|the departure|die Abfahrten
🏁|die Ankunft|the arrival|die Ankünfte
🚏|die Haltestelle|the stop|die Haltestellen
🗓️|der Fahrplan|the timetable|die Fahrpläne
🧳|der Koffer|the suitcase|die Koffer
💺|der Sitzplatz|the seat|die Sitzplätze
📢|die Durchsage|the announcement|die Durchsagen
🔁|umsteigen|to change trains|ich steige um, bin umgestiegen
🚪|einsteigen|to get on|ich steige ein, bin eingestiegen
⬅️|aussteigen|to get off|ich steige aus, bin ausgestiegen
😱|verpassen|to miss (a train)|ich habe verpasst
⏰|pünktlich|on time|opposite: verspätet`,
weg: `🛣️|die Straße|the street|die Straßen
🚦|die Ampel|the traffic light|die Ampeln
✖️|die Kreuzung|the junction|die Kreuzungen
🌉|die Brücke|the bridge|die Brücken
↰|die Ecke|the corner|die Ecken
🏛️|der Platz|the square|die Plätze
🗺️|der Stadtplan|the city map|die Stadtpläne
⬆️|geradeaus|straight ahead|
⬅️|links|left|
➡️|rechts|right|
📍|in der Nähe|nearby|die Nähe, dative: der Nähe
🧭|der Weg|the way, path|die Wege
↪️|abbiegen|to turn (off)|ich biege ab, bin abgebogen
🚶|zu Fuß|on foot|
🏧|der Geldautomat|the cash machine|die Geldautomaten`,
cafe: `📖|die Speisekarte|the menu|die Speisekarten
🧾|die Rechnung|the bill|die Rechnungen
🍴|die Gabel|the fork|die Gabeln
🔪|das Messer|the knife|die Messer
🥄|der Löffel|the spoon|die Löffel
🍽️|der Teller|the plate|die Teller
🥤|das Getränk|the drink|die Getränke
🍲|die Suppe|the soup|die Suppen
🍰|der Kuchen|the cake|die Kuchen
🥗|die Vorspeise|the starter|die Vorspeisen
🍛|das Hauptgericht|the main course|die Hauptgerichte
💶|das Trinkgeld|the tip|no common plural
😋|lecker|tasty|
📝|bestellen|to order|ich habe bestellt
💳|bezahlen|to pay|ich habe bezahlt
🤤|hungrig|hungry|also: ich habe Hunger`,
amt: `📄|das Formular|the form|die Formulare
📅|der Termin|the appointment|die Termine
🛂|der Reisepass|the passport|die Reisepässe
✍️|die Unterschrift|the signature|die Unterschriften
🏠|die Anmeldung|the registration|die Anmeldungen
📬|die Adresse|the address|die Adressen
📑|die Bescheinigung|the certificate, proof|die Bescheinigungen
🪪|der Ausweis|the ID card|die Ausweise
🕗|die Öffnungszeiten|the opening hours|plural only here
🔢|die Nummer|the number|die Nummern
✏️|ausfüllen|to fill in|ich fülle aus, habe ausgefüllt
🖊️|unterschreiben|to sign|ich habe unterschrieben
⏳|warten|to wait|warten auf + accusative
🎂|das Geburtsdatum|the date of birth|die Geburtsdaten`,
uni: `🏫|die Vorlesung|the lecture|die Vorlesungen
📝|die Prüfung|the exam|die Prüfungen
📤|die Abgabe|the submission|die Abgaben
📚|die Bibliothek|the library|die Bibliotheken
🍝|die Mensa|the canteen|die Mensen
📓|das Heft|the notebook|die Hefte
💡|die Lösung|the solution|die Lösungen
❓|die Frage|the question|die Fragen
💬|die Antwort|the answer|die Antworten
👩‍🏫|die Professorin|the professor (female)|die Professorinnen
🧠|lernen|to learn, study|ich habe gelernt
✅|bestehen|to pass (an exam)|ich habe bestanden
❌|durchfallen|to fail (an exam)|ich falle durch, bin durchgefallen
😵|schwierig|difficult|opposite: einfach
😌|einfach|easy, simple|opposite: schwierig
📆|das Semester|the semester|die Semester`,
wohnung: `🏠|die Wohnung|the flat|die Wohnungen
🛏️|das Zimmer|the room|die Zimmer
💶|die Miete|the rent|die Mieten
👨‍💼|der Vermieter|the landlord|die Vermieter
🔑|der Schlüssel|the key|die Schlüssel
🍳|die Küche|the kitchen|die Küchen
🚿|das Bad|the bathroom|die Bäder
🪟|das Fenster|the window|die Fenster
🚪|die Tür|the door|die Türen
🔥|die Heizung|the heating|die Heizungen
🪑|der Stuhl|the chair|die Stühle
🗑️|der Müll|the rubbish|no plural
🧺|die Wäsche|the laundry|no common plural
🧹|putzen|to clean|ich habe geputzt
🧽|aufräumen|to tidy up|ich räume auf, habe aufgeräumt
📦|umziehen|to move house|ich ziehe um, bin umgezogen
🔇|leise|quiet|opposite: laut`,
arzt: `🤕|die Kopfschmerzen|the headache|plural in German
🌡️|das Fieber|the fever|no plural
🤧|der Schnupfen|the cold, runny nose|no common plural
😷|der Husten|the cough|no common plural
💊|die Tablette|the tablet|die Tabletten
🏪|die Apotheke|the pharmacy|die Apotheken
📄|das Rezept|the prescription, recipe|die Rezepte
🪪|die Krankenversicherung|the health insurance|die Krankenversicherungen
🦷|der Zahn|the tooth|die Zähne
🧍|der Bauch|the belly|die Bäuche
💪|der Arm|the arm|die Arme
🦵|das Bein|the leg|die Beine
🤒|krank|ill|opposite: gesund
😊|gesund|healthy|opposite: krank
🥱|müde|tired|opposite: wach`,
job: `💼|die Stelle|the position, job|die Stellen
📨|die Bewerbung|the application|die Bewerbungen
📄|der Lebenslauf|the CV|die Lebensläufe
🖋️|der Vertrag|the contract|die Verträge
💶|das Gehalt|the salary|die Gehälter
👥|der Kollege|the colleague (male)|die Kollegen
👩‍💼|die Chefin|the boss (female)|die Chefinnen
🗣️|das Vorstellungsgespräch|the job interview|die Vorstellungsgespräche
🧰|die Erfahrung|the experience|die Erfahrungen
🐛|der Fehler|the mistake, bug|die Fehler
🖥️|der Bildschirm|the screen|die Bildschirme
⌨️|die Tastatur|the keyboard|die Tastaturen
🏖️|der Urlaub|the holiday, time off|die Urlaube
☕|die Pause|the break|die Pausen
🚀|anfangen|to start|ich fange an, habe angefangen
🧩|entwickeln|to develop|ich habe entwickelt`,
reden: `🌤️|das Wetter|the weather|no common plural
❄️|der Schnee|the snow|no plural
🎁|das Geschenk|the present|die Geschenke
🌧️|der Regen|the rain|no common plural
👨‍👩‍👦|die Familie|the family|die Familien
🧑‍🤝‍🧑|der Freund|the friend (male)|die Freunde
📅|das Wochenende|the weekend|die Wochenenden
🎉|die Feier|the celebration|die Feiern
🎵|die Musik|the music|no common plural
📚|das Buch|the book|die Bücher
🗓️|gestern|yesterday|
🌅|morgen|tomorrow|der Morgen: the morning
🌆|heute|today|
⏳|später|later|
🔁|immer|always|opposite: nie
🚫|nie|never|opposite: immer
🤔|vielleicht|maybe|
🥳|sich freuen|to be happy, look forward|sich freuen auf + accusative
🛌|aufstehen|to get up|ich stehe auf, bin aufgestanden`,
kind: `🧸|das Spielzeug|the toy|no common plural: Spielsachen
🏫|die Schule|the school|die Schulen
👧|das Kind|the child|die Kinder
👵|die Großeltern|the grandparents|plural only
🛝|der Spielplatz|the playground|die Spielplätze
🐕|der Hund|the dog|die Hunde
🐈|die Katze|the cat|die Katzen
🍬|die Süßigkeiten|the sweets|usually plural
😠|streng|strict|
✅|erlaubt|allowed|opposite: verboten
⛔|verboten|forbidden|opposite: erlaubt
💭|der Traum|the dream|die Träume`
};
