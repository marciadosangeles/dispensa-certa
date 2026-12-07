# Dispensa Certa

Curso rápido e prático sobre o **Sistema Nacional de Controle de Receituários (SNCR)** e a **RDC nº 1.000/2025** na farmácia, para farmacêuticos e estudantes de farmácia em estágio.

Site: https://marciadosangeles.github.io/dispensa-certa/

## O que o app oferece

São seis módulos de cerca de 5 minutos. Cada um traz uma explicação curta, uma atividade e uma pergunta de fixação, e termina com uma pausa de 1 minuto para movimento (que pode ser pulada).

| Nº | Módulo | Atividade |
|---|---|---|
| 1 | O que mudou | Linha do tempo, classificar frases em SNCR, SNGPC ou os dois, 3 perguntas |
| 2 | Triagem da receita | Explorar os 5 tipos de receita e o caminho de conferência de cada um, 4 perguntas |
| 3 | Regras de conferência | 9 afirmações de verdadeiro ou falso e resumo para consulta |
| 4 | Acesso ao SNCR | Requisitos (AFE, CNES, gov.br, perfis), ordenar os passos de liberação, 4 perguntas |
| 5 | Casos de balcão | 8 situações: dispensaria ou não? |
| 6 | Checklist do POP | 10 itens para preparar a farmácia, 3 perguntas |

Antes dos testes, a seção **Estude antes dos testes** (`#estudo`) reúne:
- um infográfico com as regras e as principais mudanças do SNCR e da RDC nº 1.000/2025, que pode ser impresso ou salvo em PDF;
- um resumo por tema, cada um ligado ao módulo em que se pratica;
- um glossário.

A página **Legislação** (`#legislacao`) lista as normas aplicáveis e os materiais oficiais, com links. As duas ficam no rodapé e na tela inicial, e cada módulo tem o botão "Estudar o tema antes".

**Gamificação.** Cada acerto vale pontos:
- +10 por resposta certa e +5 a cada 3 acertos seguidos;
- +20 ao concluir um módulo e +20 se for sem erro;
- +10 ao abrir o estudo, +5 ao abrir a legislação e +5 por pausa feita (até 6);
- em cada módulo vale a melhor tentativa. O máximo é 720 pontos.

Os pontos levam a cinco níveis: Estagiário(a) curioso(a) (0), Atendente atento(a) (100), Farmacêutico(a) conferente (250), Responsável técnico(a) (450) e Mestre do SNCR (620). Há 8 medalhas.

O placar fica no topo da página. A página **Meu desempenho** (`#desempenho`) mostra pontos por módulo, medalhas e um cartão-imagem (1080×1080) para compartilhar:
- no celular, pelo botão de compartilhamento do aparelho;
- por WhatsApp ou LinkedIn;
- baixando a imagem para o Instagram;
- copiando o texto.

O nome no cartão é opcional e não é salvo nem enviado. Os links compartilhados levam `?origem=compartilhado` ou `?origem=linkedin`. Não há ranking entre usuários.

**Feedback.** Quem conclui os seis módulos vê, em Meu desempenho, um formulário anônimo (nota de 1 a 5 e dois campos de texto) enviado pelo Formspree. O formulário só aparece quando `formspreeID` está preenchido no `config.js`.

O progresso e o checklist ficam salvos só no aparelho de quem usa (`localStorage`). Ao concluir os seis módulos, aparece um **certificado de conclusão** para imprimir ou salvar em PDF. O nome digitado no certificado fica só na tela: não é salvo nem enviado.

## Fontes do conteúdo

Fatos conferidos em 23/11/2026 e revisados em 07/12/2026. As regras estão em transição, então reveja o conteúdo sempre que a Anvisa publicar novidades.

- **Prazo de transição até 3/3/2027 (RDC nº 1.046/2026):** CFF, [Anvisa prorroga até 3/3/2027 prazo para adaptação ao SNCR](https://site.cff.org.br/noticia/Noticias-gerais/30/10/2026/anvisa-prorroga-ate-3-3-2027-prazo-para-adaptacao-ao-sncr) (30/10/2026). Também a nota sobre a publicação no DOU de 3/11/2026, que altera o art. 18 da RDC nº 1.000/2025 ([Atlas Público](https://atlaspublico.com.br/noticias/anvisa-prorroga-ate-3-de-marco-de-2027-a-dispensa-de-97141)).
- **O que é o SNCR, o papel da farmácia, a receita física e a relação com o SNGPC:** CFF, [SNCR: o que muda para farmácias e drogarias](https://site.cff.org.br/noticia/Noticias-gerais/21/05/2026/sncr-o-que-muda-para-farmacias-e-drogarias-com-o-novo-sistema-de-controle-de-receitas) (21/05/2026).
- **Cartilha oficial:** Anvisa, [SNCR e receituários controlados: cartilha para farmácias](https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/sncr/cartilha_sncr_farmacias_vf.pdf/@@display-file/file).
- **Acesso, perfis e Cadastro Anvisa:** passo a passo e erros comuns em [Apogeu](https://apogeu.tech/blog/como-acessar-sncr-perfis-cadastro-anvisa); Anvisa, [Cadastro Anvisa e acesso ao SNCR: perguntas e respostas](https://www.gov.br/anvisa/pt-br/sistemas/cadastro/arquivos/perguntas_respostas_sncr_2026.pdf/@@display-file/file) (outubro/2026).
- **Regras práticas de conferência:** ICTQ, [CRF-GO e CRF-SP esclarecem pontos críticos do SNCR](https://ictq.com.br/farmacia-clinica/5186-diretoras-do-crf-go-e-crf-sp-esclarecem-pontos-criticos-do-sncr-para-a-rotina-do-farmaceutico). Fonte para: gov.br x ICP-Brasil, foto de receita, 14 dígitos, CPF, modelos antigos e GLP-1 em papel.
- **Situação “autorizada” e “utilizada”, entrega parcelada, cancelamento em cerca de 30 minutos, guarda do arquivo original e acesso em todos os turnos:** resumo da cartilha da Anvisa em [Grupo AMR Saúde](https://www.grupoamrsaude.com.br/post/sncr-na-farm%C3%A1cia-o-prazo-mudou-o-que-o-dono-precisa-fazer-agora) e no [Correio Braziliense](https://www.correiobraziliense.com.br/cbradar/receita-eletronica-de-remedio-controlado-e-de-antibiotico-passa-a-exigir-a-numeracao-do-sistema-sncr-da-anvisa-no-fim-de-outubro-de-2026-depois-de-um-mes-de-transicao-e-a-receita-em-papel-fica-fora/).
- **Legislação (texto oficial):**
  - [RDC nº 1.000/2025](https://www.in.gov.br/web/dou/-/resolucao-da-diretoria-colegiada-anvisa-n-1.000-de-11-de-dezembro-de-2025-675167858), publicada no DOU de 15/12/2025;
  - [RDC nº 1.046/2026](https://www.in.gov.br/web/dou/-/resolucao-da-diretoria-colegiada-anvisa-n-1.046-de-29-de-outubro-de-2026-741186261), publicada no DOU de 3/11/2026;
  - [RDC nº 873/2024](https://antigo.anvisa.gov.br/documents/10181/5057519/RDC_873_2024_.pdf/e5cde4e4-4613-4846-ab1e-2cafdb389688), que institui o SNCR;
  - [Portaria SVS/MS nº 344/1998](https://bvsms.saude.gov.br/bvs/saudelegis/svs/1998/prt0344_12_05_1998_rep.html) e a [Portaria SVS/MS nº 6/1999](https://www.cff.org.br/userfiles/file/portarias/6.pdf);
  - [RDC nº 471/2021](https://www.in.gov.br/en/web/dou/-/resolucao-rdc-n-471-de-23-de-fevereiro-de-2021-304923190), sobre antimicrobianos;
  - RDC nº 22/2014, sobre o SNGPC ([perguntas e respostas da Anvisa](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/controlados/sngpc_perguntas-e-respostas.pdf));
  - [Lei nº 14.063/2020](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm), sobre assinaturas eletrônicas.
- **O que a RDC nº 1.000/2025 regula e não regula, receituário eletrônico válido e tipos de assinatura:** Anvisa, [webinar para o SNVS (fev/2026)](https://www.gov.br/anvisa/pt-br/assuntos/educacaoepesquisa/webinar/medicamentos/arquivos/webinar-rdc-1000-2025-visas-fev-2026-2-rdc-1000-alteracoes-da-portaria-34498-sobre-receituarios.pdf), [webinar para farmácias (mar/2026)](https://www.gov.br/anvisa/pt-br/assuntos/educacaoepesquisa/webinar/medicamentos/arquivos/WebinarRDC10002025Farmciaseprofissionaismar2026.pdf) e [Perguntas e respostas RDC nº 1.000/2025](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/controlados/perguntas-e-respostas-rdc-1000-2025-1-ed.pdf).
- **Início da emissão eletrônica em 30/09/2026 e tipos de receita que podem ser eletrônicos:** [CFM](https://portal.cfm.org.br/noticias/notificacoes-de-receitas-amarela-azul-e-outras-poderao-ser-emitidas-eletronicamente-a-partir-desta-quarta-feira-30/) e [Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-disponibiliza-api-do-sncr-para-integracao-de-sistemas-de-prescricao-eletronica).
- **Validação de assinatura digital:** Instituto Nacional de Tecnologia da Informação, [VALIDAR](https://validar.iti.gov.br/).

## Acessibilidade

O app segue as diretrizes WCAG 2.2, nível AA:
- Navegação completa pelo teclado, foco sempre visível e atalho "Pular para o conteúdo".
- Título da aba atualizado a cada tela e avisos falados para leitores de tela (troca de página, resultado de cada resposta, novo nível, medalha e reordenação de passos).
- Rótulos em todos os campos, regiões identificadas, imagens com texto alternativo.
- Respostas certas e erradas indicadas por texto, não só por cor.
- Áreas de toque de pelo menos 44 px. Sem rolagem lateral até 320 px de largura, mesmo com texto muito grande.
- Textos em `rem`, que acompanham o zoom e o tamanho de fonte escolhidos no navegador.
- Respeita "reduzir movimento" e "mais contraste" do sistema. Nenhuma atividade tem limite de tempo, e as pausas podem ser puladas.
- **Menu Acessibilidade** (ícone no topo e link no rodapé), salvo só no aparelho:
  - tamanho do texto (normal, grande, muito grande);
  - alto contraste, nos modos claro e escuro;
  - mais espaço entre linhas e letras;
  - sem animações.
- **VLibras:** widget oficial do governo federal (vlibras.gov.br) para tradução em Libras.

Verificado com o axe-core 4.10 (regras WCAG 2.0, 2.1 e 2.2 A/AA) em todas as telas, nos modos claro e escuro, com e sem as opções do menu. Não restou nenhuma violação. A única ocorrência, o "+10" animado, é um enfeite oculto para leitores de tela e só aparece no meio do esmaecimento.

## Estrutura

```
index.html             página única (rotas por #hash: #inicio, #estudo, #estudo-<tema>, #legislacao, #m-<módulo>, #desempenho, #certificado)
config.js              códigos do GoatCounter e da planilha
css/style.css          visual, modo claro e escuro
js/conteudo.js         textos, perguntas, casos e roteiros dos módulos
js/estudo.js           temas de estudo, glossário, legislação e materiais oficiais
js/jogo.js             pontos, níveis e medalhas (salvos só no aparelho)
js/acessibilidade.js   menu de acessibilidade (texto, contraste, espaçamento, animações)
js/analytics.js        regras de envio de dados de uso
js/app.js              telas, progresso, pausas, rodapé e diagnóstico
img/                   ícones e imagem de compartilhamento (1200×630)
apps-script/Codigo.gs  código para colar no Apps Script da planilha
```

O site é estático (HTML, CSS e JavaScript puro), sem servidor e sem etapa de compilação. As dependências externas são a fonte Public Sans (Google Fonts, com fontes do sistema como alternativa) e o widget VLibras (vlibras.gov.br). Se algum deles não carregar, o app continua funcionando.

## Modos de teste

Acrescente ao endereço:

| Modo | Exemplo | O que faz |
|---|---|---|
| `?rapido` | `.../dispensa-certa/?rapido` | Libera os botões de continuar sem fazer as atividades, abre o certificado sem concluir os módulos e reduz a pausa para 3 s. Não envia dados. |
| `?teste` | `.../dispensa-certa/?teste` | Uso normal, sem envio de dados. |
| `?diagnostico` | `.../dispensa-certa/?diagnostico` | Mostra no fim da página a configuração, os motivos de bloqueio e os últimos eventos, com o botão **Enviar linha de teste à planilha**. Eventos automáticos não são enviados nesse modo, só a linha de teste. |

Nunca há envio quando o site é aberto como arquivo local (`file://`) ou em `localhost`.

## Análise de uso e privacidade

- **GoatCounter** (código `marciadosangeles`, sem cookies) conta as visitas e os eventos `modulo_inicio`, `modulo_fim`, `resposta`, `pausa_feita`, `pausa_pulada` e `certificado`, com os caminhos `dispensa-certa/<evento>/<modulo>`.
- **Planilha Google:** uma linha por evento, na aba **Registros**.
  - **Eventos:** `visita`, `perfil`, `modulo_inicio`, `resposta`, `abandono`, `modulo_fim` (com os pontos da rodada em `item`, ex.: `pts:85`), `pausa_feita`, `pausa_pulada`, `nivel` (nível alcançado em `valor`), `compartilhou` (rede em `item`), `feedback` (nota em `valor`), `certificado` e `linha_teste`.
  - **Colunas:** `data_hora, evento, sessao, modulo, item, acertou, opcao, tempo_s, etapa, valor, duracao_s, origem, perfil, tipo_farmacia, uf, aparelho, tema, versao`.
  - `opcao`: alternativa escolhida (ex.: "B: Até 3 de março de 2027", "dispensar", "falso", "SNGPC"; na ordenação, a ordem enviada, como "1-2-3-4-5-6").
  - `tempo_s`: segundos entre a pergunta aparecer e a resposta.
  - `abandono`: registrado quando a pessoa sai de um módulo antes de concluir (volta ao início, troca de módulo ou fecha a página). `etapa` diz onde parou (ex.: "pergunta 2", "caso 5") e `duracao_s` quanto tempo ficou.
  - `origem`: valor de `?origem=` no link (ex.: `?origem=whatsapp`) ou, sem ele, o site que trouxe a pessoa (google, instagram, facebook etc.). Visitas sem site de origem, comuns no WhatsApp, aparecem como "direto". Para medir a divulgação, compartilhe links como `https://marciadosangeles.github.io/dispensa-certa/?origem=whatsapp`.
  - `perfil`, `tipo_farmacia` e `uf`: respostas opcionais do cartão "Conte um pouco sobre você" (quem é, onde atua e estado). Ficam vazias se a pessoa pular. Podem ser alteradas em **Privacidade**.
  - `sessao` é um código aleatório gerado por aba do navegador; `aparelho` registra só "celular" ou "computador".
  - Não há nome, e-mail, fotos, IP gravado nem localização. O nome digitado no certificado nunca é enviado.
- Na primeira visita aparece um aviso de dados anônimos com o botão **Não enviar meus dados**. A escolha pode ser mudada a qualquer momento em **Privacidade**, no rodapé, que também lista tudo o que é registrado.

### Configurar o feedback (Formspree)

1. Crie uma conta gratuita em https://formspree.io e clique em **New form**.
2. Copie o código do formulário, a parte final do endereço `https://formspree.io/f/CODIGO`, e cole em `formspreeID` no `config.js`.
3. No formulário, abra **Settings** e desligue o reCAPTCHA em *Spam protection*. O site envia por JavaScript (AJAX), e o reCAPTCHA bloquearia o envio.

O plano gratuito recebe 50 respostas por mês. Os envios ficam bloqueados com `?teste`, `?rapido` e no arquivo local.

### Instalar a planilha

1. Crie uma Planilha Google, por exemplo "Dispensa Certa – uso".
2. Abra **Extensões → Apps Script**, apague o conteúdo e cole o arquivo `apps-script/Codigo.gs`. Ele começa com `@OnlyCurrentDoc`, que limita o acesso do script a esta planilha. Salve.
3. Clique em **Implantar → Nova implantação**, engrenagem → **App da Web**:
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
4. Autorize quando o Google pedir e copie a URL que termina em `/exec`.
5. Cole essa URL em `planilhaURL` no `config.js`.
6. Abra o site com `?diagnostico` e clique em **Enviar linha de teste à planilha**. Deve aparecer uma linha `linha_teste` na aba **Registros**, criada automaticamente com o cabeçalho.

Se você alterar o código do Apps Script, use **Implantar → Gerenciar implantações → lápis → Versão: Nova versão** para manter a mesma URL. Quando as colunas mudam, o script renomeia a aba antiga ("Registros (versão anterior …)") e cria uma nova aba **Registros** com o cabeçalho atualizado, sem perder dados.

## Publicação

GitHub Pages, a partir da branch `main`, pasta raiz (*Settings → Pages*).

## Créditos

Autoria: **Márcia dos Angeles Luna Leite** ([github.com/marciadosangeles](https://github.com/marciadosangeles)). O desenvolvimento teve apoio de inteligência artificial (Claude, da Anthropic), e o conteúdo foi conferido nas fontes acima.

Licença: MIT (arquivo `LICENSE`).

Este é um material educativo: não substitui a RDC nº 1.000/2025, a RDC nº 1.046/2026, a Portaria SVS/MS nº 344/1998 nem as orientações da Vigilância Sanitária local.
