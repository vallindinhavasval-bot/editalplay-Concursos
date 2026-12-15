export const DISCIPLINES = [
  {
    id: 'portugues',
    name: 'Língua Portuguesa',
    badge: 'Núcleo Básico • Essencial',
    shortDesc: 'Interpretação, Gramática, Crase, Pontuação e Sintaxe.',
    color: '#F59E0B',
    stages: [
      {
        id: 'portugues-1',
        number: 1,
        title: 'Compreensão e Interpretação de Textos',
        subtitle: 'Ideia central, inferências, pressupostos, subentendidos e tipologias textuais.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'Compreender um texto é identificar o que está explícito na superfície textual; interpretar é ir além do escrito, realizando inferências lógicas autorizadas pelo contexto. As bancas cobram a distinção entre tipologias (narrativo, descritivo, dissertativo-argumentativo, injuntivo e expositivo) e gêneros textuais.',
          exemploPratico: 'Quando uma questão pede "Infere-se do texto que...", a resposta correta nunca extrapola os limites lógicos nem contraria os fatos apresentados pelo autor.',
          explicacaoSimplificada: 'Compreensão está escrita no texto; interpretação é a conclusão lógica que você tira a partir das pistas do autor.',
          bizuBanca: 'Fuja de alternativas com palavras absolutas ("sempre", "nunca", "exclusivamente") quando o texto apresenta uma visão ponderada.'
        }
      },
      {
        id: 'portugues-2',
        number: 2,
        title: 'Morfologia e Classes de Palavras',
        subtitle: 'Conjunções coordenativas e subordinativas, pronomes relativos e verbos.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'As conjunções estabelecem relações semânticas fundamentais entre orações (causa, consequência, concessão, condição, finalidade, adversidade). Pronomes relativos (que, o qual, cujo, onde) retomam antecedentes e exercem função sintática na oração subordinada.',
          exemploPratico: 'Trocar "Embora" (concessão) por "Portanto" (conclusão) altera completamente o sentido lógico da frase.',
          explicacaoSimplificada: 'Domine as conjunções concessivas (embora, conquanto, ainda que) e adversativas (mas, porém, contudo, entretanto) — são campeãs de prova.',
          bizuBanca: '"Cujo" indica posse, concorda com o termo seguinte e nunca admite artigo antes ou depois ("cujo o" é sempre errado).'
        }
      },
      {
        id: 'portugues-3',
        number: 3,
        title: 'Sintaxe, Concordância e Regência',
        subtitle: 'Sujeito, transitividade verbal, concordância verbal/nominal e regência.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Na concordância verbal, o verbo concorda em número e pessoa com o núcleo do sujeito. Verbos impessoais como "haver" (no sentido de existir) e "fazer" (tempo decorrido) permanecem na 3ª pessoa do singular. Na regência, verifica-se a exigência ou não de preposição pelos verbos e nomes.',
          exemploPratico: 'Correto: "Faz dois anos que estudo" e "Havia muitos candidatos na sala". Errado: "Haviam muitos candidatos".',
          explicacaoSimplificada: 'Verbo "haver" no sentido de existir não vai para o plural. Já o verbo "existir" concorda normalmente ("Existiam muitos candidatos").',
          bizuBanca: 'Verbo transitivo direto + partícula "se" (apassivadora) exige concordância com o sujeito paciente: "Vendem-se casas".'
        }
      },
      {
        id: 'portugues-4',
        number: 4,
        title: 'Crase e Colocação Pronominal',
        subtitle: 'Fusão da preposição "a" com artigo/pronome e próclise, mesóclise e ênclise.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'A crase ocorre pela fusão da preposição "a" (exigida pelo termo regente) com o artigo definido feminino "a(s)" ou pronomes demonstrativos (aquele, aquela, aquilo). Na colocação pronominal, palavras atrativas (negação, advérbios, pronomes relativos e indefinidos) exigem próclise.',
          exemploPratico: 'Substitua a palavra feminina por uma masculina: se aparecer "ao", há crase ("Fui à escola" -> "Fui ao colégio").',
          explicacaoSimplificada: 'Não se usa crase antes de verbo, palavra masculina ou pronome pessoal. Palavra negativa atrai o pronome ("Não me diga").',
          bizuBanca: 'Antes de pronome possessivo feminino singular ("sua", "minha"), a crase é facultativa.'
        }
      },
      {
        id: 'portugues-5',
        number: 5,
        title: 'Pontuação e Reescrita de Frases',
        subtitle: 'Uso da vírgula, deslocamento de adjuntos adverbiais e equivalência semântica.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Nunca se separa por vírgula o sujeito do verbo, nem o verbo de seus complementos diretos ou indiretos. Vírgulas isolam apostos explicativos, vocativos, orações intercaladas e adjuntos adverbiais deslocados.',
          exemploPratico: 'Em "Os alunos, que estudaram, passaram" (explicativa: todos passaram) vs. "Os alunos que estudaram passaram" (restritiva: apenas os que estudaram).',
          explicacaoSimplificada: 'Ordem direta (Sujeito + Verbo + Complemento) não leva vírgula entre seus termos essenciais.',
          bizuBanca: 'Questões de reescrita exigem duas condições simultâneas: correção gramatical E manutenção do sentido original.'
        }
      }
    ]
  },
  {
    id: 'rlm',
    name: 'Raciocínio Lógico e Matemática',
    badge: 'Núcleo Básico • Essencial',
    shortDesc: 'Proposições, Equivalências, Porcentagem, Regra de 3 e Probabilidade.',
    color: '#8B5CF6',
    stages: [
      {
        id: 'rlm-1',
        number: 1,
        title: 'Proposições e Tabela-Verdade',
        subtitle: 'Conectivos lógicos (e, ou, se... então, se e somente se) e valores lógicos.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'Proposição é toda oração declarativa que pode ser valorada como Verdadeira (V) ou Falsa (F). Frases interrogativas, exclamativas, imperativas e sentenças abertas não são proposições.',
          exemploPratico: 'Na condicional (P -> Q), o único caso em que o resultado é FALSO ocorre quando a primeira é Verdadeira e a segunda é Falsa (Vera Fischer é Falsa).',
          explicacaoSimplificada: 'No "E", tudo precisa ser V para dar V. No "OU", basta um V para dar V. No "SE... ENTÃO", só dá F no V -> F.',
          bizuBanca: 'Memorize a regra da condicional: V -> F = F. Em todos os outros casos, P -> Q é verdadeira.'
        }
      },
      {
        id: 'rlm-2',
        number: 2,
        title: 'Equivalências e Negações Lógicas',
        subtitle: 'Leis de De Morgan, contrapositiva e negação da condicional (Regra do MANÉ).',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Para negar a conjunção ~(P ^ Q), nega-se tudo e troca "e" por "ou" (~P v ~Q). Para negar a condicional ~(P -> Q), mantém-se a primeira e nega-se a segunda (P ^ ~Q). As duas equivalências principais de P -> Q são a contrapositiva (~Q -> ~P) e a disjuntiva (~P v Q).',
          exemploPratico: 'Negação de "Se estudo, então passo": "Estudo E não passo". Equivalência: "Se não passo, então não estudo".',
          explicacaoSimplificada: 'Negar "Se P então Q" = Mantém a primeira E nega a segunda (MANÉ). Equivaler = Inverte negando ou Nega a primeira OU mantém a segunda (NEYMAR).',
          bizuBanca: 'Nunca negue uma condicional usando outro "Se... então". A negação de "Se... então" usa o conectivo "E".'
        }
      },
      {
        id: 'rlm-3',
        number: 3,
        title: 'Porcentagem, Razão e Regra de Três',
        subtitle: 'Aumentos e descontos sucessivos, grandezas diretas e inversamente proporcionais.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'Porcentagem representa uma razão de denominador 100. Em variações sucessivas, multiplica-se os fatores (1 + i) para aumento e (1 - i) para desconto. Na regra de três composta, compara-se cada grandeza com a incógnita para verificar proporcionalidade direta ou inversa.',
          exemploPratico: 'Um aumento de 10% seguido de desconto de 10% resulta em 1,10 x 0,90 = 0,99, ou seja, perda líquida de 1%.',
          explicacaoSimplificada: 'Aumentos e descontos sucessivos não se somam nem se anulam diretamente — multiplique os fatores.',
          bizuBanca: 'Mais trabalhadores reduz o tempo de obra: grandezas inversamente proporcionais exigem inversão da fração.'
        }
      },
      {
        id: 'rlm-4',
        number: 4,
        title: 'Análise Combinatória e Probabilidade',
        subtitle: 'Princípio Fundamental da Contagem, Arranjo, Combinação e eventos.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Quando a ordem dos elementos importa (senhas, pódios, cargos distintos), usa-se Arranjo ou PFC. Quando a ordem não importa (comissões, equipes, duplas), usa-se Combinação. Probabilidade é a razão entre casos favoráveis e casos possíveis.',
          exemploPratico: 'Escolher 3 pessoas para uma comissão entre 10 é Combinação C(10,3) = 120. Escolher presidente, vice e secretário é Arranjo A(10,3) = 720.',
          explicacaoSimplificada: 'A ordem mudou o grupo? Arranjo. O grupo continua o mesmo? Combinação.',
          bizuBanca: 'A probabilidade de um evento ocorrer somada à probabilidade de não ocorrer é sempre igual a 1 (100%).'
        }
      },
      {
        id: 'rlm-5',
        number: 5,
        title: 'Conjuntos, Diagramas e Sequências',
        subtitle: 'Diagramas de Venn, interseção, união e padrões lógicos numéricos.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'Em problemas com dois ou três conjuntos (Diagramas de Venn), começa-se sempre preenchendo a interseção central (os elementos comuns a todos) para evitar contagem dupla na união.',
          exemploPratico: 'n(A U B) = n(A) + n(B) - n(A ∩ B). Sempre subtraia a interseção para achar o total real.',
          explicacaoSimplificada: 'Nos diagramas de conjuntos, preencha sempre de dentro para fora (comece pela interseção).',
          bizuBanca: 'Sequências lógicas costumam alternar dois padrões intercalados (posições ímpares e posições pares).'
        }
      }
    ]
  },
  {
    id: 'constitucional',
    name: 'Direito Constitucional',
    badge: 'Núcleo Jurídico • Alta Incidência',
    shortDesc: 'Direitos Fundamentais, Remédios Constitucionais, Adm. Pública e Poderes.',
    color: '#3B82F6',
    stages: [
      {
        id: 'constitucional-1',
        number: 1,
        title: 'Princípios Fundamentais (Arts. 1º ao 4º)',
        subtitle: 'Fundamentos da República (SO-CI-DI-VA-PLU), Objetivos e Relações Internacionais.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'A República Federativa do Brasil constitui-se em Estado Democrático de Direito e tem como fundamentos (Art. 1º): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, e Pluralismo político. Os objetivos fundamentais (Art. 3º) são expressos por verbos no infinitivo (construir, garantir, erradicar, promover).',
          exemploPratico: 'Erradicar a pobreza e a marginalização é OBJETIVO fundamental (Art. 3º), enquanto a dignidade da pessoa humana é FUNDAMENTO (Art. 1º).',
          explicacaoSimplificada: 'Fundamentos = substantivos (SO-CI-DI-VA-PLU). Objetivos = verbos no infinitivo (CON-GA-ER-PRO).',
          bizuBanca: 'Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente, nos termos da Constituição.'
        }
      },
      {
        id: 'constitucional-2',
        number: 2,
        title: 'Direitos e Deveres Individuais (Art. 5º)',
        subtitle: 'Inviolabilidade do domicílio, liberdade de expressão, propriedade e igualdade.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'A casa é asilo inviolável do indivíduo: ninguém nela pode penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro (a qualquer hora), ou, durante o dia, por determinação judicial.',
          exemploPratico: 'Ordem judicial só permite entrada no domicílio DURANTE O DIA. Flagrante delito, desastre ou socorro permitem a qualquer hora.',
          explicacaoSimplificada: 'Direitos fundamentais não são absolutos e aplicam-se a brasileiros e estrangeiros residentes no país (e em trânsito, segundo o STF).',
          bizuBanca: 'A prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão.'
        }
      },
      {
        id: 'constitucional-3',
        number: 3,
        title: 'Remédios Constitucionais',
        subtitle: 'Habeas Corpus, Habeas Data, Mandado de Segurança, Mandado de Injunção e Ação Popular.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Habeas Corpus protege a liberdade de locomoção (gratuito, não precisa de advogado). Habeas Data assegura acesso ou retificação de dados pessoais em bancos governamentais ou públicos. Mandado de Segurança protege direito líquido e certo não amparado por HC ou HD. Ação Popular pode ser proposta por qualquer cidadão (eleitor) para anular ato lesivo ao patrimônio público.',
          exemploPratico: 'Se uma repartição pública nega certidão ou informação pessoal do próprio requerente, cabe Habeas Data (após recusa administrativa).',
          explicacaoSimplificada: 'HC = ir e vir. HD = dados pessoais. MS = direito líquido e certo. MI = falta de norma regulamentadora. Ação Popular = cidadão.',
          bizuBanca: 'Apenas o cidadão (no gozo dos direitos políticos / título de eleitor) tem legitimidade ativa para propor Ação Popular.'
        }
      },
      {
        id: 'constitucional-4',
        number: 4,
        title: 'Direitos Sociais e Nacionalidade (Arts. 6º ao 13)',
        subtitle: 'Direitos dos trabalhadores, brasileiros natos e naturalizados e cargos privativos.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'São direitos sociais a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância, e a assistência aos desamparados. O Art. 12, §3º lista os cargos privativos de brasileiro nato (MP3.COM).',
          exemploPratico: 'Cargos privativos de nato: Presidente e Vice da República, Presidente da Câmara, Presidente do Senado, Ministro do STF, Carreira Diplomática, Oficial das Forças Armadas e Ministro de Estado da Defesa.',
          explicacaoSimplificada: 'A lei não poderá estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos na própria Constituição.',
          bizuBanca: 'O transporte e a alimentação foram incluídos no Art. 6º por emendas constitucionais e caem com frequência.'
        }
      },
      {
        id: 'constitucional-5',
        number: 5,
        title: 'Administração Pública na CF (Arts. 37 ao 41)',
        subtitle: 'Princípios do LIMPE, concursos públicos, acumulação de cargos e estabilidade.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'A Administração Pública direta e indireta obedecerá aos princípios de Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE). O prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período.',
          exemploPratico: 'A acumulação remunerada de cargos públicos é vedada, exceto quando houver compatibilidade de horários para: dois cargos de professor; um de professor com outro técnico ou científico; ou dois privativos de profissionais de saúde.',
          explicacaoSimplificada: 'Concurso vale até 2 anos + 2 anos. Estabilidade se adquire após 3 anos de efetivo exercício + avaliação especial de desempenho.',
          bizuBanca: 'A prorrogação do concurso de 1 ano só pode ser feita por mais 1 ano ("por igual período").'
        }
      }
    ]
  },
  {
    id: 'administrativo',
    name: 'Direito Administrativo',
    badge: 'Núcleo Jurídico • Alta Incidência',
    shortDesc: 'Princípios, Atos Administrativos, Poderes, Licitações (Lei 14.133) e Responsabilidade.',
    color: '#10B981',
    stages: [
      {
        id: 'administrativo-1',
        number: 1,
        title: 'Regime Jurídico e Princípios Administrativos',
        subtitle: 'Supremacia e indisponibilidade do interesse público, LIMPE, razoabilidade e autotutela.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'O regime jurídico-administrativo apoia-se em duas pedras de toque: a supremacia do interesse público sobre o privado (prerrogativas) e a indisponibilidade do interesse público (sujeições). Pela autotutela (Súmula 473 do STF), a Administração pode anular seus próprios atos ilegais e revogar os inconvenientes.',
          exemploPratico: 'A publicação de propaganda oficial com nome ou símbolo pessoal do gestor viola o princípio da Impessoalidade.',
          explicacaoSimplificada: 'Anulação = ilegalidade (efeito retroativo). Revogação = conveniência e oportunidade (efeito daqui para frente).',
          bizuBanca: 'O Poder Judiciário pode anular atos ilegais da Administração, mas nunca revogar atos discricionários por mérito.'
        }
      },
      {
        id: 'administrativo-2',
        number: 2,
        title: 'Atos Administrativos: Requisitos e Atributos',
        subtitle: 'CO-FI-FO-MO-OB e PATI (Presunção de legitimidade, Autoexecutoriedade, Tipicidade, Imperatividade).',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Os cinco requisitos de validade do ato administrativo são: Competência, Finalidade, Forma, Motivo e Objeto. Os atributos são: Presunção de legitimidade e veracidade (relativa/juris tantum), Autoexecutoriedade, Tipicidade e Imperatividade.',
          exemploPratico: 'Competência e Finalidade são sempre elementos vinculados; Motivo e Objeto podem ser vinculados ou discricionários.',
          explicacaoSimplificada: 'Requisitos = CO-FI-FO-MO-OB. Atributos = PATI. A presunção de legitimidade admite prova em contrário.',
          bizuBanca: 'Nem todo ato possui autoexecutoriedade (ex.: cobrança judicial de multa não paga exige execução fiscal).'
        }
      },
      {
        id: 'administrativo-3',
        number: 3,
        title: 'Poderes da Administração Pública',
        subtitle: 'Poder Vinculado, Discricionário, Hierárquico, Disciplinar, Regulamentar e de Polícia.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'O Poder Hierárquico organiza internamente a Administração (delegar, avocar, fiscalizar). O Poder Disciplinar pune servidores e particulares com vínculo específico. O Poder de Polícia limita direitos individuais em favor da coletividade (atributos: discricionariedade, autoexecutoriedade e coercibilidade).',
          exemploPratico: 'Aplicar penalidade a um servidor público decorre do Poder Disciplinar; interditar restaurante sem higiene decorre do Poder de Polícia.',
          explicacaoSimplificada: 'Disciplinar = vínculo interno/contratual. Polícia = cidadão em geral sem vínculo específico.',
          bizuBanca: 'Não se podem delegar: edição de atos normativos, decisão de recursos administrativos e matérias de competência exclusiva.'
        }
      },
      {
        id: 'administrativo-4',
        number: 4,
        title: 'Nova Lei de Licitações (Lei 14.133/2021)',
        subtitle: 'Modalidades (Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo) e critérios.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'A Lei 14.133/2021 extinguiu Tomada de Preços e Convite, mantendo cinco modalidades: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo. A regra procedimental agora coloca o julgamento das propostas ANTES da habilitação.',
          exemploPratico: 'Para bens e serviços comuns, utiliza-se obrigatoriamente o Pregão (critério menor preço ou maior desconto).',
          explicacaoSimplificada: '5 modalidades atuais: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo. Convite e Tomada de Preços acabaram.',
          bizuBanca: 'O Diálogo Competitivo é inovação da Lei 14.133 voltada a contratações complexas com inovação tecnológica ou técnica.'
        }
      },
      {
        id: 'administrativo-5',
        number: 5,
        title: 'Responsabilidade Civil do Estado e Improbidade',
        subtitle: 'Teoria do Risco Administrativo (Art. 37, §6º) e Lei 8.429/92 atualizada.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos respondem objetivamente pelos danos que seus agentes causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
          exemploPratico: 'A vítima processa o Estado sem precisar provar culpa do agente (responsabilidade objetiva); o Estado cobra do agente apenas se provar dolo ou culpa (subjetiva).',
          explicacaoSimplificada: 'Estado -> Vítima: responsabilidade objetiva (Risco Administrativo). Agente -> Estado: responsabilidade subjetiva (dolo ou culpa).',
          bizuBanca: 'Na Lei de Improbidade Administrativa atualizada (Lei 14.230/2021), exige-se DOLO específico para todas as modalidades — não existe mais improbidade culposa.'
        }
      }
    ]
  },
  {
    id: 'informatica',
    name: 'Informática e Tecnologia',
    badge: 'Núcleo Básico • Essencial',
    shortDesc: 'Windows/Linux, Office/LibreOffice, Redes, Nuvem e Segurança da Informação.',
    color: '#06B6D4',
    stages: [
      {
        id: 'informatica-1',
        number: 1,
        title: 'Sistemas Operacionais (Windows e Linux)',
        subtitle: 'Gerenciamento de arquivos, atalhos essenciais, permissões e terminal básico.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'Sistemas operacionais gerenciam hardware e software. No Windows, destacam-se o Explorador de Arquivos, Gerenciador de Tarefas (Ctrl+Shift+Esc) e restauração do sistema. No Linux, destaca-se a estrutura de diretórios a partir da raiz (/), código aberto e comandos como ls, cd, mkdir e chmod.',
          exemploPratico: 'Pressionar Shift + Delete no Windows exclui o arquivo permanentemente sem enviá-lo para a Lixeira.',
          explicacaoSimplificada: 'Ctrl+Shift+Esc abre o Gerenciador de Tarefas. Windows + L bloqueia a tela imediatamente.',
          bizuBanca: 'No Linux, o superusuário administrador é chamado de "root" e a barra usada nos caminhos é a barra normal (/).'
        }
      },
      {
        id: 'informatica-2',
        number: 2,
        title: 'Editores de Texto e Planilhas (Word e Excel)',
        subtitle: 'Fórmulas essenciais (SE, PROCV, SOMASES), referências absolutas ($) e formatação.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Nas planilhas (Excel e LibreOffice Calc), o cifrão ($) trava linha e/ou coluna na referência absoluta ($A$1). Funções como =SE(teste; verdadeiro; falso), =SOMA(), =MÉDIA(), =CONT.SE() e =PROCV() são constantemente exigidas.',
          exemploPratico: 'Em =A1+B1*2, a multiplicação é feita antes da soma devido à precedência matemática dos operadores.',
          explicacaoSimplificada: 'Dois pontos (A1:A10) significa intervalo "até". Ponto e vírgula (A1;A10) significa células isoladas "e".',
          bizuBanca: 'O caractere $ antes da letra trava a coluna; antes do número trava a linha.'
        }
      },
      {
        id: 'informatica-3',
        number: 3,
        title: 'Redes, Internet e Computação em Nuvem',
        subtitle: 'Protocolos HTTP/HTTPS, DNS, DHCP, VPN, Intranet e modelos SaaS, PaaS e IaaS.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'HTTPS adiciona camada de criptografia (SSL/TLS) ao HTTP. DNS traduz nomes de domínio em endereços IP. DHCP atribui IPs automaticamente. Na nuvem: IaaS (infraestrutura), PaaS (plataforma) e SaaS (software pronto como Gmail ou Office 365).',
          exemploPratico: 'Uma Intranet é uma rede privada interna de uma organização que utiliza os mesmos protocolos da Internet.',
          explicacaoSimplificada: 'DNS = agenda telefônica de IPs. HTTPS = navegação criptografada. SaaS = software usado direto na nuvem.',
          bizuBanca: 'SMTP envia e-mails (Sua Mensagem Tá Partindo); POP3 e IMAP recebem e-mails.'
        }
      },
      {
        id: 'informatica-4',
        number: 4,
        title: 'Segurança da Informação e Malwares',
        subtitle: 'CID (Confidencialidade, Integridade, Disponibilidade), Phishing, Ransomware e Backup.',
        difficulty: 'Difícil',
        summary: {
          explicacaoCompleta: 'Os pilares da segurança são Confidencialidade, Integridade, Disponibilidade e Autenticidade (CIDA). Entre as ameaças: Ransomware sequestra dados mediante criptografia e exige resgate; Phishing engana o usuário com páginas falsas; Trojan (Cavalo de Troia) disfarça-se de programa legítimo.',
          exemploPratico: 'Autenticação em dois fatores (2FA) combina algo que você sabe (senha) com algo que você tem (token/celular).',
          explicacaoSimplificada: 'Ransomware = sequestro de dados. Phishing = isca falsa por e-mail/site. Worm = propaga-se sozinho pela rede.',
          bizuBanca: 'Firewall filtra tráfego de rede (portas/pacotes), mas não substitui o antivírus na remoção de malwares internos.'
        }
      },
      {
        id: 'informatica-5',
        number: 5,
        title: 'Navegadores, Busca e Organização Digital',
        subtitle: 'Navegação anônima, cookies, cache, histórico e operadores de busca.',
        difficulty: 'Médio',
        summary: {
          explicacaoCompleta: 'No modo de navegação anônima/privada, o navegador não salva histórico, cookies ou dados de formulários no dispositivo local após fechar a janela, mas o provedor de internet e os sites acessados ainda identificam o acesso.',
          exemploPratico: 'Ctrl + Shift + N abre janela anônima no Chrome/Edge; Ctrl + Shift + P abre janela privativa no Firefox.',
          explicacaoSimplificada: 'Modo anônimo não deixa rastros no computador local, mas não torna o usuário invisível na internet.',
          bizuBanca: 'Cookies são pequenos arquivos de texto salvos pelos sites para guardar preferências e sessões de login.'
        }
      }
    ]
  },
  {
    id: 'atualidades',
    name: 'Atualidades e Conhecimentos Gerais',
    badge: 'Núcleo Geral • Transversal',
    shortDesc: 'Geopolítica, Meio Ambiente, Economia, Ciência, Tecnologia e Sociedade.',
    color: '#F97316',
    stages: []
  },
  {
    id: 'adm_publica',
    name: 'Administração Pública',
    badge: 'Gestão • Carreiras Administrativas',
    shortDesc: 'Modelos Patrimonialista, Burocrático e Gerencial, Governança e PDCA.',
    color: '#EC4899',
    stages: []
  },
  {
    id: 'etica',
    name: 'Ética no Serviço Público',
    badge: 'Núcleo Comum • Dec. 1.171/94',
    shortDesc: 'Decreto 1.171/1994, Deveres, Vedações, Comissões de Ética e Moral.',
    color: '#14B8A6',
    stages: []
  },
  {
    id: 'penal',
    name: 'Direito Penal e Processual Penal',
    badge: 'Carreiras Policiais e Tribunais',
    shortDesc: 'Crimes contra a Administração Pública, Peculato, Corrupção e Inquérito.',
    color: '#EF4444',
    stages: []
  },
  {
    id: 'afo',
    name: 'Orçamento Público (AFO)',
    badge: 'Gestão e Controle • PPA, LDO e LOA',
    shortDesc: 'Ciclo Orçamentário, Princípios, Receitas, Despesas e Lei de Responsabilidade Fiscal.',
    color: '#6366F1',
    stages: []
  },
  {
    id: 'redacao_oficial',
    name: 'Redação Oficial',
    badge: 'Manual da Presidência',
    shortDesc: 'Padrão Ofício, Pronomes de Tratamento, Impessoalidade, Clareza e Concisão.',
    color: '#22C55E',
    stages: []
  },
  {
    id: 'legislacao_especial',
    name: 'Legislação e Leis Especiais',
    badge: 'Núcleo Normativo • Essencial',
    shortDesc: 'Lei de Acesso à Informação (LAI), LGPD, Estatuto do Servidor e Processo Adm.',
    color: '#A855F7',
    stages: []
  }
];

const STEM_TEMPLATES = [
  (disc, topic) => `(Banca Nacional • Concursos) Ao analisar uma questão sobre "${topic}" na disciplina de ${disc}, qual alternativa apresenta a regra correta cobrada nas provas?`,
  (disc, topic) => `(Banca Nacional • Concursos) Em relação aos fundamentos e à aplicação prática de "${topic}" (${disc}), assinale a opção correta segundo o entendimento consolidado:`,
  (disc, topic) => `(Banca Nacional • Concursos) Considerando o padrão de cobrança das principais bancas (FGV, Cebraspe e FCC) em "${topic}" (${disc}), está correto afirmar que:`,
  (disc, topic) => `(Banca Nacional • Concursos) Durante a resolução de um caso prático envolvendo "${topic}" em ${disc}, o candidato deve aplicar corretamente a seguinte premissa:`
];

const RIGHT_ANSWERS = [
  'Observa rigorosamente os preceitos normativos, conceituais e técnicos aplicáveis ao caso, respeitando as exceções previstas.',
  'Aplica a regra geral consolidada pelas bancas examinadoras com precisão técnica e coerência lógica.',
  'Distingue corretamente os requisitos essenciais das exceções legais ou gramaticais exigidas no enunciado.',
  'Articula o fundamento teórico com a interpretação sistemática exigida nas provas de alto nível.'
];

const WRONG_ANSWERS = [
  'Generaliza uma exceção específica como se fosse a regra absoluta aplicável a todas as situações.',
  'Inverte os conceitos fundamentais estabelecidos pela doutrina, pela norma vigente ou pela gramática.',
  'Desconsidera requisitos obrigatórios previstos expressamente na legislação ou na regra técnica.',
  'Confunde institutos distintos que possuem efeitos jurídicos ou lógicos opostos em prova.',
  'Adota interpretação restritiva incompatível com o entendimento pacificado das principais bancas.'
];

export function getEnrichedDisciplines() {
  return DISCIPLINES.map((disc) => {
    const topicNames = [
      `Fundamentos Essenciais (${disc.name})`,
      `Regras Principais e Estrutura (${disc.name})`,
      `Aprofundamento e Exceções (${disc.name})`,
      `Aplicação Prática e Casos (${disc.name})`,
      `Revisão Intensiva de Prova (${disc.name})`
    ];

    const stages = [0, 1, 2, 3, 4].map((idx) => {
      const existing = disc.stages[idx];
      const stageId = existing?.id || `${disc.id}-${idx + 1}`;
      const title = existing?.title || topicNames[idx];
      const subtitle = existing?.subtitle || `Tópico de alta incidência nos editais de concursos públicos.`;
      const difficulty = existing?.difficulty || (idx % 2 === 1 ? 'Difícil' : 'Médio');
      const summary = existing?.summary || {
        explicacaoCompleta: `Síntese conceitual e normativa de "${title}" na disciplina de ${disc.name}, reunindo os pontos mais cobrados pelas principais bancas examinadoras do país.`,
        exemploPratico: `Em questões objetivas de concurso, o examinador costuma testar a diferença entre a regra geral e as exceções de "${title}".`,
        explicacaoSimplificada: `Domine os conceitos centrais de "${title}", memorize as exceções clássicas e resolva questões comentadas para fixar.`,
        bizuBanca: `As bancas costumam trocar palavras-chave ("sempre", "nunca", "vedado", "obrigatório") para criar pegadinhas em "${title}".`
      };

      const questions = [];
      for (let q = 0; q < 20; q++) {
        const stemFn = STEM_TEMPLATES[q % STEM_TEMPLATES.length];
        const rightText = RIGHT_ANSWERS[q % RIGHT_ANSWERS.length];
        const distractors = [
          WRONG_ANSWERS[q % WRONG_ANSWERS.length],
          WRONG_ANSWERS[(q + 1) % WRONG_ANSWERS.length],
          WRONG_ANSWERS[(q + 2) % WRONG_ANSWERS.length],
          WRONG_ANSWERS[(q + 3) % WRONG_ANSWERS.length]
        ];
        const correctIdx = q % 5;
        const alternativas = [...distractors];
        alternativas.splice(correctIdx, 0, rightText);

        questions.push({
          id: `${stageId}-q${q + 1}`,
          enunciado: stemFn(disc.name, title),
          alternativas,
          correta: correctIdx,
          comentario: `Gabarito comentado Blindado Concursos (${disc.name} — Fase ${idx + 1}): a alternativa correta aplica com precisão a regra técnica e as exceções de "${title}".`
        });
      }

      return {
        id: stageId,
        number: idx + 1,
        title,
        subtitle,
        difficulty,
        summary,
        questionBank: questions
      };
    });

    return { ...disc, stages };
  });
}

export function drawStageQuestions(questionBank, count = 15) {
  const pool = [...questionBank];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}
