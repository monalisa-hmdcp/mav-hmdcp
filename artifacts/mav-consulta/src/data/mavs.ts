export interface Medication {
  id: number;
  nome: string;
  nomeGenerico: string;
  categoria: string;
  nivelRisco: "Alto" | "Muito Alto";
  riscoResumido: string;
  indicacoes: string;
  riscos: string;
  precaucoes: string;
  apresentacoes: string;
  antidoto: string | null;
}

export const mavData: Medication[] = [
  {
    id: 1,
    nome: "Heparina",
    nomeGenerico: "Heparina sódica",
    categoria: "Anticoagulantes",
    nivelRisco: "Muito Alto",
    riscoResumido: "Hemorragia grave; dose errada pode ser fatal",
    indicacoes: "Trombose venosa profunda, embolia pulmonar, síndrome coronariana aguda, anticoagulação em circulações extracorpóreas",
    riscos: "Hemorragia grave ou fatal, trombocitopenia induzida por heparina (HIT), hipercalemia, osteoporose com uso prolongado",
    precaucoes: "Monitorar TTPa. Nunca confundir com heparina de baixo peso molecular. Ter sulfato de protamina disponível como antídoto. Confirmar via de administração (SC x EV). Checar dose com segundo profissional.",
    apresentacoes: "5.000 UI/mL, 25.000 UI/5mL",
    antidoto: "Sulfato de Protamina"
  },
  {
    id: 2,
    nome: "Enoxaparina",
    nomeGenerico: "Enoxaparina sódica",
    categoria: "Anticoagulantes",
    nivelRisco: "Muito Alto",
    riscoResumido: "Hemorragia grave; ajuste renal obrigatório",
    indicacoes: "Profilaxia e tratamento de TVP, TEP, SCA",
    riscos: "Hemorragia grave, HIT (menor que heparina não-fracionada), hipercalemia",
    precaucoes: "Ajustar dose na insuficiência renal (ClCr < 30 mL/min). Monitorar anti-Xa em casos especiais (obesidade, gestação, IR). Não administrar EV.",
    apresentacoes: "20mg/0,2mL, 40mg/0,4mL, 60mg/0,6mL, 80mg/0,8mL, 100mg/1mL",
    antidoto: "Sulfato de Protamina (parcial)"
  },
  {
    id: 3,
    nome: "Varfarina",
    nomeGenerico: "Varfarina sódica",
    categoria: "Anticoagulantes",
    nivelRisco: "Muito Alto",
    riscoResumido: "INR instável; múltiplas interações medicamentosas e alimentares",
    indicacoes: "FA, próteses valvares, TVP/TEP recorrente, trombofilia",
    riscos: "Hemorragia grave, necrose cutânea, embriotoxicidade",
    precaucoes: "Monitorar INR regularmente. Alvo INR 2-3 (ou 2,5-3,5 para válvulas mecânicas). Orientar sobre interações com alimentos ricos em vitamina K e outros medicamentos. Checar lista de interações.",
    apresentacoes: "1mg, 2,5mg, 5mg comprimidos",
    antidoto: "Vitamina K1 (fitomenadiona), CCP (Complexo Protrombínico)"
  },
  {
    id: 4,
    nome: "Cloreto de Potássio (KCl)",
    nomeGenerico: "Cloreto de potássio",
    categoria: "Eletrólitos Concentrados",
    nivelRisco: "Muito Alto",
    riscoResumido: "Parada cardíaca por administração EV rápida ou em bolus",
    indicacoes: "Reposição de potássio em hipocalemia",
    riscos: "Parada cardíaca (fibrilação ventricular) se administrado em bolus EV, hipercalemia iatrogênica, flebite",
    precaucoes: "NUNCA administrar EV puro (bolus). Diluir sempre. Velocidade máxima: 20 mEq/h periférico, 40 mEq/h central com monitorização cardíaca. Concentração máxima periférica: 40 mEq/250mL. Armazenar separado de outros eletrólitos. Dupla checagem obrigatória.",
    apresentacoes: "19,1% (2 mEq/mL) - 10mL, 20mL",
    antidoto: null
  },
  {
    id: 5,
    nome: "NaCl Hipertônico",
    nomeGenerico: "Cloreto de sódio 20% ou 3%",
    categoria: "Eletrólitos Concentrados",
    nivelRisco: "Muito Alto",
    riscoResumido: "Desmielinização osmótica por correção sódica rápida demais",
    indicacoes: "Hiponatremia grave sintomática, hipertensão intracraniana",
    riscos: "Síndrome de desmielinização osmótica (mielinólise pontina central) se correção rápida, hipernatremia, edema pulmonar",
    precaucoes: "Correção máxima: 8-10 mEq/L em 24h (hiponatremia crônica). Monitorar sódio sérico a cada 2-4h. Nunca administrar NaCl 20% sem diluição. Usar via central para concentrações > 3%.",
    apresentacoes: "20% (frasco 10mL, 20mL), 3% (250mL, 500mL)",
    antidoto: null
  },
  {
    id: 6,
    nome: "Sulfato de Magnésio",
    nomeGenerico: "Sulfato de magnésio",
    categoria: "Eletrólitos Concentrados",
    nivelRisco: "Alto",
    riscoResumido: "Depressão respiratória e parada cardíaca em toxicidade",
    indicacoes: "Eclâmpsia/pré-eclâmpsia grave, torsades de pointes, hipomagnesemia grave, tocólise",
    riscos: "Depressão respiratória, parada cardíaca, hipotensão grave, depressão do sistema nervoso central",
    precaucoes: "Monitorar reflexo patelar, frequência respiratória e diurese. Ter gluconato de cálcio disponível como antídoto. Cuidado em insuficiência renal.",
    apresentacoes: "10% (1g/10mL), 50% (5g/10mL)",
    antidoto: "Gluconato de Cálcio 10%"
  },
  {
    id: 7,
    nome: "Insulina Regular",
    nomeGenerico: "Insulina humana regular",
    categoria: "Insulinas",
    nivelRisco: "Muito Alto",
    riscoResumido: "Hipoglicemia grave; erros de dose e tipo de insulina são frequentes",
    indicacoes: "Controle glicêmico hospitalar, cetoacidose diabética, bomba de insulina",
    riscos: "Hipoglicemia grave (risco de coma e morte), hipocalemia",
    precaucoes: "Nunca substituir tipos de insulina sem prescrição. Monitorar glicemia capilar. Checar dose com segundo profissional em bomba de infusão. Atenção a erros de unidade (U vs mL).",
    apresentacoes: "100 UI/mL - frasco 10mL, caneta",
    antidoto: "Glicose hipertônica EV, glucagon IM"
  },
  {
    id: 8,
    nome: "Insulina NPH",
    nomeGenerico: "Insulina isofana humana",
    categoria: "Insulinas",
    nivelRisco: "Muito Alto",
    riscoResumido: "Hipoglicemia noturna; não misturar com outros tipos sem orientação",
    indicacoes: "Controle glicêmico basal em DM1 e DM2",
    riscos: "Hipoglicemia grave (pico às 4-10h após aplicação), reações no local de injeção",
    precaucoes: "Aplicar SC, nunca EV. Homogeneizar o frasco por inversão antes de usar. Não agitar. Armazenar em geladeira (não congelar). Monitorar glicemia antes das refeições e ao deitar.",
    apresentacoes: "100 UI/mL - frasco 10mL, caneta",
    antidoto: "Glicose hipertônica EV, glucagon IM"
  },
  {
    id: 9,
    nome: "Morfina",
    nomeGenerico: "Cloridrato de morfina",
    categoria: "Opióides",
    nivelRisco: "Muito Alto",
    riscoResumido: "Depressão respiratória grave; dependência e risco de overdose",
    indicacoes: "Dor oncológica, IAM, edema agudo de pulmão, dor pós-operatória grave",
    riscos: "Depressão respiratória, apneia, hipotensão, bradicardia, dependência, íleo paralítico",
    precaucoes: "Ter naloxona disponível. Monitorar frequência respiratória e saturação O2. Ajustar dose em hepatópatas e nefropatas. Cuidado com sedação excessiva em idosos.",
    apresentacoes: "10mg/mL - ampola 1mL; comprimidos 10mg, 30mg",
    antidoto: "Naloxona"
  },
  {
    id: 10,
    nome: "Fentanil",
    nomeGenerico: "Citrato de fentanil",
    categoria: "Opióides",
    nivelRisco: "Muito Alto",
    riscoResumido: "50-100x mais potente que morfina; depressão respiratória severa",
    indicacoes: "Analgesia peri-operatória, sedoanalgesia em UTI, dor oncológica grave (adesivo)",
    riscos: "Depressão respiratória grave, rigidez torácica ('tórax em madeira'), hipotensão, bradicardia, dependência",
    precaucoes: "Ter naloxona disponível. Nunca confundir mcg com mg. Monitorar rigorosamente. Adesivo transdérmico: não cortar, não aquecer.",
    apresentacoes: "50 mcg/mL - ampola 2mL, 5mL, 10mL; adesivo 12, 25, 50, 75, 100 mcg/h",
    antidoto: "Naloxona"
  },
  {
    id: 11,
    nome: "Succinilcolina",
    nomeGenerico: "Cloreto de succinilcolina",
    categoria: "Bloqueadores Neuromusculares",
    nivelRisco: "Muito Alto",
    riscoResumido: "Paralisia total; apneia imediata; hipercalemia em situações específicas",
    indicacoes: "Intubação de sequência rápida (ISR)",
    riscos: "Apneia prolongada (deficiência de pseudocolinesterase), hipercalemia grave (queimados, grandes politraumatizados, doenças neuromusculares), hipertermia maligna, bradicardia",
    precaucoes: "Uso exclusivo por profissionais habilitados para via aérea. NUNCA usar em queimados, grandes politraumatizados ou doenças neuromusculares (risco de hipercalemia fatal). Contraindicado em hipertermia maligna conhecida.",
    apresentacoes: "50mg/mL - ampola 10mL (500mg)",
    antidoto: "Suporte ventilatório (não há antídoto farmacológico)"
  },
  {
    id: 12,
    nome: "Rocurônio",
    nomeGenerico: "Brometo de rocurônio",
    categoria: "Bloqueadores Neuromusculares",
    nivelRisco: "Muito Alto",
    riscoResumido: "Paralisia total e apneia; paciente consciente pode estar paralisado",
    indicacoes: "Intubação orotraqueal, facilitação de procedimentos, UTI",
    riscos: "Apneia, paralisia prolongada, consciência com paralisia (awareness), anafilaxia",
    precaucoes: "Uso exclusivo por profissionais habilitados para via aérea. Garantir sedação adequada ANTES de bloquear. Monitorar com estimulador de nervo. Sugammadex disponível como antagonista.",
    apresentacoes: "10mg/mL - ampola 5mL (50mg)",
    antidoto: "Sugammadex"
  },
  {
    id: 13,
    nome: "Amiodarona",
    nomeGenerico: "Cloridrato de amiodarona",
    categoria: "Antiarrítmicos",
    nivelRisco: "Muito Alto",
    riscoResumido: "Múltiplos efeitos adversos orgânicos; interações medicamentosas extensas",
    indicacoes: "FV/TV sem pulso (PCR), TSV refratária, FA com resposta ventricular rápida, TV com pulso",
    riscos: "Toxicidade pulmonar, hepática, tireoidiana (hipo/hipertireoidismo), fotossensibilidade, bradicardia, hipotensão, prolongamento do QT",
    precaucoes: "Preferir via central (periférica causa tromboflebite severa). Monitorar função tireoidiana, hepática e pulmonar em uso crônico. Meia-vida longa (40-55 dias). Múltiplas interações (varfarina, digoxina, estatinas).",
    apresentacoes: "50mg/mL - ampola 3mL (150mg); comprimido 100mg, 200mg",
    antidoto: null
  },
  {
    id: 14,
    nome: "Midazolam",
    nomeGenerico: "Cloridrato de midazolam",
    categoria: "Sedativos/Anestésicos",
    nivelRisco: "Alto",
    riscoResumido: "Depressão respiratória; amnésia; risco aumentado em idosos",
    indicacoes: "Sedação para procedimentos, pré-medicação anestésica, sedação em UTI, tratamento do estado de mal epiléptico",
    riscos: "Depressão respiratória, apneia, hipotensão, amnésia anterógrada, agitação paradoxal (especialmente em idosos)",
    precaucoes: "Ter flumazenil disponível. Titular a dose lentamente. Evitar em DPOC grave. Reduzir dose em idosos e hepatopatas. Monitorar saturação O2.",
    apresentacoes: "1mg/mL - ampola 5mL; 5mg/mL - ampola 3mL, 10mL",
    antidoto: "Flumazenil"
  },
  {
    id: 15,
    nome: "Propofol",
    nomeGenerico: "Propofol",
    categoria: "Sedativos/Anestésicos",
    nivelRisco: "Muito Alto",
    riscoResumido: "Síndrome da infusão do propofol; hipotensão grave; uso prolongado em UTI",
    indicacoes: "Indução e manutenção anestésica, sedação em UTI (curto prazo), sedação para procedimentos",
    riscos: "Síndrome da infusão do propofol (PRIS) — acidose metabólica, rabdomiólise, ICC, com uso > 48h em doses altas. Hipotensão grave, depressão respiratória, dor na injeção, hipertrigliceridemia",
    precaucoes: "Não usar > 4mg/kg/h por > 48h em UTI (PRIS). Monitorar triglicerídeos, CK, lactato. Técnica asséptica rigorosa (veículo lipídico — risco infeccioso). Descartar ampola aberta após 12h.",
    apresentacoes: "10mg/mL - ampola 20mL, frasco 50mL, 100mL",
    antidoto: null
  },
  {
    id: 16,
    nome: "Alteplase (rt-PA)",
    nomeGenerico: "Alteplase",
    categoria: "Trombolíticos",
    nivelRisco: "Muito Alto",
    riscoResumido: "Hemorragia intracraniana e sistêmica grave; janela terapêutica estreita",
    indicacoes: "AVC isquêmico agudo (até 4,5h), TEP maciço, IAM (quando angioplastia indisponível)",
    riscos: "Hemorragia intracraniana sintomática (HIS), hemorragia sistêmica grave, angioedema orolingual",
    precaucoes: "Verificar contraindicações rigorosamente (cirurgia recente, coagulopatia, AVC hemorrágico prévio, PA > 185/110). NÃO puncionar artérias não compressíveis por 24h após. NÃO usar anticoagulantes/antiplaquetários por 24h.",
    apresentacoes: "10mg/mL - frasco 5mg; frasco 20mg; frasco 50mg",
    antidoto: "Ácido tranexâmico, crioprecipitado (em hemorragia)"
  },
  {
    id: 17,
    nome: "Metotrexato",
    nomeGenerico: "Metotrexato",
    categoria: "Antineoplásicos",
    nivelRisco: "Muito Alto",
    riscoResumido: "Alta toxicidade; dose oncológica vs. reumatológica diferem 1000x",
    indicacoes: "Leucemia, linfomas, câncer de mama/pulmão (oncologia); artrite reumatoide, psoríase (dose baixa semanal)",
    riscos: "Mielossupressão grave, mucosite severa, nefrotoxicidade (altas doses), hepatotoxicidade, pneumonite, teratogenicidade",
    precaucoes: "ATENÇÃO: dose oncológica (g/m²) vs reumatológica (7,5-25mg/semana) diferem em 1.000x. NUNCA dar dose oncológica como reumatológica. Leucovorin (ácido folínico) obrigatório em altas doses (rescue). Hidratação e alcalinização da urina em altas doses.",
    apresentacoes: "2,5mg comp; 25mg/mL - ampola 2mL (50mg), 10mL (250mg)",
    antidoto: "Leucovorin (ácido folínico/folinato de cálcio)"
  },
  {
    id: 18,
    nome: "Vincristina",
    nomeGenerico: "Sulfato de vincristina",
    categoria: "Antineoplásicos",
    nivelRisco: "Muito Alto",
    riscoResumido: "NUNCA administrar intratecal — fatal. Apenas via EV.",
    indicacoes: "Leucemia, linfomas, sarcomas, tumor de Wilms",
    riscos: "Administração intratecal é FATAL. Neurotoxicidade periférica (neuropatia), obstipação intensa, SIADH, mielossupressão (menor que outros)",
    precaucoes: "NUNCA ADMINISTRAR VIA INTRATECAL. Embalar com aviso destacado 'PARA USO ENDOVENOSO APENAS — FATAL SE ADMINISTRADO INTRATECALMENTE'. Velocidade de infusão lenta. Monitorar neuropatia.",
    apresentacoes: "1mg/mL - ampola 1mL, 2mL, 5mL",
    antidoto: null
  },
  {
    id: 19,
    nome: "Digoxina",
    nomeGenerico: "Digoxina",
    categoria: "Antiarrítmicos",
    nivelRisco: "Alto",
    riscoResumido: "Margem terapêutica estreita; toxicidade com sintomas inespecíficos",
    indicacoes: "Insuficiência cardíaca com fração de ejeção reduzida, FA com controle de frequência",
    riscos: "Toxicidade digitálica (anorexia, náuseas, visão amarelada/halos, arritmias graves incluindo bloqueio AV e fibrilação ventricular), hipocalemia potencializa toxicidade",
    precaucoes: "Monitorar nível sérico (alvo 0,5-0,9 ng/mL para IC). Ajustar dose em IR. Manter potássio normal (hipocalemia aumenta toxicidade). Interações: amiodarona, verapamil, quinidina aumentam nível sérico.",
    apresentacoes: "0,25mg comp; 0,25mg/mL - ampola 2mL",
    antidoto: "Anticorpos antidigoxina (Digibind/DigiFab)"
  },
  {
    id: 20,
    nome: "Nitroprussiato de Sódio",
    nomeGenerico: "Nitroprussiato de sódio",
    categoria: "Outros",
    nivelRisco: "Muito Alto",
    riscoResumido: "Toxicidade por cianeto; hipotensão severa; proteger da luz",
    indicacoes: "Crise hipertensiva grave, IC refratária, hipotensão controlada em cirurgia",
    riscos: "Toxicidade por cianeto (especialmente uso prolongado ou altas doses, e em hepáticos), hipotensão grave, toxicidade por tiocianato",
    precaucoes: "PROTEGER DA LUZ (envolver equipo e frasco com papel alumínio). Dose máxima: 10 mcg/kg/min. Tempo máximo: 72h. Monitorar sinais de toxicidade por cianeto (acidose metabólica, taquicardia reflexa, confusão). Usar com bomba de infusão.",
    apresentacoes: "50mg - frasco-ampola",
    antidoto: "Hidroxicobalamina, tiossulfato de sódio"
  },
  {
    id: 21,
    nome: "Cloreto de Cálcio",
    nomeGenerico: "Cloreto de cálcio",
    categoria: "Eletrólitos Concentrados",
    nivelRisco: "Alto",
    riscoResumido: "Necrose tecidual grave por extravasamento; via EV apenas central",
    indicacoes: "Hipocalcemia grave sintomática, hipercalemia com alteração cardíaca, intoxicação por bloqueadores de canal de cálcio",
    riscos: "Necrose tecidual grave por extravasamento, bradicardia, arritmias, hipercalcemia",
    precaucoes: "Preferir via central (necrose grave por extravasamento em periférica). Administrar lentamente (máx 100mg/min). Monitorar ECG. Não misturar com bicarbonato (precipita).",
    apresentacoes: "10% (100mg/mL) - ampola 10mL",
    antidoto: null
  },
  {
    id: 22,
    nome: "Ketamina",
    nomeGenerico: "Cloridrato de ketamina",
    categoria: "Sedativos/Anestésicos",
    nivelRisco: "Alto",
    riscoResumido: "Fenômenos dissociativos; hipertensão; secreções aumentadas",
    indicacoes: "Sedação e analgesia para procedimentos, indução anestésica em pacientes hipovolêmicos/instáveis, broncoespasmo grave",
    riscos: "Fenômenos dissociativos/alucinações (especialmente adultos), hipertensão, taquicardia, hipersecreção, laringoespasmo (raro)",
    precaucoes: "Uso criterioso em hipertensão severa, coronariopatia, e hipertensão intracraniana. Associar benzodiazepínico para reduzir fenômenos dissociativos em adultos. Ter atropina disponível para secreções.",
    apresentacoes: "10mg/mL - ampola 20mL (200mg); 50mg/mL - ampola 10mL (500mg)",
    antidoto: null
  }
];