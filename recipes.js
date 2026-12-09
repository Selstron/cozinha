// Livro de receitas embutido. Receitas escritas para esta app (sem cópias de livros ou sites).
// Formato: L(nome, categoria, ícone, pessoas, minutos, 'ingrediente|ingrediente', 'passo|passo')
var LIVRO=[];
function L(t,c,e,s,m,i,p){LIVRO.push({id:'b-'+t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-'),title:t,cat:c,emoji:e,servings:s,time:m,ingredients:i.split('|'),steps:p.split('|'),fav:false,builtin:true})}

/* ---------- SOPAS ---------- */
L('Caldo verde','Sopas','🥬',6,40,'4 batatas grandes|1 cebola|2 dentes de alho|250 g de couve galega cortada fina|1 chouriço de carne|1,5 L de água|Azeite e sal q.b.',
'Descasca as batatas, a cebola e o alho e coze-os em 1,5 L de água com sal durante 20 minutos.|Tritura tudo com a varinha mágica até ficar um creme liso.|Junta a couve cortada em juliana e deixa ferver 5 minutos, sem tapar, para ficar verde.|Corta o chouriço em rodelas finas e aquece-as numa frigideira 2 minutos.|Serve com um fio de azeite e rodelas de chouriço por cima.');
L('Sopa de legumes','Sopas','🥣',6,40,'2 batatas|2 cenouras|1 cebola|1 courgete|1 alho francês|1 punhado de espinafres|Azeite e sal q.b.',
'Descasca e corta os legumes em pedaços, exceto os espinafres.|Coloca tudo num tacho com 1,5 L de água e sal.|Deixa cozer durante 25 minutos.|Tritura com a varinha mágica.|Junta os espinafres e deixa ferver 3 minutos. Termina com um fio de azeite.');
L('Sopa de feijão-verde','Sopas','🫛',6,40,'3 batatas|2 cenouras|1 cebola|300 g de feijão-verde|Azeite e sal q.b.',
'Coze as batatas, as cenouras e a cebola em 1,5 L de água com sal durante 20 minutos.|Tritura até ficar um creme.|Corta o feijão-verde em pedacinhos e junta ao creme.|Deixa cozer mais 10 minutos e termina com azeite.');
L('Canja de galinha','Sopas','🍲',6,60,'1/2 galinha ou 2 pernas de frango|1 cebola|1 cenoura|100 g de massa pevide ou arroz|1 raminho de hortelã|Sal q.b.',
'Coze o frango com a cebola, a cenoura e sal em 2 L de água durante 40 minutos.|Retira o frango, desfia a carne e descarta peles e ossos.|Junta a massa ao caldo e deixa cozer 10 minutos.|Volta a juntar o frango desfiado e serve com folhas de hortelã.');
L('Creme de abóbora','Sopas','🎃',6,35,'800 g de abóbora|2 cenouras|1 cebola|1 batata-doce pequena|1 pitada de gengibre (opcional)|Azeite e sal q.b.',
'Descasca e corta tudo em pedaços.|Coze em 1,2 L de água com sal durante 20 minutos.|Tritura com o gengibre até ficar aveludado.|Serve com um fio de azeite e sementes, se tiveres.');
L('Sopa de grão com espinafres','Sopas','🥣',6,35,'1 frasco de grão cozido (400 g)|2 batatas|1 cebola|2 dentes de alho|1 cenoura|150 g de espinafres|Azeite e sal q.b.',
'Coze as batatas, a cebola, o alho, a cenoura e metade do grão em 1,5 L de água durante 20 minutos.|Tritura tudo.|Junta o resto do grão e os espinafres e deixa ferver 5 minutos.|Tempera com sal e azeite.');
L('Sopa de peixe','Sopas','🐟',6,50,'500 g de peixe variado (pescada, cação)|1 cebola|2 tomates|2 dentes de alho|1 pimento|100 g de massa cotovelinhos|1 ramo de coentros|Azeite e sal q.b.',
'Coze o peixe em 1,5 L de água com sal durante 10 minutos. Retira e guarda o caldo.|Num tacho, refoga a cebola, o alho, o tomate e o pimento em azeite durante 10 minutos.|Junta o caldo, deixa ferver e tritura.|Junta a massa e deixa cozer 10 minutos.|Volta a juntar o peixe em lascas, sem espinhas, e os coentros picados.');
L('Gaspacho','Sopas','🍅',4,15,'6 tomates maduros|1 pepino|1 pimento vermelho|1 dente de alho|1 fatia de pão duro|3 colheres de sopa de azeite|1 colher de sopa de vinagre|Sal e orégãos q.b.',
'Corta os legumes em pedaços e demolha o pão em água.|Tritura tudo com o azeite, o vinagre, sal e 250 ml de água fria.|Prova e acerta os temperos.|Leva ao frigorífico pelo menos 60 minutos e serve bem frio.');
L('Sopa de cenoura e laranja','Sopas','🥕',4,30,'6 cenouras|1 cebola|1 batata|Sumo de 1 laranja|Azeite e sal q.b.',
'Coze as cenouras, a cebola e a batata em 1 L de água com sal durante 20 minutos.|Tritura com o sumo de laranja.|Acerta o sal e termina com azeite.');

/* ---------- CARNE ---------- */
L('Arroz de pato','Carne','🦆',4,90,'1 pato (ou 4 pernas)|1 chouriço de carne|1 cebola|2 dentes de alho|400 g de arroz agulha|1 folha de louro|Sal e pimenta q.b.',
'Coze o pato em água com a cebola, o louro, sal e pimenta durante 60 minutos.|Retira o pato, desfia a carne e guarda o caldo.|Num tacho, aloura o alho e junta o arroz. Rega com o dobro do caldo e deixa cozer 10 minutos.|Numa travessa de forno, faz camadas de arroz e pato desfiado. Cobre com rodelas de chouriço.|Leva ao forno a 200 ºC durante 20 minutos, até ficar tostado.');
L('Bifanas','Carne','🥪',4,30,'8 bifanas de porco finas|4 dentes de alho|1 folha de louro|200 ml de vinho branco|1 colher de chá de massa de pimentão|4 papo-secos|Banha ou azeite, sal q.b.',
'Tempera as bifanas com alho esmagado, louro, vinho, massa de pimentão e sal. Deixa 15 minutos.|Aquece a gordura numa frigideira e frita as bifanas 2 minutos de cada lado.|Junta a marinada e deixa reduzir 5 minutos.|Serve dentro do pão com um pouco de molho.');
L('Carne de porco à alentejana','Carne','🐖',4,70,'800 g de lombo de porco aos cubos|500 g de amêijoas|1 kg de batatas|4 dentes de alho|250 ml de vinho branco|1 colher de sopa de massa de pimentão|Coentros, louro, azeite e sal q.b.',
'Tempera a carne com alho, vinho, massa de pimentão e louro e deixa marinar pelo menos 30 minutos.|Põe as amêijoas em água com sal para largarem a areia.|Frita as batatas aos cubos e reserva.|Aloura a carne num tacho com azeite durante 10 minutos, juntando depois a marinada.|Junta as amêijoas, tapa e deixa 5 minutos até abrirem.|Mistura as batatas e os coentros picados e serve logo.');
L('Bitoque','Carne','🍳',2,25,'2 bifes de vaca|2 ovos|2 dentes de alho|1 folha de louro|50 ml de vinho branco|Batata frita e arroz para acompanhar|Azeite, manteiga e sal q.b.',
'Tempera os bifes com sal e alho esmagado.|Frita-os em azeite e manteiga bem quente, 2 minutos de cada lado.|Retira os bifes, junta o vinho e o louro à frigideira e deixa reduzir 2 minutos.|Estrela os ovos.|Serve o bife com o molho, o ovo por cima, batata frita e arroz.');
L('Frango assado no forno','Carne','🍗',4,70,'1 frango inteiro ou em pedaços|1 kg de batatas pequenas|1 limão|4 dentes de alho|1 colher de sopa de colorau|Piri-piri (opcional)|Azeite, sal, louro q.b.',
'Pré-aquece o forno a 200 ºC.|Tempera o frango com alho, colorau, sumo de limão, sal, azeite e piri-piri.|Coloca numa travessa com as batatas à volta e o louro.|Leva ao forno 60 minutos, regando com o molho a meio.');
L('Frango de caril','Carne','🍛',4,40,'600 g de peito de frango aos cubos|1 cebola|2 dentes de alho|1 colher de sopa de caril em pó|200 ml de leite de coco|1 maçã|Azeite e sal q.b.',
'Refoga a cebola e o alho picados em azeite durante 5 minutos.|Junta o caril e mexe 1 minuto.|Acrescenta o frango e aloura 5 minutos.|Junta a maçã ralada e o leite de coco e deixa cozinhar 15 minutos em lume brando.|Serve com arroz branco.');
L('Rojões à minhota','Carne','🥩',4,60,'1 kg de carne de porco (entremeada e lombo) aos cubos|4 dentes de alho|300 ml de vinho branco|1 colher de sopa de cominhos|1 colher de sopa de banha|Louro, sal q.b.',
'Tempera a carne com alho, vinho, cominhos, louro e sal. Deixa marinar 60 minutos ou de um dia para o outro.|Aloura a carne na banha em lume forte durante 15 minutos.|Junta a marinada e deixa cozinhar em lume brando 20 minutos, até o molho reduzir.|Serve com batatas cozidas ou fritas.');
L('Bolonhesa','Carne','🍝',4,45,'500 g de carne picada|1 cebola|2 dentes de alho|1 cenoura|1 lata de tomate pelado|1 colher de sopa de concentrado de tomate|400 g de esparguete|Azeite, sal, orégãos q.b.',
'Refoga a cebola, o alho e a cenoura picados em azeite durante 5 minutos.|Junta a carne e deixa alourar 10 minutos, desfazendo-a.|Acrescenta o tomate, o concentrado e os orégãos e deixa apurar 20 minutos.|Coze o esparguete em água com sal segundo a embalagem, cerca de 10 minutos.|Serve a massa com o molho por cima.');
L('Empadão de carne','Carne','🥧',6,60,'500 g de carne picada|1 cebola|2 dentes de alho|1 kg de batatas|200 ml de leite|1 noz de manteiga|1 ovo|Azeite, sal, noz-moscada q.b.',
'Coze as batatas em água com sal durante 20 minutos e faz puré com o leite, a manteiga e a noz-moscada.|Refoga a cebola e o alho, junta a carne e cozinha 15 minutos.|Numa travessa, põe metade do puré, a carne por cima e cobre com o resto do puré.|Pincela com o ovo batido e leva ao forno a 200 ºC durante 20 minutos.');
L('Almôndegas com molho de tomate','Carne','🧆',4,40,'500 g de carne picada|1 ovo|2 colheres de sopa de pão ralado|1 dente de alho|Salsa picada|1 lata de tomate pelado|1 cebola|Azeite e sal q.b.',
'Mistura a carne com o ovo, o pão ralado, o alho, a salsa e sal. Faz bolinhas.|Aloura as almôndegas numa frigideira com azeite durante 8 minutos.|Noutro tacho, refoga a cebola e junta o tomate. Deixa ferver 10 minutos.|Junta as almôndegas ao molho e cozinha mais 10 minutos.');
L('Febras grelhadas com arroz de feijão','Carne','🥩',4,40,'8 febras de porco|2 dentes de alho|Sumo de 1 limão|1 cebola|300 g de arroz|1 lata de feijão encarnado|Azeite, sal, louro q.b.',
'Tempera as febras com alho, limão e sal.|Refoga a cebola em azeite, junta o arroz e 600 ml de água com sal.|Deixa cozer 12 minutos e junta o feijão escorrido nos últimos 3 minutos.|Grelha as febras numa frigideira bem quente, 3 minutos de cada lado.');
L('Hambúrgueres caseiros','Carne','🍔',4,25,'500 g de carne picada de vaca|1 cebola|4 pães de hambúrguer|4 fatias de queijo|Alface e tomate|Sal e pimenta q.b.',
'Tempera a carne com sal e pimenta e faz 4 discos.|Grelha numa frigideira quente 4 minutos de cada lado.|Põe o queijo por cima no último minuto.|Monta no pão com alface, tomate e cebola às rodelas.');
L('Carne estufada com ervilhas','Carne','🍲',4,90,'800 g de carne de vaca para estufar|1 cebola|2 dentes de alho|2 tomates|200 ml de vinho tinto|300 g de ervilhas|3 cenouras|Azeite, louro, sal q.b.',
'Refoga a cebola, o alho e o tomate em azeite durante 10 minutos.|Junta a carne e aloura de todos os lados.|Rega com o vinho, junta o louro e água até quase cobrir. Tapa e deixa estufar 60 minutos.|Junta as cenouras às rodelas e as ervilhas e cozinha mais 15 minutos.');
L('Cozido simples','Carne','🍖',6,120,'500 g de carne de vaca|1 orelha ou entremeada de porco|1 chouriço e 1 farinheira|1 frango pequeno|1 couve lombarda|4 cenouras|6 batatas|1 nabo|Sal q.b.',
'Coze as carnes em água com sal: a vaca e o porco durante 60 minutos.|Junta o frango e os enchidos e coze mais 30 minutos.|Retira as carnes e coze no mesmo caldo os legumes durante 20 minutos.|Corta as carnes e serve com os legumes e um pouco de caldo.');

/* ---------- PEIXE ---------- */
L('Bacalhau à Brás','Peixe','🐟',4,35,'400 g de bacalhau demolhado|500 g de batata palha|2 cebolas|3 dentes de alho|6 ovos|Azeitonas pretas|Salsa, azeite, pimenta q.b.',
'Coze o bacalhau 5 minutos, limpa e desfia em lascas finas.|Aloura as cebolas às tiras finas e o alho em azeite durante 10 minutos.|Junta o bacalhau e deixa 3 minutos.|Junta a batata palha e, em lume brando, os ovos batidos. Mexe só até ficarem cremosos.|Serve com salsa picada e azeitonas.');
L('Bacalhau com natas','Peixe','🥘',6,70,'500 g de bacalhau demolhado|1 kg de batatas|2 cebolas|2 dentes de alho|400 ml de natas|Molho bechamel (500 ml)|Queijo ralado|Azeite, sal, noz-moscada q.b.',
'Coze o bacalhau 5 minutos e desfia.|Corta as batatas em cubos pequenos e frita-as ou assa-as.|Aloura as cebolas e o alho em azeite, junta o bacalhau e deixa 5 minutos.|Mistura o bacalhau, as batatas, as natas e o bechamel.|Coloca numa travessa, polvilha com queijo e leva ao forno a 200 ºC durante 25 minutos.');
L('Bacalhau à Gomes de Sá','Peixe','🐟',4,60,'500 g de bacalhau demolhado|800 g de batatas|2 cebolas|2 dentes de alho|3 ovos cozidos|Azeitonas pretas|Salsa, azeite q.b.',
'Coze o bacalhau 5 minutos e desfaz em lascas.|Coze as batatas com casca 20 minutos, descasca e corta às rodelas.|Aloura as cebolas às rodelas e o alho em bastante azeite.|Numa travessa, junta batatas, bacalhau e cebolada. Leva ao forno a 200 ºC durante 15 minutos.|Decora com ovo cozido, azeitonas e salsa.');
L('Pataniscas de bacalhau','Peixe','🐟',4,30,'250 g de bacalhau demolhado e desfiado|200 g de farinha|2 ovos|250 ml de leite|1 cebola pequena|Salsa picada|Óleo para fritar, sal e pimenta q.b.',
'Faz uma massa com a farinha, os ovos e o leite, sem grumos.|Junta o bacalhau, a cebola e a salsa picadas. Tempera.|Frita colheradas da massa em óleo quente, 2 minutos de cada lado.|Escorre em papel absorvente. Ficam bem com arroz de feijão.');
L('Salmão no forno com legumes','Peixe','🍣',4,35,'4 postas de salmão|2 courgetes|1 pimento|1 cebola roxa|Sumo de 1 limão|Azeite, sal, endro q.b.',
'Pré-aquece o forno a 200 ºC.|Corta os legumes e espalha-os num tabuleiro com azeite e sal. Assa 10 minutos.|Coloca o salmão por cima, tempera com limão, sal e endro.|Leva ao forno mais 15 minutos.');
L('Douradas grelhadas','Peixe','🐠',2,30,'2 douradas limpas|1 limão|2 dentes de alho|Batatas cozidas e salada|Azeite, sal grosso, salsa q.b.',
'Tempera as douradas com sal grosso 15 minutos antes.|Grelha-as na grelha ou no forno a 220 ºC durante 20 minutos, virando a meio.|Faz um molho com azeite, alho e salsa picados.|Serve com batatas cozidas, salada e o molho por cima.');
L('Arroz de marisco','Peixe','🦐',4,45,'300 g de arroz carolino|300 g de camarão|500 g de amêijoas|300 g de mexilhão|1 cebola|2 dentes de alho|1 pimento|2 tomates|Coentros, azeite, sal, piri-piri q.b.',
'Coze o camarão 2 minutos em 1,2 L de água com sal. Descasca e guarda a água.|Abre as amêijoas e o mexilhão em tacho tapado durante 5 minutos.|Refoga a cebola, o alho, o pimento e o tomate em azeite 10 minutos.|Junta o arroz, a água do camarão e o piri-piri e deixa cozer 15 minutos. Deve ficar malandrinho.|Junta o marisco e os coentros, deixa 2 minutos e serve logo.');
L('Amêijoas à Bulhão Pato','Peixe','🐚',4,20,'1 kg de amêijoas|4 dentes de alho|1 ramo de coentros|1 limão|Azeite e sal q.b.',
'Deixa as amêijoas em água com sal 60 minutos para largarem a areia.|Aloura o alho laminado em bastante azeite.|Junta as amêijoas, tapa e deixa 5 minutos até abrirem.|Junta os coentros e o sumo de limão e serve com pão.');
L('Caldeirada de peixe','Peixe','🍲',6,60,'1,5 kg de peixe variado (raia, safio, tamboril)|1 kg de batatas|2 cebolas|3 tomates|1 pimento|3 dentes de alho|200 ml de vinho branco|Salsa, louro, azeite, sal q.b.',
'Num tacho largo faz camadas: cebola, tomate, pimento, batatas às rodelas e peixe.|Repete as camadas, tempera com sal, alho, louro e salsa.|Rega com o vinho e bastante azeite.|Tapa e coze em lume brando 40 minutos, sem mexer, só abanando o tacho.');
L('Polvo à lagareiro','Peixe','🐙',4,80,'1,5 kg de polvo|1 kg de batatas pequenas|1 cebola|6 dentes de alho|200 ml de azeite|Sal grosso q.b.',
'Coze o polvo com a cebola, sem sal, durante 45 minutos.|Coze as batatas com casca 15 minutos e dá-lhes um murro.|Coloca o polvo e as batatas num tabuleiro com sal grosso.|Aquece o azeite com o alho laminado e rega tudo.|Leva ao forno a 220 ºC durante 15 minutos.');
L('Atum à portuguesa','Peixe','🐟',4,30,'4 postas de atum fresco|2 cebolas|2 tomates|2 dentes de alho|100 ml de vinho branco|Louro, azeite, sal q.b.',
'Tempera o atum com sal e alho.|Aloura as cebolas às rodelas em azeite durante 10 minutos.|Junta o tomate, o louro e o vinho e deixa 5 minutos.|Coloca o atum por cima, tapa e cozinha 8 minutos.');
L('Camarão ao alho','Peixe','🦐',4,15,'500 g de camarão|6 dentes de alho|1 malagueta|50 g de manteiga|50 ml de vinho branco|Coentros, sal q.b.',
'Derrete a manteiga com azeite e aloura o alho e a malagueta.|Junta o camarão e salteia 3 minutos.|Rega com o vinho e deixa 2 minutos.|Polvilha com coentros e serve com pão.');
L('Filetes de pescada com arroz de tomate','Peixe','🐟',4,40,'8 filetes de pescada|2 ovos|Farinha e pão ralado|1 cebola|3 tomates maduros|300 g de arroz|Óleo, azeite, sal, limão q.b.',
'Tempera os filetes com sal e limão.|Refoga a cebola e o tomate em azeite 10 minutos, junta o arroz e 700 ml de água com sal.|Deixa cozer 15 minutos.|Passa os filetes por farinha, ovo e pão ralado e frita 3 minutos de cada lado.');

/* ---------- ARROZ E MASSA ---------- */
L('Arroz branco solto','Arroz e massa','🍚',4,20,'300 g de arroz agulha|1 dente de alho|600 ml de água|Azeite e sal q.b.',
'Aloura o alho em azeite durante 1 minuto.|Junta o arroz e mexe 1 minuto.|Junta a água a ferver com sal.|Tapa e deixa cozer em lume brando 12 minutos. Deixa repousar 5 minutos antes de servir.');
L('Massa à carbonara','Arroz e massa','🍝',4,20,'400 g de esparguete|150 g de bacon ou pancetta|3 gemas e 1 ovo|60 g de queijo parmesão ralado|Pimenta preta q.b.',
'Coze a massa em água com sal cerca de 10 minutos.|Aloura o bacon numa frigideira sem gordura 5 minutos.|Bate as gemas, o ovo e o queijo com bastante pimenta.|Escorre a massa (guarda um pouco de água) e junta-a ao bacon, fora do lume.|Junta os ovos e mexe rápido, com um pouco de água da cozedura, até ficar cremoso.');
L('Massa com atum','Arroz e massa','🍝',4,20,'400 g de massa curta|2 latas de atum|1 cebola|1 lata de tomate pelado|Azeitonas|Azeite, orégãos, sal q.b.',
'Coze a massa em água com sal 10 minutos.|Refoga a cebola em azeite, junta o tomate e deixa 8 minutos.|Junta o atum escorrido, as azeitonas e os orégãos.|Mistura com a massa escorrida.');
L('Risotto de cogumelos','Arroz e massa','🍄',4,35,'300 g de arroz arbóreo|250 g de cogumelos|1 cebola|100 ml de vinho branco|1 L de caldo de legumes quente|50 g de parmesão|1 noz de manteiga|Azeite e sal q.b.',
'Salteia os cogumelos em azeite 5 minutos e reserva.|Refoga a cebola picada, junta o arroz e mexe 2 minutos.|Rega com o vinho e deixa evaporar.|Junta o caldo uma concha de cada vez, mexendo, durante 18 minutos.|Junta os cogumelos, a manteiga e o queijo, mexe e serve.');
L('Arroz de frango','Arroz e massa','🍗',4,45,'4 pernas de frango|1 chouriço|1 cebola|2 dentes de alho|2 tomates|300 g de arroz|Louro, azeite, sal q.b.',
'Corta o frango em pedaços e tempera com sal e alho.|Aloura o frango e o chouriço às rodelas em azeite 10 minutos.|Junta a cebola, o tomate e o louro e refoga 5 minutos.|Junta 800 ml de água e deixa ferver 10 minutos.|Junta o arroz e coze 15 minutos.');
L('Massa à lavrador com legumes','Arroz e massa','🥦',4,25,'400 g de massa|1 brócolo|1 courgete|1 pimento|2 dentes de alho|Queijo ralado|Azeite e sal q.b.',
'Coze a massa 10 minutos, juntando os brócolos aos raminhos nos últimos 3 minutos.|Salteia o alho, a courgete e o pimento em azeite 6 minutos.|Junta a massa e os brócolos escorridos e envolve.|Serve com queijo ralado.');
L('Lasanha de carne','Arroz e massa','🧀',6,75,'12 folhas de lasanha|1 receita de bolonhesa|500 ml de molho bechamel|150 g de queijo mozzarella ralado',
'Pré-aquece o forno a 190 ºC.|Numa travessa, alterna camadas de molho de carne, folhas de lasanha e bechamel.|Termina com bechamel e queijo.|Leva ao forno 40 minutos. Deixa repousar 10 minutos antes de cortar.');
L('Arroz de tomate','Arroz e massa','🍅',4,30,'300 g de arroz carolino|4 tomates maduros|1 cebola|2 dentes de alho|Louro, azeite, sal q.b.',
'Refoga a cebola e o alho em azeite 5 minutos.|Junta o tomate picado e o louro e deixa 10 minutos.|Junta 800 ml de água e o arroz e coze 15 minutos. Deve ficar malandrinho.');

/* ---------- VEGETARIANO ---------- */
L('Omelete de legumes','Vegetariano','🍳',2,15,'4 ovos|1/2 pimento|1/2 cebola|1 punhado de espinafres|Queijo ralado (opcional)|Azeite e sal q.b.',
'Salteia a cebola e o pimento em azeite 4 minutos e junta os espinafres.|Bate os ovos com sal e deita-os por cima.|Cozinha em lume médio 3 minutos, polvilha queijo e dobra ao meio.');
L('Grão com espinafres','Vegetariano','🥬',4,20,'2 frascos de grão cozido|300 g de espinafres|1 cebola|3 dentes de alho|1 colher de chá de cominhos|1 colher de chá de colorau|Azeite e sal q.b.',
'Refoga a cebola e o alho em azeite 5 minutos.|Junta os cominhos e o colorau e mexe 1 minuto.|Junta o grão escorrido e um pouco de água, deixa 5 minutos.|Junta os espinafres até murcharem e tempera com sal.');
L('Caril de legumes e grão','Vegetariano','🍛',4,35,'1 frasco de grão|1 batata-doce|1 cebola|2 dentes de alho|1 colher de sopa de caril|400 ml de leite de coco|200 g de espinafres|Azeite e sal q.b.',
'Refoga a cebola e o alho em azeite 5 minutos e junta o caril.|Junta a batata-doce aos cubos e o leite de coco. Deixa cozinhar 15 minutos.|Junta o grão e os espinafres e cozinha mais 5 minutos.|Serve com arroz.');
L('Tortilha de batata','Vegetariano','🥔',4,40,'5 batatas|1 cebola|6 ovos|Azeite e sal q.b.',
'Corta as batatas e a cebola em fatias finas e coze-as em bastante azeite, em lume brando, 20 minutos.|Escorre e mistura com os ovos batidos e sal.|Deita numa frigideira com um pouco de azeite e cozinha 5 minutos.|Vira com a ajuda de um prato e cozinha mais 3 minutos.');
L('Legumes assados no forno','Vegetariano','🥕',4,45,'2 batatas-doces|2 cenouras|1 courgete|1 pimento|1 cebola roxa|Alecrim, azeite, sal q.b.',
'Pré-aquece o forno a 210 ºC.|Corta os legumes em pedaços parecidos.|Tempera com azeite, sal e alecrim num tabuleiro.|Assa 35 minutos, mexendo a meio.');
L('Feijoada vegetariana','Vegetariano','🫘',4,40,'2 latas de feijão encarnado|1 cebola|2 dentes de alho|2 cenouras|1 couve lombarda pequena|1 lata de tomate pelado|1 colher de chá de colorau|Azeite, louro, sal q.b.',
'Refoga a cebola e o alho em azeite 5 minutos.|Junta o tomate, o colorau, o louro e as cenouras às rodelas. Deixa 10 minutos.|Junta o feijão com um pouco do líquido e a couve aos pedaços.|Deixa cozinhar 15 minutos e serve com arroz.');
L('Hambúrgueres de grão','Vegetariano','🧆',4,30,'1 frasco de grão escorrido|1 cebola pequena|1 dente de alho|3 colheres de sopa de pão ralado|1 ovo|Cominhos, salsa, sal q.b.',
'Esmaga o grão com um garfo.|Junta a cebola e o alho picados, o ovo, o pão ralado e os temperos.|Faz 4 hambúrgueres.|Frita em pouco azeite 4 minutos de cada lado.');

/* ---------- PETISCOS ---------- */
L('Pica-pau','Petiscos','🍢',4,30,'600 g de lombo de vaca ou porco aos cubos|4 dentes de alho|100 ml de cerveja ou vinho branco|1 colher de sopa de mostarda|Pickles e azeitonas|Azeite, louro, piri-piri, sal q.b.',
'Tempera a carne com alho, sal e piri-piri.|Aloura em azeite bem quente durante 6 minutos.|Junta a cerveja, a mostarda e o louro e deixa reduzir 5 minutos.|Junta os pickles e azeitonas e serve com pão.');
L('Pastéis de bacalhau','Petiscos','🐟',6,60,'400 g de bacalhau demolhado|400 g de batatas|1 cebola pequena|3 ovos|Salsa picada|Óleo para fritar, pimenta, noz-moscada q.b.',
'Coze as batatas com casca 20 minutos, descasca e passa em puré.|Coze o bacalhau 5 minutos e desfia muito fino.|Mistura o puré, o bacalhau, a cebola e a salsa picadas e os ovos. Tempera.|Molda com duas colheres e frita em óleo quente até dourarem, cerca de 3 minutos.');
L('Ovos mexidos com farinheira','Petiscos','🍳',4,15,'1 farinheira|6 ovos|1 dente de alho|Salsa e sal q.b.',
'Retira a pele da farinheira e desfaz numa frigideira em lume brando 4 minutos.|Junta os ovos batidos e mexe até ficarem cremosos.|Polvilha com salsa e serve com pão.');
L('Cogumelos salteados','Petiscos','🍄',4,15,'500 g de cogumelos|3 dentes de alho|1 noz de manteiga|Salsa, sal, pimenta q.b.',
'Corta os cogumelos em quartos.|Salteia em manteiga e azeite bem quentes 6 minutos, sem mexer muito.|Junta o alho e a salsa picados e deixa mais 1 minuto. Tempera.');
L('Moelas estufadas','Petiscos','🍲',4,60,'800 g de moelas de frango|1 cebola|3 dentes de alho|2 tomates|200 ml de vinho branco|1 colher de chá de colorau|Louro, piri-piri, azeite, sal q.b.',
'Limpa as moelas e corta-as em pedaços.|Refoga a cebola, o alho e o tomate em azeite 8 minutos.|Junta as moelas, o colorau, o vinho, o louro e o piri-piri.|Tapa e deixa estufar 45 minutos em lume brando, juntando água se precisar.');
L('Salada de polvo','Petiscos','🐙',4,20,'500 g de polvo cozido|1 cebola roxa|1 pimento verde e 1 vermelho|Coentros|Azeite, vinagre, sal q.b.',
'Corta o polvo em pedacinhos.|Pica a cebola, os pimentos e os coentros.|Mistura tudo e tempera com azeite, vinagre e sal.|Deixa no frigorífico 30 minutos antes de servir.');
L('Guacamole com tortilhas','Petiscos','🥑',4,10,'2 abacates maduros|1 tomate|1/2 cebola roxa|Sumo de 1 lima|Coentros, sal, malagueta q.b.',
'Esmaga os abacates com um garfo.|Junta o tomate, a cebola e os coentros bem picados.|Tempera com lima, sal e malagueta.|Serve logo com tortilhas ou palitos de legumes.');

/* ---------- SALADAS ---------- */
L('Salada de grão com atum','Saladas','🥗',4,10,'1 frasco de grão|2 latas de atum|1 cebola roxa|2 ovos cozidos|Salsa|Azeite, vinagre, sal q.b.',
'Escorre o grão e o atum.|Pica a cebola e a salsa e corta os ovos.|Mistura tudo e tempera com azeite, vinagre e sal.');
L('Salada de massa','Saladas','🥗',4,20,'300 g de massa fusilli|1 lata de milho|1 pimento|Tomate cherry|Queijo fresco aos cubos|Azeite, orégãos, sal q.b.',
'Coze a massa 10 minutos e passa por água fria.|Corta os legumes e o queijo.|Mistura tudo e tempera com azeite, orégãos e sal.');
L('Salada de frango','Saladas','🥗',2,20,'2 peitos de frango|Alface variada|Tomate cherry|1 maçã|Nozes|Iogurte natural, mostarda, mel, sal q.b.',
'Grelha os peitos de frango temperados com sal, 6 minutos de cada lado. Corta às tiras.|Faz um molho com iogurte, mostarda e um fio de mel.|Junta a alface, o tomate, a maçã às fatias e as nozes.|Põe o frango por cima e rega com o molho.');

/* ---------- SOBREMESAS ---------- */
L('Arroz doce','Sobremesas','🍚',6,60,'200 g de arroz carolino|1 L de leite|200 g de açúcar|4 gemas|Casca de 1 limão|1 pau de canela|Canela em pó q.b.',
'Coze o arroz em 400 ml de água com a casca de limão e uma pitada de sal durante 10 minutos.|Junta o leite quente aos poucos e o pau de canela, mexendo, durante 30 minutos.|Junta o açúcar e deixa 5 minutos.|Fora do lume, junta as gemas desfeitas num pouco de leite e mexe bem. Leva ao lume 1 minuto sem ferver.|Deita em travessas e decora com canela.');
L('Mousse de chocolate','Sobremesas','🍫',6,20,'200 g de chocolate negro|4 ovos|50 g de açúcar|40 g de manteiga',
'Derrete o chocolate com a manteiga em banho-maria.|Separa as claras das gemas. Bate as gemas com o açúcar e junta o chocolate.|Bate as claras em castelo firme.|Envolve as claras no chocolate com cuidado.|Leva ao frigorífico pelo menos 3 horas.');
L('Leite-creme','Sobremesas','🍮',6,30,'1 L de leite|6 gemas|200 g de açúcar|3 colheres de sopa de amido de milho|Casca de 1 limão|1 pau de canela|Açúcar para queimar',
'Aquece 800 ml de leite com a casca de limão e a canela.|Mistura as gemas, o açúcar, o amido e o resto do leite frio.|Junta ao leite quente e mexe sem parar em lume brando até engrossar, cerca de 8 minutos.|Deita em taças e deixa arrefecer.|Polvilha com açúcar e queima com um ferro quente antes de servir.');
L('Bolo de iogurte','Sobremesas','🍰',8,50,'1 iogurte natural|3 ovos|2 copos (do iogurte) de açúcar|3 copos de farinha|1 copo de óleo|1 colher de chá de fermento|Raspa de 1 limão',
'Pré-aquece o forno a 180 ºC e unta uma forma.|Bate os ovos com o açúcar até ficar esbranquiçado.|Junta o iogurte, o óleo e a raspa de limão.|Envolve a farinha com o fermento, sem bater demasiado.|Leva ao forno 40 minutos. Faz o teste do palito.');
L('Bolo de chocolate fácil','Sobremesas','🎂',10,55,'4 ovos|200 g de açúcar|150 g de manteiga derretida|150 g de farinha|80 g de cacau em pó|1 colher de chá de fermento|100 ml de leite',
'Pré-aquece o forno a 180 ºC.|Bate os ovos com o açúcar 5 minutos.|Junta a manteiga e o leite.|Envolve a farinha, o cacau e o fermento peneirados.|Leva ao forno numa forma untada 40 minutos.');
L('Bolo de laranja','Sobremesas','🍊',8,50,'3 ovos|250 g de açúcar|Raspa e sumo de 2 laranjas|100 ml de óleo|250 g de farinha|1 colher de chá de fermento',
'Pré-aquece o forno a 180 ºC.|Bate os ovos com o açúcar até ficar fofo.|Junta a raspa, o sumo e o óleo.|Envolve a farinha com o fermento.|Leva ao forno 40 minutos.');
L('Baba de camelo','Sobremesas','🍮',6,15,'1 lata de leite condensado cozido (doce de leite)|6 ovos|Amêndoa laminada torrada',
'Separa as claras das gemas.|Mistura as gemas com o doce de leite.|Bate as claras em castelo firme e envolve-as.|Leva ao frigorífico 2 horas e decora com amêndoa.');
L('Salame de chocolate','Sobremesas','🍫',10,20,'200 g de bolacha Maria|200 g de chocolate em pó|125 g de manteiga|100 g de açúcar|2 ovos',
'Parte as bolachas em pedaços pequenos.|Bate a manteiga com o açúcar e junta os ovos e o chocolate.|Mistura as bolachas.|Enrola em película aderente em forma de salame.|Leva ao congelador 3 horas e corta às rodelas.');
L('Doce da Avó (bolacha)','Sobremesas','🍨',8,20,'1 pacote de bolacha Maria|1 lata de leite condensado|400 ml de natas|Café para molhar',
'Bate as natas bem frias até ficarem firmes.|Envolve o leite condensado.|Numa taça, alterna camadas de bolacha molhada em café e creme.|Termina com bolacha ralada e leva ao frigorífico 4 horas.');
L('Pudim flan','Sobremesas','🍮',8,70,'6 ovos|1 lata de leite condensado|A mesma medida de leite|Açúcar para o caramelo',
'Faz um caramelo com 150 g de açúcar e forra a forma de pudim.|Bate os ovos, o leite condensado e o leite.|Deita na forma e coze em banho-maria no forno a 180 ºC durante 50 minutos.|Deixa arrefecer e desenforma.');
L('Panquecas','Pequeno-almoço','🥞',4,25,'200 g de farinha|2 ovos|300 ml de leite|1 colher de sopa de açúcar|1 colher de chá de fermento|1 pitada de sal|Manteiga para a frigideira',
'Mistura todos os ingredientes até ter uma massa lisa.|Deixa repousar 10 minutos.|Numa frigideira untada, deita uma concha de massa.|Vira quando aparecerem bolhas, cerca de 2 minutos, e coze mais 1 minuto.');
L('Papas de aveia','Pequeno-almoço','🥣',2,10,'80 g de flocos de aveia|400 ml de leite ou bebida vegetal|1 banana|Canela e mel q.b.',
'Aquece o leite com a aveia em lume médio.|Mexe durante 5 minutos até engrossar.|Junta a banana às rodelas, a canela e o mel.');
L('Crepes','Pequeno-almoço','🥞',4,30,'125 g de farinha|2 ovos|250 ml de leite|1 colher de sopa de manteiga derretida|1 pitada de sal',
'Bate todos os ingredientes até a massa ficar lisa e líquida.|Deixa repousar 15 minutos.|Numa frigideira untada, espalha uma concha fina de massa.|Coze 1 minuto de cada lado e recheia a gosto.');
L('Torradas francesas (rabanadas rápidas)','Pequeno-almoço','🍞',4,20,'8 fatias de pão de forma|2 ovos|200 ml de leite|Açúcar e canela q.b.|Manteiga',
'Bate os ovos com o leite.|Passa as fatias pela mistura.|Frita em manteiga 2 minutos de cada lado.|Passa por açúcar com canela.');
L('Batido de fruta','Pequeno-almoço','🥤',2,5,'1 banana|1 chávena de frutos vermelhos|1 iogurte|200 ml de leite|1 colher de chá de mel',
'Coloca tudo no liquidificador.|Tritura 1 minuto e serve logo.');

/* ---------- PÃO E BÁSICOS ---------- */
L('Pão caseiro simples','Pão e básicos','🍞',8,180,'500 g de farinha T65|10 g de sal|7 g de fermento seco|350 ml de água morna',
'Mistura a farinha, o sal e o fermento. Junta a água e amassa 10 minutos.|Tapa e deixa levedar 60 minutos, até dobrar.|Molda o pão e deixa levedar mais 45 minutos.|Pré-aquece o forno a 230 ºC com um tabuleiro de água por baixo.|Coze 35 minutos e deixa arrefecer numa grelha.');
L('Massa de pizza','Pão e básicos','🍕',4,90,'500 g de farinha|7 g de fermento seco|300 ml de água morna|2 colheres de sopa de azeite|10 g de sal|Molho de tomate, mozzarella e recheio a gosto',
'Mistura a farinha, o sal e o fermento, junta a água e o azeite e amassa 10 minutos.|Deixa levedar 60 minutos.|Divide em 2, estica e coloca o molho e o recheio.|Coze no forno no máximo (250 ºC) durante 10 minutos.');
L('Molho bechamel','Pão e básicos','🥛',6,15,'50 g de manteiga|50 g de farinha|500 ml de leite|Sal, pimenta, noz-moscada q.b.',
'Derrete a manteiga e junta a farinha, mexendo 1 minuto.|Junta o leite aos poucos, mexendo sempre com uma vara.|Deixa engrossar 5 minutos em lume brando.|Tempera com sal, pimenta e noz-moscada.');
L('Molho de tomate caseiro','Pão e básicos','🍅',4,30,'1 kg de tomate maduro ou 2 latas de pelado|1 cebola|3 dentes de alho|1 colher de chá de açúcar|Manjericão ou orégãos, azeite, sal q.b.',
'Refoga a cebola e o alho picados em azeite 5 minutos.|Junta o tomate, o açúcar e as ervas.|Deixa apurar 20 minutos em lume brando.|Tritura se quiseres mais liso. Guarda no frigorífico até 4 dias.');
L('Caldo de legumes caseiro','Pão e básicos','🥕',8,50,'2 cenouras|1 cebola|1 alho francês|2 talos de aipo|Salsa, louro, pimenta em grão|2 L de água',
'Corta os legumes em pedaços grandes.|Coloca tudo em 2 L de água fria e leva a ferver.|Deixa cozer em lume brando 40 minutos.|Coa e guarda no frigorífico ou congela em doses.');
L('Ovos cozidos perfeitos','Pão e básicos','🥚',2,15,'4 ovos|Água|1 pitada de sal',
'Coloca os ovos em água a ferver com cuidado.|Coze 7 minutos para gema cremosa ou 10 minutos para gema dura.|Passa por água fria 2 minutos e descasca.');
L('Puré de batata','Pão e básicos','🥔',4,30,'1 kg de batatas farinhentas|200 ml de leite quente|50 g de manteiga|Sal e noz-moscada q.b.',
'Coze as batatas descascadas em água com sal 20 minutos.|Escorre e esmaga bem.|Junta a manteiga e o leite quente aos poucos, mexendo.|Tempera com sal e noz-moscada.');
L('Vinagrete','Pão e básicos','🫙',4,10,'1 cebola|1 pimento verde|1 tomate|Salsa|4 colheres de sopa de azeite|2 colheres de sopa de vinagre|Sal q.b.',
'Pica tudo muito fino.|Junta o azeite, o vinagre e o sal.|Deixa repousar 15 minutos. Fica ótimo com grelhados.');
