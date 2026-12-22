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
| «Gli ultimi incontri di Babbo Natale», fumetto (privato, solo regia) | https://claude.ai/artifact/S32iJFxYbyoEmXR1ih59Nu · slug `cabd0255-4641-49cc-846d-3a814ecd4dd6` |

Per la serata usa il link GitHub: è quello pensato per TV, regia e telefoni insieme.

## Cosa c'è nel repository

| File | Cosa è |
|---|---|
| `index.html` | **Tutto il gioco** in un solo file: TV, regia (`#r-CODICE`), telefoni (`#g-CODICE`), stampa (`#stampa`). |
| `stampa/da-stampare-6-giocatori.pdf` | Tutto da stampare senza la zia (38 pagine). |
| `stampa/da-stampare-7-giocatori-con-zia.pdf` | Tutto da stampare con la zia (44 pagine). |
| `regia/notte-del-delitto.html` | Sorgente dell'artefatto «La notte del delitto». |
| `regia/fumetto.html` | Sorgente dell'artefatto con il fumetto. È anche dentro il gioco: regia, fase «La verità», e nelle ultime due pagine della stampa. |
| `strumenti/` | Script di modifica e di prova (vedi sotto). |

## Giocatori e personaggi

| Giocatore | Personaggio | Chiave nel codice | Colpa / segreto |
|---|---|---|---|
| Mamma | L'Epifania | `befana` | Esce di nascosto alle 22:40, per le scale (l'ascensore fa abbaiare i cani), per allenarsi al circolo: timbri 22:45 e 23:54, 5 minuti di strada all'andata e 5 al ritorno (anca nuova, i medici glielo vietano); è la prima a trovare il corpo. |
| Papà | Il Sole Invitto | `sole` | Si addormenta sul divano; alle 23:40 litiga con Babbo Natale sul 25 dicembre e dimentica il telefono. |
| Carola | L'Elfa polemica | `elfo` | Appuntamento segreto con Babbo Natale alle 23:15: piano alimentare in cambio dell'annullamento del trasferimento in Toscana. Scrive l'allergia all'uva. |
| Costanza | Il Grinch maldestro | `grinch` | Ama il Natale di nascosto; fa i biscotti, beve latte (intollerante) e resta in bagno fino a mezzanotte. |
| Dil | Il Krampus | `krampus` | Piano di successione e lite con Babbo Natale sul terrazzo alle 22:45; sa delle allergie. |
| Valerio | **Gesù — il colpevole** | `gesu` | Alle 23:50 moltiplica i biscotti (a forma di pesce) e trasforma per sbaglio il latte in vino: shock allergico all'uva. Non sapeva dell'allergia. |
| Zia (facoltativa, 7ª) | La Signora Halloween, con la bassotta fantasma Sansa | `zia` | Alle 22:55 taglia le redini della slitta; alle 23:55 sente qualcuno correre nella camera delle sorelle. |

Cani di casa: Snoopy e Nana (fanno anche l'autopsia). Babbo Natale muore tra le 23:50 e le 23:58, accanto al tavolo della cucina. Il colpevole è fisso (`CULPRIT`): Gesù.

## Come si gioca: le 11 fasi

Preparazione → Il delitto → I personaggi → Presentazioni → Primo sospetto → Le domande → L'accusa → Gli obiettivi → La verità → Il ritorno → Classifica.

- **Carte:** ognuno ha 8 carte piegate a metà. Il personaggio e Il mio alibi sono scoperte; Innocente/assassino e le 2 missioni sono coperte e private; movente, «La mia notte» e «Ho visto» si possono girare.
- **Le domande:** a turno, una domanda a testa, a scelta multipla. Non si può cambiare domanda.
  - Risposta giusta: apri una prova, toccando un numero sulla piantina senza sapere cosa c'è dentro, oppure interroghi qualcuno, che gira la carta scelta e la legge senza commenti.
  - Risposta sbagliata: giri una tua carta.
- **Discussione:** alla fine di ogni giro la TV apre da sola 3 minuti di discussione libera.
- **Il referto dell'autopsia:** è nascosto fino a quando tutte le altre prove sono aperte. Poi la TV annuncia «è appena arrivato il referto», con Snoopy e Nana in camice. Ha sempre l'ultimo numero (8, o 9 con la zia), e la busta la tiene la regia.
- **Prove:** 7 più il referto (8 più il referto con la zia, che aggiunge la slitta sul terrazzo).
- **Fine del gioco:** quando prove e carte sono finite, la TV dice di passare all'accusa. L'accusa si fa solo sul colpevole: niente arma.
- **«La mia notte»:** il vecchio «segreto» si chiama così. È l'orario della serata più il segreto in cima. Girarla costa 2 punti ed è un'arma a doppio taglio: la notte di un altro può svelare il tuo segreto.

### Le regole come sono nel gioco
1. **Lo scopo.** Babbo Natale è morto, e l'assassino è uno di voi. Lui lo sa, e farà di tutto per non farsi scoprire. Tutti gli altri devono scoprire chi è stato.
2. **Le carte.** Ognuno ha otto carte, piegate a metà. Scoperte sul tavolo: «Il personaggio» e «Il mio alibi». Coperte e solo per te: «Innocente o assassino» e le due missioni. Coperte, ma si possono girare: movente, «La mia notte» e «Ho visto». «La mia notte» racconta ora per ora cosa hai fatto davvero, e svela anche il tuo segreto.
3. **Il telefono.** Inquadri il QR sulla TV e scegli il tuo nome. Sul telefono trovi la scaletta della serata, le prove aperte e le carte girate. Lì voti, di nascosto, il primo sospetto e l'accusa finale.
4. **Presentazioni e primo sospetto.** A turno, ognuno legge «Il personaggio» e «Il mio alibi». Quando hanno parlato tutti, ognuno vota sul telefono chi gli sembra più sospetto.
5. **Le domande.** A turno, ognuno risponde a una domanda. Risposta giusta: scegli tu se aprire una prova o interrogare qualcuno. Le prove si scelgono dalla piantina, senza sapere cosa c'è dentro. Il referto dell'autopsia arriva solo quando tutte le altre prove sono aperte. Risposta sbagliata: giri tu una delle tue carte, a scelta tra movente, «La mia notte» e «Ho visto», e la leggi ad alta voce.
6. **Le prove.** Chi apre una prova prende la busta con quel numero e la legge ad alta voce. Poi la busta resta aperta sul tavolo, per tutti.
7. **Gli interrogatori.** Chi interroga sceglie una persona e una sua carta coperta: movente, «La mia notte» o «Ho visto». Lei la gira e la legge ad alta voce, così com'è: niente commenti e niente spiegazioni. Una carta girata resta girata. Se è «La mia notte», costa 2 punti a chi la gira. Attenzione: è un'arma a doppio taglio. La notte di un altro può svelare anche il tuo segreto: se racconta che a una certa ora tu non c'eri, lo scoprono tutti.
8. **La discussione.** Dopo ogni giro di domande, quando hanno risposto tutti una volta, ci sono 3 minuti di discussione. Lì si può dire quello che si vuole: chiedere, accusare, difendersi, mentire.
9. **Le carte non mentono.** A voce si può mentire, per coprire il proprio segreto. Una carta girata dice sempre la verità, ma non sempre tutta.
10. **Le missioni.** Prova a completare le tue missioni senza farti notare. Se qualcuno ti accusa di una missione e indovina, giri la carta: non vale più. Se sbaglia, è lui a girare la sua carta del movente.
11. **L'accusa.** Alla fine ognuno sceglie sul telefono, di nascosto, il colpevole. Vota anche l'assassino, per non farsi scoprire.
12. **Come si risolve.** Ricostruite ora per ora chi era dove. Confrontate gli alibi con le prove e con quello che hanno visto gli altri. Attenzione: tutti hanno qualcosa da nascondere, e chi mente non è per forza l'assassino.
13. **I punti.** Accusa giusta: 5. Primo sospetto giusto: 2. Ogni risposta giusta: 1. Ogni missione completata: 2. «La mia notte» girata: meno 2. L'assassino prende 1 punto per ogni persona che non lo accusa: sia nel primo sospetto, sia nell'accusa finale.

## Le domande del trivia (42)

Ordine in cui escono. Una domanda non va mai alla persona di cui parla (`w`); quella su Baglioni va solo a chi non lo conosce (`only`). Le domande non si ripetono. Le simulazioni dicono che una partita usa 26–38 turni.

1. [Natale nel mondo] In quale paese a Natale è tradizione mangiare pollo fritto da un fast food?
   **Giappone** ✓ · Corea del Sud · Australia · Messico
2. [Famiglia] Quanti CID ha compilato Chiara in vita sua?
   Nessuno · **Uno** ✓ · Due · Tre
3. [Antica Roma] Come si chiamava la festa romana di dicembre in cui i padroni servivano gli schiavi a tavola?
   Lupercali · **Saturnali** ✓ · Floralia · Vestalia
4. [Famiglia] Che cosa aveva mangiato Carola prima del bagno nella «piscina di pinoli», anche se papà le aveva detto di aspettare? *(mai a: Carola)*
   Un gelato · **Il McDonald's** ✓ · Una pizza · Un sacchetto di pinoli
5. [Famiglia] Per una persona normale, il caffè appena fatto scotta. Per Mamma, invece, è… *(mai a: Mamma)*
   Perfetto · Troppo caldo · **Già freddo** ✓ · Da bere con il ghiaccio
6. [Cibo] In quale città è nato il panettone?
   Verona · Torino · **Milano** ✓ · Genova
7. [Famiglia] A Coney Island, in Ohio, Chiara e papà fanno più di due ore di fila per «la giostra più vecchia del mondo». Cosa succede al tornello? *(mai a: Papà)*
   La giostra si rompe · Chiara è troppo bassa per salire · **Chiara dice «Papà, mi sento male» e se ne vanno** ✓ · Chiudono per la pioggia
8. [Famiglia] Da piccola Carola si arrotolava intorno alla mano un costume azzurro con la faccia di Titti, e ne ciucciava l'etichetta. Come lo chiamava? *(mai a: Carola)*
   Titti · **Quello** ✓ · Ciuccio · Blu
9. [Film di Natale] In «Mamma, ho riperso l'aereo», in quale città finisce per sbaglio Kevin?
   **New York** ✓ · Chicago · Miami · Parigi
10. [Famiglia] Da piccole, quando Chiara e Carola avevano bisogno di cash, a chi chiedevano più spesso un prestito? *(mai a: Costanza, Carola)*
   A papà · A mamma · **A Costanza** ✓ · Al nonno
11. [Famiglia] Cosa indossava sempre la zia quando faceva fare la prima guida alle nipoti? *(mai a: Zia)*
   **Il casco** ✓ · Il collare cervicale · Gli occhiali protettivi · Il paradenti
12. [Famiglia] Di quale animale la zia colleziona qualsiasi gadget? *(mai a: Zia)*
   Il gufo · Il gatto · **La mucca** ✓ · L'elefante
13. [Antica Roma] Secondo la tradizione, in che anno è stata fondata Roma?
   509 a.C. · **753 a.C.** ✓ · 27 a.C. · 476 d.C.
14. [Famiglia] Che lavoro fa Chiara?
   L'ottica · **Progetta reti in fibra ottica** ✓ · Installa la fibra nelle case · Installa antenne
15. [Famiglia] Nelle foto di panorama che fa papà, cosa c'è quasi sempre? *(mai a: Papà)*
   Il suo dito davanti all'obiettivo · **I suoi piedi** ✓ · Mamma di spalle · Un turista che passa
16. [Cibo] In questa casa mangiare una banana dopo cena è un crimine grave quanto un omicidio. Ma quante calorie ha davvero una banana media?
   30 · **100** ✓ · 250 · 400
17. [Milano e dintorni] Quale di questi è un vero comune vicino a Milano?
   Polentone sul Naviglio · **Bubbiano** ✓ · Cassoeula d'Adda · Sciur Brambilla Brianza
18. [Famiglia] In montagna, papà vuole pagare il «battesimo sugli sci» di Dil e Valerio. Com'è andata? *(mai a: Papà, Dil, Valerio)*
   **Gli hanno rifiutato tutte le carte: aveva superato i limiti** ✓ · Gli hanno fatto un grande sconto · Ha pagato il doppio per sbaglio · Ha pagato quello di uno sconosciuto
19. [Natale nel mondo] Da quale paese arriva la tradizione dell'albero di Natale addobbato?
   **Germania** ✓ · Svezia · Inghilterra · Stati Uniti
20. [Natale nel mondo] Il Babbo Natale vestito di rosso e bianco è diventato famoso grazie alle pubblicità degli anni '30 di quale marca?
   Pepsi · **Coca-Cola** ✓ · Fanta · Nestlé
21. [Famiglia] Papà ha restaurato la Basilica Ulpia, nel Foro di Traiano. Con quale tecnica? *(mai a: Papà)*
   L'affresco · **L'anastilosi** ✓ · Lo stucco veneziano · L'intarsio
22. [Antica Roma] Quale imperatore ha iniziato la costruzione del Colosseo?
   Nerone · Augusto · Traiano · **Vespasiano** ✓
23. [Animali di casa] Quando lo portate fuori, cosa cerca sempre di mangiare Snoopy?
   **Le cacche che trova** ✓ · Le briciole · I fazzoletti di carta · Le foglie
24. [Cibo] Quale di questi alimenti ha più proteine ogni 100 grammi?
   Uova · **Parmigiano Reggiano** ✓ · Petto di pollo · Tonno al naturale
25. [Famiglia] Da bambina, qual era il cartone animato preferito di Costanza? *(mai a: Costanza)*
   Toy Story · **Shrek** ✓ · Alla ricerca di Nemo · Il re leone
26. [Famiglia] Qualche anno fa Carola è stata fermata con un tasso alcolemico di… *(mai a: Carola)*
   0,0 · 0,25 · **0,52** ✓ · 1,2
27. [Sci e montagna] Il giro sciistico del Sellaronda gira intorno a quale gruppo montuoso?
   Marmolada · Sassolungo · **Sella** ✓ · Civetta
28. [Famiglia] Mentre ritinteggiava casa, quante volte è caduto dalle scale Dil? *(mai a: Dil)*
   Una · **Due** ✓ · Tre · Mai: è un professionista
29. [Famiglia] Su cosa era la tesi triennale di Carola? *(mai a: Carola)*
   Il cioccolato · Il tè · **Il caffè** ✓ · Il riso
30. [Famiglia] Di cosa ha una collezione infinita Mamma? *(mai a: Mamma)*
   Borse · **Occhiali da sole** ✓ · Scarpe · Gioielli
31. [Cibo] Il pandoro è tipico di quale città?
   Vicenza · Milano · Treviso · **Verona** ✓
32. [Famiglia] Appena messi gli sci, cosa ha fatto Valerio? *(mai a: Valerio)*
   È rimasto fermo per un'ora, dalla paura · **Ha preso velocità ed è caduto verso valle, senza prendere nessun bambino** ✓ · È caduto scendendo dalla seggiovia · Ha preso in pieno un bambino
33. [Famiglia] A Ponza, Valerio porta il SUP a piedi da Le Forna a Cala dell'Acqua. Cosa succede quando lo appoggia per terra? *(mai a: Valerio)*
   Lo porta via il vento · Si buca su uno scoglio · **Si incastra il filo della valvola e si sgonfia subito** ✓ · Se lo prende un altro
34. [Famiglia] Mamma va sempre ai concerti di Claudio Baglioni. A quanti è andata nel 2026? *(mai a: Mamma)*
   **Uno** ✓ · Tre · Cinque · Due
35. [Musica] Quale di queste NON è una canzone di Claudio Baglioni? *(solo a: Papà, Valerio, Dil, Zia)*
   Questo piccolo grande amore · Strada facendo · **Azzurro** ✓ · La vita è adesso
36. [Famiglia] Da piccola, tornando da scuola, Costanza si fermava al supermercato a comprare una merenda proibita da mamma. Ne mangiava un po', e poi faceva sparire le prove. Come? *(mai a: Costanza, Dil)*
   La nascondeva nell'armadio · La buttava nel cestino · **Costringeva Dil a finire il resto** ✓ · La dava ai cani
37. [Famiglia] Qual è il motto di famiglia in vacanza?
   Hakuna Matata · **No Rules** ✓ · Carpe Diem · Chi va piano va sano e va lontano
38. [Famiglia] L'ultima volta che è stata in Toscana, dove abitava Carola? *(mai a: Carola)*
   Poggibonsi · Calenzano · Firenze · **Campi Bisenzio** ✓
39. [Animali di casa] Quando Nana deve mettere il collare elisabettiano (il cono), cosa fa?
   Riesce a toglierselo · **Non cammina** ✓ · Cammina solo in retromarcia · Ringhia
40. [Famiglia] In famiglia si dice spesso: «Hai fatto una costanzata!». Ma che cos'è una costanzata? *(mai a: Costanza)*
   Un dolce fatto da Costanza · Un regalo fatto da Costanza · **Una cavolata fatta per distrazione** ✓ · Un favore fatto da Costanza
41. [Animali di casa] Da dove viene il nome della bassotta Sansa? *(mai a: Zia)*
   Da una santa · **Da Game of Thrones** ✓ · Da Harry Potter · Da una marca di salumi
42. [Sci e montagna] Qual è la montagna più alta delle Alpi?
   Monte Rosa · Cervino · Gran Paradiso · **Monte Bianco** ✓

## Cosa stampare

Un solo PDF: senza zia 38 pagine, con zia 44. A4, a colori, solo fronte, scala 100%, con la grafica di sfondo attiva.

1. **Pagina 1:** le regole.
2. **Pagina 2:** la piantina, in orizzontale.
3. **5 fogli per ogni giocatore:**
   - personaggio + alibi;
   - innocente/assassino + movente;
   - le due missioni;
   - «Ho visto»;
   - «La mia notte».
4. **Le prove:** 2 per foglio. Ritaglia, piega e mettile nelle buste numerate. La busta del referto la tiene la regia.
5. **Ultime 2 pagine:** il fumetto della notte. **Solo per la regia, non distribuire.**

Da preparare oltre alla stampa:
- 8 o 9 buste numerate, e le forbici;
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
  - Gesù ha una versione di copertura con un buco tra le 23:35 e mezzanotte (`COVER`).
  - La verità vera sta in `TRUTH`, `STORY` e `KTRUTH`.
- **Cucina:**
  - sul tavolo ci sono il telefono (prova 2) e i due bicchieri, uno rovesciato e uno pieno, con il piatto (prova 7);
  - sul piano di lavoro c'è la teglia (prova 6);
  - il corpo è a terra accanto al tavolo.
- **I cani** abbaiano quando sentono l'ascensore: per questo non reagiscono a Babbo Natale, che entra dal terrazzo.
- **I biscotti** del Grinch sono nascosti nel forno durante le pulizie, fino alle 22:53.

## Come è fatto il codice (per chi modifica)

### Dati principali in `index.html`
- `C`: i personaggi (nome, giocatore, colore, presentazione, alibi, movente, missioni, contesto del segreto).
- `ORARI`, `COVER`, `VIS` («Ho visto»), `PV`, `PVT` e `PIMG`: le prove (titolo, luogo, testo, immagine SVG).
- `QUIZ`, `RULES`, `SCRIPT` (copione della regia), `TRUTH`, `STORY`, `ANIM` (animazione della verità sulla piantina) e `FUM` (fumetto).
- Funzioni utili: `NPV()` dà il numero di prove (8 o 9), `AUT=7` è l'indice del referto, `pn(i)` dà il numero mostrato di una prova, `fitQ()` sceglie la domanda.

### Sincronizzazione
TV, regia e telefoni si parlano attraverso ntfy.sh (`NTFY`). Lo stato della partita è salvato nel browser della TV.

### Modificare e ripubblicare
1. Modifica `index.html`. Gli script Python in `strumenti/` partono con `exec(open('hdr.py').read())`. `hdr.py` legge `/home/user/natale/index.html`: se cambi percorso, modifica la variabile `p`.
   - `rep(a,b)` sostituisce un testo che deve comparire una sola volta.
   - `getc` e `setconst` leggono e scrivono le costanti JSON.
   - `setf(ruolo,campo,valore)` cambia un campo di un personaggio.
   - Alla fine bisogna salvare con `open(p,'w').write(s)`.
2. Fai le prove con Node e Playwright (`node strumenti/t12.js` e simili). Anche le prove usano percorsi fissi `/home/user/natale/...` da adattare.
   - `t12`: partita in locale.
   - `t16`: TV, regia e telefoni.
   - `t25`: discussione.
   - `t26`: niente domande su se stessi.
   - `t27`: piantina e autopsia.
   - `sim.js`: simula partite intere.
   - `ovf3.js`: controlla che le carte stampate non escano dai bordi (deve stampare `[]`).
3. Rifai i PDF con `node strumenti/t8.js` (6 giocatori) e `node strumenti/t8z.js` (con la zia). Usano `preferCSSPageSize`, così la piantina esce in orizzontale.
4. Le immagini delle prove si generano da `strumenti/img/pimg.js` (`node -e "…JSON.stringify(require('./pimg.js'))"`). Poi si sostituisce la riga `const PIMG = …;`.
5. Pubblica:
   - **GitHub:** copia `index.html` nel repository, poi commit e push su `main`.
   - **Copia su Claude:** ripubblicala con `publish_files` (slug sopra, `shared_live:"public"`, `artifact_title:"Chi ha ucciso Babbo Natale?"`).
   - **Artefatti della regia:** sono privati; si ripubblicano senza `shared_live`.

## Cose ancora aperte

- **Foto per il trivia (sospese per ora)** («Indovina dove», «Indovina chi» con dettagli ritagliati): Chiara le sta cercando. Ogni foto prende il posto di una domanda, oppure si aggiunge alle altre. Chiara ha deciso di metterle nel link pubblico e di rendere privato il repository dopo la partita. Ricorda che dalla cronologia di git vanno tolte, oppure il repository va reso privato o cancellato.
- **Colori di Snoopy e Nana:** confermati da Chiara (Snoopy bianco con le orecchie scure, Nana marrone).
- **Icone dei personaggi con le foto vere:** è un'idea sospesa. La proposta era di usare le foto solo nei PDF stampati, non online.
- **Dopo la serata:** rendere privato o cancellare il repository.
