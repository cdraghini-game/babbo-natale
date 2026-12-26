# Chi ha ucciso Babbo Natale? — Passaggio di consegne

Un giallo da giocare in famiglia la sera di Natale, con una TV, un telefono per giocatore e una regia (Chiara). Questo file raccoglie tutto quello che serve per continuare il lavoro in un'altra chat.

> **Attenzione: questo repository svela il colpevole.** Non farlo vedere ai giocatori prima della partita. Dopo la serata conviene renderlo privato (il sito si spegne) oppure cancellarlo.

## Link

| Cosa | Dove |
|---|---|
| **Il gioco, da aprire sulla TV** | https://cdraghini-game.github.io/babbo-natale/ |
| Repository GitHub | https://github.com/cdraghini-game/babbo-natale (ramo `main`) |
| Il gioco su Claude (copia, pubblica con link) | https://claude.ai/artifact/WjKDGVmyixYhiGk7dfvypC · slug `f0c17b93-5a61-49d6-a18e-72948f82f9b9` |
| «La notte del delitto», minuto per minuto (privata, solo regia) | https://claude.ai/artifact/QMwJSaG6kSZ3bvXT8NWrFn · slug `bd2e8750-ec50-43fb-aaeb-44e8df1765f5` |
| **Tutti i testi, da commentare e modificare** (privato, svela il colpevole) | https://claude.ai/artifact/DYSiqPxi79rufFCofCkNxe |
| «Il fumetto della notte» (privato, solo regia) | https://claude.ai/artifact/S32iJFxYbyoEmXR1ih59Nu · slug `cabd0255-4641-49cc-846d-3a814ecd4dd6` |

Il documento con i testi è la fonte di riferimento, ma le modifiche fatte lì **non cambiano da sole il gioco**: vanno riportate in `index.html`.

Per la serata usa il link GitHub: è quello pensato per TV, regia e telefoni insieme.

## Cosa c'è nel repository

| File | Cosa è |
|---|---|
| `index.html` | **Tutto il gioco** in un solo file: TV, regia (`#r-CODICE`), telefoni (`#g-CODICE`), stampa (`#stampa`). |
| `stampa/da-stampare.pdf` | Tutto da stampare (61 fogli). |
| `stampa/orari-della-sera.pdf` | Solo i 2 fogli con gli orari della sera, per chi ha già stampato il resto. |
| `regia/notte-del-delitto.html` | Sorgente dell'artefatto «La notte del delitto». |
| `regia/fumetto.html` | Sorgente dell'artefatto con il fumetto (21 vignette). È anche dentro il gioco: sulla TV e nella regia, fase «La verità», e negli ultimi quattro fogli della stampa. |
| `strumenti/` | Script di modifica e di prova (vedi sotto). |

## Giocatori e personaggi

| Giocatore | Personaggio | Chiave nel codice | Colpa / segreto |
|---|---|---|---|
| Mamma | L'Epifania | `befana` | Esce di nascosto alle 22:40, per le scale (l'ascensore fa abbaiare i cani), per allenarsi al circolo: timbri 22:45 e 23:54, 5 minuti di strada all'andata e 5 al ritorno (anca nuova, i medici glielo vietano); è la prima a trovare il corpo. |
| Papà | Il Sole Invitto | `sole` | Si addormenta sul divano con la TV accesa (prova 9); alle 23:40 presenta a Babbo Natale il conto dei regali dal 1998 e lo dimentica sul tavolo, sotto il tagliacarte a forma di gladio (prova 2). |
| Zia | La Signora Halloween, con la bassotta fantasma Sansa | `zia` | Alle 22:55 taglia quasi del tutto le redini della slitta (prova 8); alle 23:55 sente qualcuno correre nella camera delle sorelle. |
| Carola | L'Elfa polemica | `elfo` | Appuntamento segreto con Babbo Natale alle 23:15: piano alimentare in cambio dell'annullamento del trasferimento in Toscana. Scrive l'allergia all'uva (prova 3). |
| Costanza | Il Grinch maldestro | `grinch` | Ama il Natale di nascosto; fa i biscotti (prova 6), beve latte (è intollerante) e resta in bagno fino a mezzanotte (prova 4). |
| Dil | Il Krampus ingegnere | `krampus` | Piano di successione e lite con Babbo Natale sul terrazzo alle 22:45; sa delle allergie; mail «Riorganizzazione» alle 23:37 (prova 5). |
| Valerio | **Gesù — il colpevole** | `gesu` | Alle 23:50 va a perdonare Babbo Natale, moltiplica i biscotti (41, a forma di pesce) e trasforma per sbaglio il latte in vino. Brindano e **bevono tutti e due** (prova 7: due bicchieri vuoti): shock allergico all'uva. Non sapeva dell'allergia. |

Cani di casa: Snoopy e Nana (fanno anche l'autopsia). Snoopy e Nana sono lagotti (ricci), Sansa è una bassotta. Babbo Natale muore alle 23:52 (il referto dice tra le 23:30 e mezzanotte), accanto al tavolo della cucina. Il colpevole è fisso (`CULPRIT`): Gesù.

## Come si gioca: le 11 fasi

Preparazione → Il delitto → Le regole → Presentazioni → Primo sospetto → Le domande → L'accusa → Gli obiettivi → La verità → Il ritorno → Classifica.

- **Il delitto:** sulla TV l'introduzione si scrive da sola, lettera per lettera (`tyStart`, velocità in `TYMS`), con il ticchettio dei tasti (`tasto`). Un tocco sul testo o «Avanti» la completa; poi aspetta. Al tocco seguente lo stesso testo si rimpicciolisce e va al suo posto (`tyScena`), e compaiono titolo e piantina. Se comanda la regia da un altro telefono, il passaggio parte da solo. La prima schermata e questa non dicono che è un gioco.
- **Le regole:** 8 schede da spiegare a voce (`REG`), sfogliate con «Avanti» e «Indietro» (`S.rg`). La prima svela titolo e scopo; all'ultima si distribuiscono le carte.
- **Telefoni:** si collegano al «Primo sospetto»: QR, nome, voto.
- **Carte:** ognuno ha 8 carte piegate a metà. Il personaggio e Il mio alibi sono scoperte; Innocente/assassino e le 2 missioni sono coperte e private; movente, «La mia notte» e «Ho visto» si possono girare.
- **Le domande:** a turno, una domanda a testa, a scelta multipla. Non si può cambiare domanda.
  - Risposta giusta: apri una prova, toccando un numero sulla piantina senza sapere cosa c'è dentro, oppure interroghi qualcuno, che gira la carta scelta e la legge senza commenti.
  - Risposta sbagliata: giri una tua carta.
- **Discussione:** alla fine di ogni giro la TV apre da sola 3 minuti di discussione libera.
- **Il referto dell'autopsia:** è nascosto fino a quando tutte le altre prove sono aperte. Poi la TV annuncia «è appena arrivato il referto», con Snoopy e Nana in camice. È la busta 10, e la tiene la regia.
- **Prove:** 9 più il referto. I giocatori sono sempre 7.
- **Il telefono** dei giocatori serve solo a votare: non mostra né carte né prove.
- **Fine del gioco:** quando le prove sono tutte aperte, referto compreso, la TV dice di passare all'accusa. L'accusa si fa solo sul colpevole.
- **La verità:** sulla TV la piantina animata e, accanto, la vignetta del momento con la didascalia. Le didascalie della TV sono in `DIDA` (corte e ironiche, con i nomi veri); quelle in `FUM` sono per il fumetto stampato. Le vignette si muovono (`VIVA`: una funzione per vignetta, legata allo stesso orologio della piantina; i suoni sono in `SU`, stessi secondi). «È stato Gesù» compare solo alla caduta (`SVELA`); «Avanti» prima di quel momento porta lì. Circa 4 minuti a velocità normale, con pausa e velocità regolabile.
- **Il ritorno:** il testo `FINALE` si scrive a macchina e si ferma («…si muove un dito.»); al tocco parte la scena animata `RIT` (90 secondi, disegni del fumetto): Gesù canta, Babbo Natale risorge zombie, un nodo alle redini e via. Dal secondo 36,6 il finale da vecchio film: la didascalia sale al centro, il cerchio nero si chiude sulla luna, «Fine», titoli di coda (`CREDITI`) con il carillon (`CARILLON`). «Avanti» salta prima ai titoli e poi all'ultima schermata, «Rivedi» ripete tutto. Battute in `BOLLE`, didascalie in `TESTI`, suoni in `SUONI`; `__rit(secondi)` la ferma in un punto per le prove.
- **Prove finite:** ultima discussione, poi la TV chiede (`ov` «fin»): accusa, o un giro in più di 7 domande con soli interrogatori. Ogni giro in più (`S.ex`) dà 1 punto all'assassino in classifica. È scritto nella scheda «I punti» sulla TV, non nelle regole stampate.
- **Presentazioni (`presScreen`, 9 schede, «Avanti» le sfoglia):** gli orari che sanno tutti, una persona alla volta con l'alibi e la sua linea del tempo, poi la tabella di tutti. `DICE` contiene solo quello che ognuno *dice* nell'alibi, mai la verità.
- **Regole:** ogni elemento entra con il suo suono (`titolo`, `passo`, `carta`, `punto`, `scheda`, `mazzo` in `DING`). **Tasti:** `TASTO` sceglie tra tre suoni (0 morbido, 1 macchina lontana, 2 scatto).
- **Suoni dei momenti importanti (`DING`, solo sulla TV):** campana a fine discussione, giusto/sbagliato, rintocco al settimo voto dell'accusa (`ascolta` confronta lo stato prima e dopo, quindi va bene anche se si comanda da un altro telefono). **Classifica (`CLA`):** nomi dall'ultimo in su, gli ultimi due restano nascosti fino al rullo di tamburi; circa 11 secondi, un tocco li salta. Prova: `strumenti/suoni.js`.
- **Classifica:** i nomi compaiono dall'ultimo al primo; la frase sulla maggioranza e i premi solo dopo il vincitore; 6 secondi dopo, in alto a destra, «E comunque non si vince niente… cosa vi aspettavate???» con il trombone (`beffa`). In quel momento la TV accende `S.cl` e i telefoni mostrano a ognuno posto, punti e premi (`gView`); prima dicono solo di guardare la TV.
- **«La mia notte»:** il vecchio «segreto» si chiama così. È l'orario della serata più il segreto in cima. Girarla costa 2 punti ed è un'arma a doppio taglio: la notte di un altro può svelare il tuo segreto.

### Le regole come sono nel gioco

**1. Lo scopo.** Babbo Natale è morto, e l'assassino è uno di voi. Lui lo sa, e farà di tutto per non farsi scoprire. Tutti gli altri devono scoprire chi è stato. Potete scegliere di collaborare tra di voi o mentire.

**2. Le carte.** Ognuno ha otto carte:

- **Scoperte sul tavolo**
  1. **Il personaggio:** chi sei e che carattere hai. Ti aiuta a entrare nella parte.
  2. **Il mio alibi:** quello che racconti a tutti di aver fatto. Ti difende, finché una prova o una carta non lo smentisce.
- **Coperte e solo per te**

  3. **Innocente o assassino:** la sai solo tu e non si gira mai. Non dire a nessuno cosa c'è scritto.
  4. **Missione segreta 1:** una cosa da fare durante il gioco senza farti notare. Vale 2 punti, ma se qualcuno la indovina non vale più.
  5. **Missione segreta 2:** un'altra cosa da fare di nascosto, con le stesse regole. Altri 2 punti.
- **Coperte, ma si devono girare se richiesto**

  6. **Il movente:** perché ce l'avevi con Babbo Natale. Ti rende sospetto, ma non prova che sei stato tu.
  7. **La mia notte:** cosa hai fatto, ora per ora. È la carta più pericolosa: svela il tuo segreto, può smentire il tuo alibi e ti costa 2 punti. Però può anche scagionarti.
  8. **Ho visto:** cosa hai visto o sentito quella sera. Aiuta le indagini e può mettere nei guai qualcun altro.

**3. Il telefono.** Inquadri il QR sulla TV e scegli il tuo nome. Il telefono serve solo a votare, di nascosto: il primo sospetto e l'accusa finale. Tutto il resto è sulla TV e sul tavolo.

**Come si risolve?** Ricostruite ora per ora chi era dove. Confrontate gli alibi con le prove e con quello che hanno visto gli altri. Attenzione: tutti hanno qualcosa da nascondere, e chi mente non è per forza l'assassino.

#### Come si svolge il gioco

Il gioco segue questo ordine:

**1. Presentazioni:** A turno, ognuno legge «Il personaggio» e «Il mio alibi».

**2. Primo sospetto:** Quando hanno parlato tutti, ognuno vota sul telefono chi gli sembra più sospetto.

**3. Il quiz:** A turno, ognuno risponde a una domanda.

- **Risposta giusta:** scegli tu se aprire una prova o interrogare qualcuno. Qui sotto trovi cosa vuol dire.
  - **Aprire una prova** significa sceglierne una dalla piantina, a scatola chiusa. Sai dove è stata trovata, ma non cosa c'è dentro. Prendi la busta con quel numero, la apri e la leggi ad alta voce. Le prove sono 9, ma una volta aperte tutte sarà pronto **Il referto dell'autopsia.**
  - **Interrogare qualcuno** significa scegliere una persona e farle girare una carta ancora coperta. La carta la scegli tu: «Il movente», «La mia notte» o «Ho visto». Chi è interrogato la gira e la legge ad alta voce, così com'è: niente commenti e niente spiegazioni. Una carta girata resta girata. Se è «La mia notte», costa 2 punti a chi la gira. Attenzione: è un'arma a doppio taglio. La notte di un altro può svelare anche il tuo segreto: se racconta che a una certa ora tu non c'eri, lo scoprono tutti.
- **Risposta sbagliata:** giri tu una delle tue carte, a scelta tra «Il movente», «La mia notte» e «Ho visto», e la leggi ad alta voce. Attenzione a cosa scegliere!

**4. La discussione:** Dopo ogni giro di domande, quando hanno risposto tutti una volta, ci sono 3 minuti di discussione. Lì si può dire quello che si vuole: chiedere, accusare, difendersi, mentire. Poi si ricomincia con un altro giro di domande, finché le prove non sono tutte aperte.

**5. L'accusa finale:** Quando tutte le prove sono aperte, referto compreso, ognuno sceglie sul telefono, di nascosto, il colpevole. Vota anche l'assassino, per non farsi scoprire. Poi si svelano le missioni, la verità e la classifica.

#### Da sapere per giocare bene

**Le carte non mentono.** A voce si può mentire, per coprire il proprio segreto. Una carta girata dice sempre la verità, ma non tutta.

**Le missioni.** Prova a completare le tue missioni senza farti notare. Se qualcuno ti accusa di una missione e indovina, giri la carta: non vale più.

**I punti.** Accusa giusta: 5. Primo sospetto giusto: 2. Ogni risposta giusta: 1. Ogni missione completata: 2. «La mia notte» girata: meno 2. L'assassino prende 1 punto per ogni persona che non lo accusa: sia nel primo sospetto, sia nell'accusa finale.

### La serata con un telefono solo (AirPlay)

- Il gioco si apre su GitHub Pages dal telefono di chi conduce, in orizzontale, e si proietta sulla TV con AirPlay. Si comanda tutto toccando quello schermo. La regia su un secondo telefono resta possibile (prima schermata, «Opzioni», «Comandi su un altro telefono»), ma non serve.
- Sui telefoni la pagina della TV usa una larghezza fissa di 1280 (classe `mir`, funzione `vport`); lo schermo resta acceso con il Wake Lock.
- **A schermo intero:** in Safari, Condividi → Aggiungi alla schermata Home; aperto dall'icona (`icona.png`) il gioco non ha le barre. L'app della Home ha una memoria separata da Safari: la partita va iniziata e finita nello stesso posto.
- **Voti:** passano da tre servizi uguali (`SRV`: ntfy.envs.net, ntfy.adminforge.de, ntfy.sh); si manda a tutti e si ascoltano tutti. Il 24/12/2026 ntfy.sh ha cominciato a rifiutare i messaggi («blocked»), per questo ce ne sono tre. Il QR contiene già fase, partita e ora (`qrG`), quindi il telefono vota senza aspettare la TV. Se l'invio fallisce il telefono lo dice; «Rimanda il voto» lo ripete. Se la TV non riceve, lo scrive sotto il QR (`#net`). Ultima risorsa: «Oppure a mano» sulla TV. Prova: `strumenti/voto.js` (con `vero` usa la rete vera).
- **L'accusa** ha due parti: chi è stato (5 punti) e se l'omicidio è colposo o doloso (altri 2 punti, solo a chi ha indovinato il colpevole). Risposta giusta: **colposo** (`KDOL`), perché Gesù non sapeva dell'allergia. Le regole stampate non lo dicono: va spiegato a voce.
- **Missione indovinata?** (schermata delle domande e discussione): registra chi l'ha scoperta; la missione non vale più.
- **Premi speciali**, accanto alla classifica e senza punti (`awards`): «Testimone scomodo» (domande delle categorie Famiglia e Animali di casa), «Naso da segugio» (prove aperte, referto compreso), «Terzo grado» (carte fatte girare con gli interrogatori più missioni indovinate). In caso di parità il premio è condiviso.
- «Ho toccato per sbaglio» annulla l'ultima risposta. «Azzera tutto» (ultima schermata, o «Opzioni» nella prima) serve dopo la prova generale.
- La libreria del QR è dentro `index.html`.

## Le domande del trivia (56)

Ordine in cui escono; le ultime 14 sono di riserva. Una domanda non va mai a chi è in `w`, e se c'è `only` va solo a quelle persone. Le domande non si ripetono. Nelle simulazioni una partita usa di solito 19–38 turni.

1. [Natale nel mondo] In quale paese a Natale è tradizione mangiare pollo fritto da un fast food?
   **Giappone** ✓ · Australia · Messico · Corea del Sud
2. [Famiglia] Qual era l'argomento della tesi triennale di Carola? *(mai a: Carola)*
   Il tè · Il riso · Il cioccolato · **Il caffè** ✓
3. [Animali di casa] Quando Nana deve mettere il collare elisabettiano (il cono), cosa fa?
   Riesce a toglierselo · Ringhia · **Non cammina** ✓ · Cammina solo in retromarcia
4. [Cibo] Il pandoro è tipico di quale città?
   Treviso · **Verona** ✓ · Vicenza · Milano
5. [Famiglia] In montagna, papà vuole pagare il famoso «battesimo sugli sci» di Dil e Valerio. Com'è andata? *(mai a: Papà, Dil, Valerio, Carola)*
   **Gli hanno rifiutato tutte le carte: aveva superato i limiti** ✓ · Ha pagato anche quello di uno sconosciuto · Gli hanno fatto un grande sconto · Ha pagato il doppio per sbaglio
6. [Famiglia] L'ultima volta che è stata in Toscana, dove abitava Carola? *(solo a: Dil)*
   Calenzano · Poggibonsi · **Campi Bisenzio** ✓ · Borgo Bisenzio
7. [Milano e dintorni] Quale di questi è un vero comune vicino a Milano?
   Cassoeula d'Adda · Sciur Brambilla Brianza · Polentone sul Naviglio · **Bubbiano** ✓
8. [Famiglia] Cosa indossava sempre Zia quando faceva fare la prima guida alle nipoti? *(mai a: Zia, Carola, Costanza)*
   Il collare cervicale · **Il casco** ✓ · Il paradenti · Gli occhiali protettivi
9. [Famiglia] Qual è il motto di famiglia in vacanza?
   Hakuna Matata · Carpe Diem · Chi va piano va sano e va lontano · **No Rules** ✓
10. [Famiglia] Mamma va sempre ai concerti di Claudio Baglioni. A quanti è andata nel 2026? *(mai a: Mamma)*
   **Uno** ✓ · Tre · Cinque · Due
11. [Famiglia] Da bambina, qual era il cartone animato preferito di Costanza? *(mai a: Costanza)*
   Alla ricerca di Nemo · Il re leone · **Shrek** ✓ · Toy Story
12. [Sci e montagna] Qual è la montagna più alta delle Alpi?
   Gran Paradiso · **Monte Bianco** ✓ · Cervino · Monte Rosa
13. [Famiglia] Quanti CID ha compilato Chiara in vita sua?
   **Uno** ✓ · Tre · Due · Nessuno
14. [Musica] Quale di queste NON è una canzone di Claudio Baglioni? *(solo a: Papà, Valerio, Dil, Zia)*
   La vita è adesso · Io dal mare · **Perdere l'amore** ✓ · Domani mai
15. [Antica Roma] Quale imperatore ha iniziato la costruzione del Colosseo?
   Augusto · Traiano · Nerone · **Vespasiano** ✓
16. [Famiglia] Papà le aveva detto di aspettare, ma Carola ha fatto lo stesso il bagno nella «piscina di pinoli». Si è sentita male e per poco non se l'è fatta sotto! Che cosa aveva mangiato? *(mai a: Carola)*
   Una pizza · **McDonald's** ✓ · I pinoli trovati in piscina · Un frullato gelato
17. [Famiglia] Che lavoro fa Chiara? *(mai a: Dil)*
   **Progetta reti in fibra ottica** ✓ · Installa la fibra · Progetta reti cellulari · L'ottica
18. [Cibo] In quale città è nato il panettone?
   Genova · Torino · Verona · **Milano** ✓
19. [Animali di casa] Quando lo portate fuori, cosa cerca sempre di mangiare Snoopy?
   I fazzoletti di carta · **Le cacche** ✓ · Le briciole · Le foglie
20. [Famiglia] Di cosa ha una collezione infinita Mamma? *(mai a: Mamma, Carola)*
   Borse · Scarpe · **Occhiali da sole** ✓ · Gioielli
21. [Natale nel mondo] Da quale paese arriva la tradizione dell'albero di Natale addobbato?
   **Germania** ✓ · Stati Uniti · Inghilterra · Svezia
22. [Antica Roma] Secondo la tradizione, in che anno è stata fondata Roma?
   476 d.C. · 509 a.C. · 27 a.C. · **753 a.C.** ✓
23. [Famiglia] A Ponza, Valerio porta il SUP a piedi da Le Forna a Cala dell'Acqua. Cosa succede quando lo appoggia per terra? *(mai a: Valerio, Carola)*
   Qualcuno cerca di rubarlo · **Si incastra il filo della valvola e si sgonfia subito** ✓ · Lo porta via il vento · Si buca su uno scoglio
24. [Famiglia] Da piccole, quando Chiara e Carola avevano bisogno di contanti, a chi chiedevano più spesso un prestito? *(mai a: Costanza, Carola)*
   A mamma · A nonno · **A Costanza** ✓ · A papà
25. [Cibo] Quale di questi alimenti ha più proteine ogni 100 grammi?
   Petto di pollo · Uova · Tonno al naturale · **Parmigiano Reggiano** ✓
26. [Famiglia] Papà ha restaurato la Basilica Ulpia, nel Foro di Traiano. Con quale tecnica? *(mai a: Papà)*
   La sottofondazione · **L'anastilosi** ✓ · Il cuci e scuci · L'opus reticulatum
27. [Famiglia] Di quale animale Zia collezionava qualsiasi gadget? *(mai a: Zia, Papà)*
   **La mucca** ✓ · Il gatto · Il gufo · L'elefante
28. [Film di Natale] In «Mamma, ho riperso l'aereo», in quale città finisce per sbaglio Kevin?
   Miami · Chicago · **New York** ✓ · Parigi
29. [Famiglia] Qualche anno fa Carola è stata fermata con un tasso alcolemico di… *(mai a: Carola)*
   1,21 · 0,25 · 0,46 · **0,52** ✓
30. [Famiglia] Cosa vuol dire fare una costanzata? *(mai a: Costanza)*
   Preparare un dolce molto buono · **Fare una cavolata per distrazione** ✓ · Fare un favore a Costanza · Fare un dispetto
31. [Sci e montagna] Il giro sciistico del Sellaronda gira intorno a quale gruppo montuoso?
   Marmolada · Sassolungo · **Sella** ✓ · Civetta
32. [Famiglia] A Coney Island, in Ohio, Chiara e papà fanno più di due ore di fila per «la giostra più vecchia del mondo». Cosa succede al tornello? *(mai a: Papà, Mamma)*
   **Chiara dice «Papà, mi sento male» e se ne vanno** ✓ · La giostra si rompe e mandano tutti via · Vengono separati e Chiara scoppia a piangere · Chiara è troppo bassa per salire
33. [Famiglia] Per una persona normale, il caffè appena fatto scotta. Per Mamma, invece, è… *(mai a: Mamma)*
   Perfetto · Troppo amaro · Troppo caldo · **Già freddo** ✓
34. [Natale nel mondo] Il Babbo Natale vestito di rosso e bianco è diventato famoso grazie alle pubblicità degli anni '30 di quale marca?
   Nestlé · **Coca-Cola** ✓ · Fanta · Pepsi
35. [Animali di casa] Da dove viene il nome della bassotta Sansa? *(mai a: Zia)*
   Da La Carica dei 101 · Da Harry Potter · **Da Game of Thrones** ✓ · Dal Signore degli Anelli
36. [Famiglia] Appena messi gli sci, cosa ha fatto Valerio? *(mai a: Valerio, Carola)*
   **Ha preso velocità ed è caduto verso valle** ✓ · È rimasto fermo per un'ora, dalla paura · È caduto subito scendendo dalla seggiovia · Ha preso in pieno un bambino
37. [Antica Roma] Come si chiamava la festa romana di dicembre in cui i padroni servivano gli schiavi a tavola?
   Lupercali · Vestalia · **Saturnali** ✓ · Floralia
38. [Famiglia] Mentre ritinteggiava casa, quante volte è caduto dalle scale Dil? *(mai a: Dil)*
   Una · **Due** ✓ · Tre · Mai: è un professionista
39. [Famiglia] Nelle foto di panorama che fa papà, cosa c'è quasi sempre? *(mai a: Papà)*
   **I suoi piedi** ✓ · Chiara, Carola e Costanza venute male · Mamma di spalle · Il suo dito davanti all'obiettivo
40. [Cibo] In questa casa mangiare una banana dopo cena è un crimine grave quanto un omicidio. Ma quante calorie ha davvero una banana media?
   250 · 30 · 400 · **100** ✓
41. [Famiglia] Da piccola Carola si arrotolava intorno alla mano un costume azzurro con la faccia di Titti, e ne ciucciava l'etichetta. Come lo chiamava? *(mai a: Carola, Papà, Mamma, Costanza)*
   Titti · **Quello** ✓ · Blu · Ciuccio
42. [Famiglia] Da piccola, tornando da scuola, Costanza si fermava al supermercato a comprare una merenda proibita da mamma. Ne mangiava un po', e poi faceva sparire le prove. Come? *(mai a: Costanza, Dil)*
   **Costringeva Dil a finire il resto** ✓ · La buttava nel cestino · La mangiava tutta e si sentiva male · La nascondeva nell'armadio
43. [Cibo] Quale città lombarda è famosa per il torrone?
   Bergamo · Mantova · **Cremona** ✓ · Pavia
44. [Natale nel mondo] A Gävle, in Svezia, ogni Natale costruiscono un enorme animale di paglia, e quasi ogni volta qualcuno gli dà fuoco. Che animale è?
   Un cavallo · Una renna · Un orso · **Una capra** ✓
45. [Antica Roma] Che cosa usavano le lavanderie dell'antica Roma per smacchiare i vestiti?
   **L'urina** ✓ · Il latte d'asina · Il vino bianco · L'olio d'oliva
46. [Film di Natale] Nel film «Il Grinch», come si chiama il suo cane?
   Rex · Buddy · **Max** ✓ · Zero
47. [Milano e dintorni] Quante guglie ha il Duomo di Milano?
   365 · 75 · 35 · **135** ✓
48. [Musica] Chi canta «Last Christmas»?
   I Duran Duran · **Gli Wham!** ✓ · I Queen · Gli ABBA
49. [Sci e montagna] Quale città italiana ha ospitato le Olimpiadi invernali del 2006?
   **Torino** ✓ · Bolzano · Aosta · Cortina d'Ampezzo
50. [Natale nel mondo] In quale paese i regali li portano tradizionalmente i Re Magi, la notte tra il 5 e il 6 gennaio?
   Germania · Norvegia · **Spagna** ✓ · Regno Unito
51. [Cibo] Di quale città è tipico il panforte?
   **Siena** ✓ · Perugia · Bologna · Lucca
52. [Antica Roma] In che anno fu ucciso Giulio Cesare?
   27 a.C. · 100 a.C. · 14 d.C. · **44 a.C.** ✓
53. [Film di Natale] In «The Nightmare Before Christmas», come si chiama il protagonista?
   Victor · **Jack** ✓ · Edward · Oscar
54. [Sci e montagna] Qual è la montagna più alta delle Dolomiti?
   Antelao · Civetta · **Marmolada** ✓ · Tofana di Rozes
55. [Musica] Chi canta «All I Want for Christmas Is You»?
   Whitney Houston · Céline Dion · Madonna · **Mariah Carey** ✓
56. [Milano e dintorni] In che giorno si festeggia Sant'Ambrogio, il patrono di Milano?
   **7 dicembre** ✓ · 8 dicembre · 13 dicembre · 6 dicembre

## Cosa stampare

Un solo PDF, `stampa/da-stampare.pdf`: 61 fogli. A4, a colori, solo fronte, scala 100%, con la grafica di sfondo attiva.

1. **Foglio 1:** la piantina, in orizzontale.
2. **Fogli 2–3, gli orari della sera:** uno grande per il tavolo e otto copie piccole da ritagliare. Si danno con le regole, non prima. Aggiunti dopo la prima stampa: sono anche da soli in `stampa/orari-della-sera.pdf`.
3. **Fogli 4–52, 7 per ogni giocatore**, in quest'ordine: Mamma, Papà, Zia, Carola, Costanza, Dil, Valerio.
   - le regole, una copia a testa (2 fogli);
   - personaggio + alibi;
   - innocente/assassino + movente;
   - le due missioni;
   - «Ho visto»;
   - «La mia notte», in orizzontale: si piega a metà come un libro.
4. **Fogli 53–57, le prove e il referto:** 2 per foglio. Ritaglia, piega e mettile nelle buste numerate. La busta del referto la tiene la regia.
5. **Fogli 58–61:** il fumetto della notte. **Solo per la regia, non distribuire.**

Da preparare oltre alla stampa:
- 10 buste numerate (la 10 è il referto), e le forbici;
- la TV aperta sul link GitHub, a schermo intero;
- i telefoni carichi e collegati al Wi-Fi;
- una prova generale il giorno prima.

Le carte di Valerio vanno consegnate senza che gli altri le vedano.

## Regole di scrittura decise con Chiara

- Si scrive in italiano.
- **Quando un personaggio nomina un altro**, va prima il nome nel gioco e poi tra parentesi il nome reale, anche nelle citazioni. Esempio: «il Krampus (Dil)».
- **La banana non c'è più nella storia, per nessuno.** Resta solo la domanda del trivia, riscritta per scherzo.
- **Tutto deve tornare** (orari, luoghi, chi vede chi) prima di cambiare altro.
  - Ogni personaggio ha la sua notte in fasce orarie (`ORARI`).
  - Gesù ha una versione di copertura con un buco tra le 23:50 e mezzanotte (è quella in `ORARI` e in `C.gesu.seg`: non svela niente nemmeno se si gira la carta).
  - La verità vera sta in `TRUTH`, `STORY` e `KTRUTH`.
- **Cucina:**
  - sul tavolo ci sono il conto (prova 2) e i due bicchieri vuoti, uno rovesciato e uno in piedi, con il piatto (prova 7);
  - sul piano di lavoro c'è la teglia (prova 6);
  - il corpo è a terra accanto al tavolo.
- **I cani** abbaiano quando sentono l'ascensore: per questo non reagiscono a Babbo Natale, che entra dal terrazzo.
- **I biscotti** del Grinch sono nascosti nel forno durante le pulizie, fino alle 22:53.

## Come è fatto il codice (per chi modifica)

### Dati principali in `index.html`
- `C`: i personaggi (nome, giocatore, colore, presentazione, alibi, movente, missioni, testo in cima a «La mia notte»).
- `ORARI`, `VIS` («Ho visto»), `PV`, `PVT` e `PIMG`: le prove (titolo, luogo, testo, immagine SVG).
- **Ordine di `QUIZ`:** scelto da Chiara il 24 dicembre. Le prime 28 sono quelle preferite, in giri da sette secondo l'ordine di `R`: Chiara ha deciso a chi va ognuna. Cambiare l'ordine rompe questi abbinamenti. In fondo ci sono le più facili.
- `QUIZ`, `RULES`, `SCRIPT` (copione della regia), `TRUTH`, `STORY`, `ANIM` (animazione della verità sulla piantina) e `FUM` (fumetto: ora, luogo, disegno, didascalia, momento in cui compare sulla TV).
- Funzioni utili: `NPV()` dà il numero di prove (10, referto compreso), `AUT` è l'indice del referto (l'ultimo), `pn(i)` dà il numero mostrato di una prova, `fitQ()` sceglie la domanda.

### Sincronizzazione
TV, regia e telefoni si parlano attraverso i servizi in `SRV`. Lo stato della partita è salvato nel browser della TV.

### Modificare e ripubblicare
1. Modifica `index.html`: i testi stanno nelle costanti qui sopra.
2. Fai le prove con Node e Playwright, dalla cartella del repository (le foto finiscono nella cartella indicata da `OUT`):
   - `node strumenti/partita.js 4 .6`: 4 partite intere in locale, con il 60% di risposte giuste.
   - `node strumenti/dispositivi.js`: TV, regia e 7 telefoni insieme.
   - `node strumenti/telefono.js`: un telefono solo in orizzontale e 7 che votano; conta anche i messaggi.
   - `node strumenti/verita.js`: le 21 vignette sulla TV.
3. `node strumenti/stampa.js` controlla che niente esca dai bordi (deve stampare due liste vuote) e rifà `stampa/da-stampare.pdf`.
4. Le immagini delle prove sono in `strumenti/img/prove/*.svg`; nel gioco stanno in `PIMG`, nello stesso ordine di `PV`.
5. Pubblica:
   - **GitHub:** commit e push su `main`.
   - **Copia su Claude:** ripubblicala con `publish_files` (slug sopra, `shared_live:"public"`, `artifact_title:"Chi ha ucciso Babbo Natale?"`).
   - **Artefatti della regia:** sono privati; si ripubblicano senza `shared_live`.

## Cose ancora aperte

- **Prova 7** (lasciarla libera o farla arrivare alla fine): sospesa. Per ora si apre quando si vuole.
- **Foto per il trivia (sospese per ora)** («Indovina dove», «Indovina chi» con dettagli ritagliati): Chiara le sta cercando. Ogni foto prende il posto di una domanda, oppure si aggiunge alle altre. Chiara ha deciso di metterle nel link pubblico e di rendere privato il repository dopo la partita. Ricorda che dalla cronologia di git vanno tolte, oppure il repository va reso privato o cancellato.
- **Colori di Snoopy e Nana:** confermati da Chiara (Snoopy bianco con le orecchie scure, Nana marrone).
- **Icone dei personaggi con le foto vere:** è un'idea sospesa. La proposta era di usare le foto solo nei PDF stampati, non online.
- **Dopo la serata:** rendere privato o cancellare il repository.

## La tombola (`tombola/index.html`)

Pagina a parte, indipendente dal giallo: https://cdraghini-game.github.io/babbo-natale/tombola/ (se il repository diventa privato si spegne anche lei).

- Uno schermo fa da tabellone (TV, computer o telefono) e può anche giocare; gli altri entrano con il QR (`#CODICE`), fino a 30, con 1–6 cartelle. Funziona anche a distanza, con «Manda il link».
- **Cartelle:** `serie(seme)` fa 6 cartelle con tutti i numeri da 1 a 90 una volta sola. Il seme è tavolo/partita/giocatore/cambio, quindi il tabellone ricalcola le cartelle di tutti e controlla da sé ogni vincita.
- **Vincite:** ambo, terno, quaterna, cinquina, tombola, in quest'ordine. Si chiamano dal telefono; chi ha fatto lo stesso premio con lo stesso numero divide. «Vincita a voce» serve se un telefono non funziona o per le cartelle di carta.
- **Rete:** gli stessi tre servizi del giallo. Il tabellone manda ogni volta lo stato intero, quindi un messaggio perso non fa danni. Una partita sono circa 100 messaggi: ntfy.sh ne accetta 250 al giorno, poi restano gli altri due.
- **Prove:** `node strumenti/tombola.js 1` e `node strumenti/tombola.js 2` (indipendenti, anche insieme); con `vero` usa la rete vera.
