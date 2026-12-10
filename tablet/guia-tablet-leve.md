# Guia: tornar o Lenovo Tab M10 HD (TB-X505F) num tablet de receitas leve

**Para quê:** deixar o tablet (2 GB de RAM, processador Snapdragon 429) a fazer quase só uma coisa: abrir a app de receitas https://selstron.github.io/cozinha/ no Chrome, sem internet, com leitura em voz em português de Portugal.

**Tempo total:** cerca de 1h30. **Precisa de:** o tablet, o cabo USB, o computador Windows e, no início, internet (pode ser o hotspot do telemóvel).

**Resumo da recomendação:** reposição de fábrica + desligar apps com o computador + launcher mínimo (ou fixar o ecrã). **Não recomendo instalar LineageOS** neste modelo (explicação no fim).

---

## Passo 0. Guardar as receitas antes de tudo (5 min)

A reposição apaga tudo, incluindo as receitas guardadas na app.

1. No tablet, abra a app de receitas → **Definições** → **Exportar**.
2. Envie o ficheiro `.json` para si (email, WhatsApp ou Google Drive), ou copie-o para o computador pelo cabo USB.
3. Confirme que o ficheiro chegou antes de continuar.

> As 174 receitas do "livro" vêm com a app e voltam sozinhas. Só precisa de exportar as receitas que vocês próprios criaram, os favoritos e a lista de compras.

## Passo 1. Reposição de fábrica (20 min)

1. **Definições → Sistema → Avançadas → Opções de reposição → Apagar todos os dados (reposição de fábrica)**.
2. Confirme. O tablet reinicia e demora alguns minutos.

**Na configuração inicial:**
- Ligue à rede Wi-Fi (o hotspot do telemóvel serve).
- **Inicie sessão com uma conta Google.** Faz falta para a Play Store e para descarregar a voz portuguesa.
- Quando perguntar por **apps recomendadas / instalar apps adicionais**, desmarque tudo.
- Desligue **cópia de segurança**, **localização**, **enviar dados de utilização e diagnóstico** e qualquer oferta da Lenovo (Lenovo ID, "melhorar a experiência").
- Não configure o Google Assistant.

**Poupar os dados móveis (importante):**
- Em **Definições → Rede e Internet → Wi-Fi**, toque na rede do hotspot → **Avançadas → Utilização de rede / Tráfego limitado → "Tratar como limitada"**. Assim o Android não descarrega atualizações grandes por essa rede.
- Abra a **Play Store** → foto de perfil → **Definições → Preferências de rede → Atualizar apps automaticamente → Não atualizar automaticamente**.

> **Atualização do sistema (opcional):** em **Definições → Sistema → Atualização do sistema**. Pode ter perto de 1 GB. Só vale a pena numa rede Wi-Fi sem limite (casa de amigos, trabalho). Faça-a antes do Passo 3, porque uma atualização pode reativar apps.

## Passo 2. Voz em português offline (10 min)

1. Na Play Store, procure **"Serviços de voz da Google"** (Speech Services by Google) e toque em **Atualizar**, se aparecer.
2. **Definições → Sistema → Idiomas e introdução → Avançadas → Saída de texto para voz**.
3. **Motor preferido:** Serviços de voz da Google.
4. Toque na roda dentada ao lado → **Instalar dados de voz** → **Português (Portugal)** → descarregue a voz (cerca de 40 a 100 MB).
5. Volte atrás → **Idioma** → **Português (Portugal)**. Toque em **Ouvir um exemplo** para confirmar.
6. Para testar offline, ligue o modo de avião e toque outra vez em "Ouvir um exemplo".

> Na app de receitas, em **Definições → Voz**, escolha a voz que diz **pt-PT**. A app já prefere sozinha a voz portuguesa instalada no tablet.

## Passo 3. Instalar a app de receitas (5 min)

1. Abra o **Chrome** e vá a **https://selstron.github.io/cozinha/**.
2. Menu ⋮ → **Instalar app** (ou **Adicionar ao ecrã principal**).
3. Abra a app pelo ícone novo. Ela abre em ecrã inteiro, sem barra do Chrome.
4. Na app, **Definições → Importar** e escolha o ficheiro `.json` do Passo 0.
5. Teste offline: ligue o modo de avião, feche a app e volte a abri-la.

**Ajustes do Chrome para ficar mais leve** (Chrome → ⋮ → Definições):
- **Notificações:** desligar tudo.
- **Privacidade e segurança → Pré-carregar páginas:** Sem pré-carregamento.
- **Sincronização:** desligar.

## Passo 4. Desligar o "lixo" com o computador (20 min)

Este passo desliga apps que vêm de fábrica e gastam memória (YouTube, Netflix, Gmail, Fotos, Google Assistente, etc.). **É reversível:** as apps não são apagadas, apenas desligadas, e há um ficheiro para as voltar a ligar.

### 4.1 Preparar o tablet
1. **Definições → Acerca do tablet** → toque **7 vezes** em **Número da compilação** até aparecer "Agora é programador".
2. **Definições → Sistema → Avançadas → Opções de programador** → ligue **Depuração USB**.

### 4.2 Preparar o computador (Windows)
1. Crie uma pasta no Ambiente de Trabalho, por exemplo **Tablet receitas**.
2. Guarde nela os três ficheiros `.bat` deste projeto. Na conversa com o Claude, abra cada um e use **Transferir**.
3. Não precisa de instalar mais nada. Na primeira vez, os `.bat` descarregam sozinhos o programa `adb` da Google para `C:\platform-tools`. Se isso falhar, descarregue as **SDK Platform-Tools para Windows** em https://developer.android.com/tools/releases/platform-tools e extraia o ZIP para `C:\` (deve ficar `C:\platform-tools\adb.exe`).

Os ficheiros são:
   - `desativar-apps.bat` (desliga as apps)
   - `reativar-apps.bat` (desfaz tudo)
   - `listar-apps.bat` (faz uma lista das apps do tablet)

### 4.3 Ligar e correr
1. Ligue o tablet ao computador pelo cabo USB.
2. Faça duplo clique em **`desativar-apps.bat`**.
3. No tablet aparece **"Permitir depuração USB?"** → marque **Permitir sempre a partir deste computador** → **Permitir**.
4. Se a janela não mostrar o tablet como `device`, feche-a e abra o `.bat` outra vez.
5. Carregue numa tecla para continuar. Mensagens "Unknown package" são normais (essa app não existe no vosso tablet).
6. No fim, reinicie o tablet.

**O que o ficheiro desliga:** YouTube, YouTube Music, Play Filmes, Play Música, Drive, Docs/Folhas/Slides, Fotos, Gmail, Maps, Duo/Meet, Calendário, Notícias, Play Livros, Google One, Bem-estar digital, Google Assistente, app Google (pesquisa e feed), Keep, Lens, Netflix, Office/OneDrive/Outlook, Facebook (e os serviços escondidos), Amazon, Kindle, Booking e Spotify.

> **Atenção à app Google:** depois de a desligar, o ditado por voz no teclado deixa de funcionar. A app de receitas não precisa dela.

**O que NÃO se pode desligar** (o ficheiro não toca nestas):
Chrome, Android System WebView, Serviços de voz da Google, Serviços do Google Play, Play Store, Gboard (teclado), Definições e o gestor de ficheiros.

**Apps da Lenovo:** os nomes mudam de versão para versão, por isso não as pus às cegas no ficheiro. Corra **`listar-apps.bat`** e envie-me os ficheiros `lista-apps-*.txt` que ele cria. Eu digo quais das apps Lenovo é seguro desligar e acrescento-as ao ficheiro.

**Alternativa com janelas e botões:** o programa **Universal Android Debloater Next Generation** (https://github.com/Universal-Debloater-Alliance/universal-android-debloater-next-generation/releases) faz o mesmo com uma lista de apps "Recomendadas". Use só a lista **Recommended** e a opção de desativar.

**Para desfazer:** duplo clique em `reativar-apps.bat` e reinicie o tablet.

## Passo 5. Ecrã principal só com as receitas (10 min)

Escolha **uma** de duas opções.

### Opção A (recomendada): launcher mínimo
1. Na Play Store, instale **Olauncher** (gratuito, sem anúncios e muito leve).
2. Defina-o como ecrã principal: **Definições → Apps → Apps predefinidas → App inicial → Olauncher**.
3. No Olauncher, escolha só 3 ou 4 atalhos: **Receitas**, **Relógio** e **Definições**.
4. Ative o tema escuro se quiserem (gasta menos e cansa menos a vista).

### Opção B: fixar o ecrã na app (quiosque simples)
O tablet fica "preso" na app de receitas até alguém a soltar.
1. **Definições → Segurança → Avançadas → Fixação de ecrã** → Ativar. Desligue **"Pedir PIN antes de soltar"** se não quiserem PIN.
2. Abra a app de receitas.
3. Toque no botão quadrado (apps recentes) → toque no **ícone da app** no topo do cartão → **Fixar**.
4. Para soltar: mantenha premidos **Voltar** e **Vista geral** ao mesmo tempo.

## Passo 6. Ajustes de velocidade (5 min)

Em **Definições → Sistema → Avançadas → Opções de programador**:
- **Escala de animação de janelas:** 0,5x
- **Escala de animação de transições:** 0,5x
- **Escala de duração do animador:** 0,5x
  (Se quiserem ainda mais rápido, escolham "Animação desativada" nas três.)
- **Não mexer** no "Limite de processos em segundo plano": pode cortar a voz e os temporizadores.

Outros ajustes:
- **Definições → Ecrã → Imagem de fundo:** uma cor lisa, não uma imagem animada.
- **Definições → Contas → Google → Sincronização:** desligue tudo menos o necessário.
- **Definições → Apps → Ver todas:** desinstale qualquer jogo ou app de que não precisem.
- **Definições → Ecrã → Tempo limite do ecrã:** 2 a 5 minutos. Durante o modo "cozinhar", a app já mantém o ecrã ligado sozinha.
- Reinicie o tablet de vez em quando (uma vez por semana basta).

## Passo 7. Verificação final (5 min)

Ligue o **modo de avião** e confirme:
- [ ] A app abre a partir do ícone.
- [ ] As receitas e a lista de compras estão lá.
- [ ] O passo a passo lê em voz alta em português de Portugal.
- [ ] Um temporizador toca.
- [ ] O ecrã não se apaga no modo cozinhar.

Por fim, faça um novo **Exportar** das receitas e guarde o ficheiro. É a vossa cópia de segurança.

---

## E o LineageOS (ou outra ROM)? Não recomendo.

O que encontrei:
- **Não existe LineageOS oficial** para o TB-X505F. Só há imagens "genéricas" (GSI) não oficiais, através do projeto Treble.
- A página de compatibilidade desse projeto para este tablet foi editada pela última vez em **2022** e o projeto está **arquivado desde janeiro de 2025**. Regista problemas como o som por Bluetooth a ficar mudo, e nenhuma ROM concreta é dada como estável. [Fonte](https://github.com/phhusson/treble_experimentations/wiki/Lenovo-Tab-M10-HD)
- No fórum XDA, há quem tenha falhado a instalação. Há também um caso de tablet que ficou preso no modo fastboot e teve de ser recuperado com a ferramenta da Lenovo. [Fonte](https://forum.xda-developers.com/t/recovery-tb-x505f-unofficial-twrp-3-5-x-for-lenovo-tab-m10-hd.4211221/post-85520005)
- O processo obriga a desbloquear o bootloader e usar comandos de fastboot, TWRP e imagens de sistema. Se algo correr mal, o tablet pode deixar de arrancar.
- Sem os serviços Google, é preciso instalar à parte o Chrome e a voz portuguesa offline. Com os serviços Google, o ganho de leveza fica pequeno.

**Conclusão:** o risco e o trabalho são grandes e o ganho é incerto. A reposição com apps desligadas e um launcher mínimo dá a maior parte da melhoria sem risco. Se mesmo assim o tablet continuar lento, a melhor alternativa é um tablet novo de gama baixa com 4 GB de RAM, e não uma ROM.

---

## Problemas comuns

| Problema | Solução |
|---|---|
| O computador não vê o tablet | Troque de cabo/porta USB. Na notificação USB do tablet escolha "Transferência de ficheiros". Instale o controlador USB da Lenovo ou o "Google USB Driver". |
| A voz não lê ou lê com sotaque do Brasil | Repita o Passo 2 e, na app, escolha a voz **pt-PT** nas Definições. |
| Algo deixou de funcionar após o Passo 4 | Corra `reativar-apps.bat` e reinicie. Depois diga-me qual app fazia falta. |
| A app não abre offline | Abra-a uma vez com internet e espere 10 segundos, para ela se guardar no tablet. |
