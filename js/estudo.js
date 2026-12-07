/*
 * Dispensa Certa — material de estudo e legislação.
 * Fatos conferidos em 07/12/2026. As fontes estão listadas no README.
 */
window.DC = window.DC || {};

/* Temas de estudo: cada um prepara para um ou mais módulos. */
DC.temas = [
  {
    id: "mudancas", titulo: "O que é o SNCR e o que mudou", modulos: ["mudancas"],
    texto: [
      "O Sistema Nacional de Controle de Receituários (SNCR) foi criado pela RDC nº 873/2024 para dar numeração única, em todo o país, às notificações de receita e aos talonários. Desde 2025 as Vigilâncias Sanitárias usam o sistema para conceder essa numeração aos prescritores.",
      "A RDC nº 1.000/2025, publicada em 15/12/2025 e em vigor desde fevereiro de 2026, define as regras para receitas de controlados emitidas em meio eletrônico. Ela não acaba com o papel, não torna a prescrição eletrônica obrigatória e não invalida receitas já existentes.",
      "Desde 30/09/2026 o SNCR permite emitir eletronicamente as notificações de receita (amarela e azul) e controlar as receitas de controle especial e as sujeitas à retenção. As farmácias passaram a consultar e registrar o uso dessas receitas.",
      "A RDC nº 1.046/2026 estendeu a transição: receitas de controle especial (RCE) e sujeitas à retenção (RET) podem ser emitidas eletronicamente sem o número do SNCR até 3/3/2027. A partir de 4/3/2027, o número passa a ser obrigatório nelas. O prazo vale para a data de emissão.",
      "O SNCR não substitui o SNGPC. O SNCR acompanha a receita (numeração, consulta e registro de uso). O SNGPC continua com a escrituração e o estoque dos controlados, para receitas em papel e eletrônicas."
    ]
  },
  {
    id: "receitas", titulo: "Tipos de receita e o caminho de cada uma", modulos: ["triagem", "casos"],
    texto: [
      "Podem ser eletrônicas: as notificações de receita A (amarela), B e B2 (azul), as de retinoides e talidomida, a receita de controle especial (branca) e a receita sujeita à retenção (antimicrobianos e agonistas de GLP-1).",
      "Receita eletrônica válida é nato-digital: emitida diretamente em um sistema de prescrição integrado ao SNCR. Documento em papel fotografado, escaneado ou assinado digitalmente depois não é receita eletrônica.",
      "Receita em papel: confira o modelo, os campos, a validade e a retenção. Ela não precisa de número do SNCR, inclusive a de antimicrobianos e de GLP-1. A escrituração no SNGPC continua.",
      "Receita eletrônica com número: confira a assinatura, consulte a situação no SNCR (só “autorizada” é atendida), entregue e registre a utilização. Depois, escriture no SNGPC e guarde o arquivo original com a anotação da entrega.",
      "Receita eletrônica sem número (RCE ou RET emitida até 3/3/2027): confira o documento, a assinatura e a validade. Como não tem número, não há registro de uso no SNCR."
    ]
  },
  {
    id: "regras", titulo: "Regras de conferência no balcão", modulos: ["regras", "casos"],
    texto: [
      "Assinatura: a Lei nº 14.063/2020 classifica as assinaturas eletrônicas em simples, avançada (inclui a do gov.br) e qualificada (certificado ICP-Brasil). Receitas de medicamentos da Portaria nº 344/1998 exigem assinatura qualificada ICP-Brasil. Valide no VALIDAR, do ITI.",
      "Número: a notificação de receita tem 14 dígitos, com sequência final de 7, zeros à esquerda incluídos. Com 13 dígitos, não dispense. Números de papel e eletrônicos não se trocam.",
      "Situação no SNCR: só “autorizada” é atendida. Número cancelado, inválido ou não atribuído ao prescritor impede a dispensação. “Utilizada” não se reutiliza, exceto na entrega parcelada prevista para receitas sujeitas à retenção.",
      "CPF do paciente: obrigatório nos receituários da Portaria nº 344/1998 (passaporte para estrangeiros e “não possui” como exceção). Não é obrigatório nas receitas de antimicrobianos da RDC nº 471/2021.",
      "Modelos de papel: os já impressos podem ser aceitos; novas impressões só no modelo vigente, desde 18/05/2026. A prescrição emergencial continua só em papel, apresentada à autoridade sanitária em até 72 horas.",
      "Registro feito por engano pode ser cancelado pela farmácia em cerca de 30 minutos. O balconista pode sinalizar problemas, mas quem decide a dispensação é o farmacêutico."
    ]
  },
  {
    id: "acesso", titulo: "Acesso da farmácia ao SNCR", modulos: ["acesso"],
    texto: [
      "Farmácias e drogarias privadas são identificadas pela AFE, que precisa estar publicada. Farmácias e dispensários públicos, pelo CNES.",
      "O responsável legal entra no Cadastro Anvisa com o próprio gov.br, confere o estabelecimento, cadastra cada colaborador pelo CPF e atribui os perfis SNCR e, depois, SNCR-Farmácia.",
      "Cada colaborador entra no SNCR (sncr.anvisa.gov.br) com a própria conta gov.br. Consultar uma receita não registra nada: o registro de utilização é uma ação separada, feita após a entrega."
    ]
  },
  {
    id: "rotina", titulo: "Rotina da farmácia e POP", modulos: ["pop"],
    texto: [
      "Mantenha pelo menos uma pessoa habilitada no SNCR em cada turno: sem acesso, a entrega de uma receita numerada não se conclui.",
      "Atualize o POP de dispensação com os três fluxos (papel, eletrônica com número e sem número), o procedimento de recusa e o encaminhamento ao prescritor.",
      "Treine a equipe para distinguir foto, PDF escaneado e documento nato-digital. Guarde o arquivo eletrônico original e a cópia com a anotação da entrega. Registre a inativação de quem sai da empresa."
    ]
  }
];

DC.glossario = [
  ["AFE", "Autorização de Funcionamento de Empresa, concedida pela Anvisa. Identifica a farmácia privada no SNCR."],
  ["CNES", "Cadastro Nacional de Estabelecimentos de Saúde. Identifica farmácias e dispensários públicos."],
  ["ICP-Brasil", "Infraestrutura de Chaves Públicas Brasileira. O certificado ICP-Brasil gera a assinatura eletrônica qualificada."],
  ["Nato-digital", "Documento criado diretamente em meio eletrônico, sem passar pelo papel."],
  ["NR", "Notificação de Receita: amarela (lista A) ou azul (listas B e B2), entre outras."],
  ["RCE", "Receita de Controle Especial, a receita branca da Portaria nº 344/1998."],
  ["RET", "Receita sujeita à retenção, como as de antimicrobianos e agonistas de GLP-1."],
  ["SNCR", "Sistema Nacional de Controle de Receituários: numeração, consulta e registro de uso das receitas."],
  ["SNGPC", "Sistema Nacional de Gerenciamento de Produtos Controlados: escrituração e estoque de controlados."],
  ["VALIDAR", "Serviço do ITI (validar.iti.gov.br) que verifica assinaturas eletrônicas em documentos."]
];

/* Legislação e materiais oficiais */
DC.normas = [
  { nome: "RDC nº 1.000, de 11 de dezembro de 2025", desc: "Requisitos de controle para notificações de receita, receitas de controle especial e receitas sujeitas à retenção emitidas em meio eletrônico. Também atualizou os modelos de papel.",
    url: "https://www.in.gov.br/web/dou/-/resolucao-da-diretoria-colegiada-anvisa-n-1.000-de-11-de-dezembro-de-2025-675167858", fonte: "Diário Oficial da União" },
  { nome: "RDC nº 1.046, de 29 de outubro de 2026", desc: "Altera o art. 18 da RDC nº 1.000/2025: RCE e RET eletrônicas podem ser emitidas sem número do SNCR até 3/3/2027.",
    url: "https://www.in.gov.br/web/dou/-/resolucao-da-diretoria-colegiada-anvisa-n-1.046-de-29-de-outubro-de-2026-741186261", fonte: "Diário Oficial da União" },
  { nome: "RDC nº 873, de 27 de maio de 2024", desc: "Institui o SNCR para a numeração de notificações de receita e talonários em todo o país.",
    url: "https://antigo.anvisa.gov.br/documents/10181/5057519/RDC_873_2024_.pdf/e5cde4e4-4613-4846-ab1e-2cafdb389688", fonte: "Anvisa" },
  { nome: "Portaria SVS/MS nº 344, de 12 de maio de 1998", desc: "Regulamento técnico sobre substâncias e medicamentos sujeitos a controle especial.",
    url: "https://bvsms.saude.gov.br/bvs/saudelegis/svs/1998/prt0344_12_05_1998_rep.html", fonte: "Ministério da Saúde" },
  { nome: "Portaria SVS/MS nº 6, de 29 de janeiro de 1999", desc: "Instrução normativa da Portaria nº 344/1998.",
    url: "https://www.cff.org.br/userfiles/file/portarias/6.pdf", fonte: "Conselho Federal de Farmácia" },
  { nome: "RDC nº 471, de 23 de fevereiro de 2021", desc: "Prescrição, dispensação e controle de antimicrobianos de uso sob prescrição.",
    url: "https://www.in.gov.br/en/web/dou/-/resolucao-rdc-n-471-de-23-de-fevereiro-de-2021-304923190", fonte: "Diário Oficial da União" },
  { nome: "RDC nº 22, de 29 de abril de 2014", desc: "Uso do SNGPC por farmácias e drogarias para a escrituração de controlados (perguntas e respostas da Anvisa).",
    url: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/controlados/sngpc_perguntas-e-respostas.pdf", fonte: "Anvisa" },
  { nome: "Lei nº 14.063, de 23 de setembro de 2020", desc: "Assinaturas eletrônicas simples, avançada e qualificada, inclusive em documentos de saúde.",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm", fonte: "Planalto" }
];

DC.materiais = [
  { nome: "Cartilha SNCR e receituários controlados para farmácias", url: "https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/sncr/cartilha_sncr_farmacias_vf.pdf/@@display-file/file", fonte: "Anvisa" },
  { nome: "Perguntas e respostas sobre a RDC nº 1.000/2025", url: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/controlados/perguntas-e-respostas-rdc-1000-2025-1-ed.pdf", fonte: "Anvisa" },
  { nome: "Webinar RDC nº 1.000/2025 para farmácias e profissionais (março/2026)", url: "https://www.gov.br/anvisa/pt-br/assuntos/educacaoepesquisa/webinar/medicamentos/arquivos/WebinarRDC10002025Farmciaseprofissionaismar2026.pdf", fonte: "Anvisa" },
  { nome: "Cadastro Anvisa e acesso ao SNCR: perguntas e respostas", url: "https://www.gov.br/anvisa/pt-br/sistemas/cadastro/arquivos/perguntas_respostas_sncr_2026.pdf/@@display-file/file", fonte: "Anvisa" },
  { nome: "SNCR (acesso da farmácia)", url: "https://sncr.anvisa.gov.br", fonte: "Anvisa" },
  { nome: "VALIDAR: verificação de assinaturas eletrônicas", url: "https://validar.iti.gov.br/", fonte: "ITI" }
];
