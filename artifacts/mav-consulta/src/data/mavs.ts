export interface MavItem {
  id: number;
  nomeExibicao: string;
  nomeISMP: string;
  apresentacao: string;
  sublista: "A" | "B";
  classeNumero?: number;
  classeNome: string;
  subgrupo?: string;
  observacao?: string;
  dualClassificacao?: string;
  grupoFarmacologico: string;
  riscos?: string;
  monitoramento?: string;
  antidoto?: string;
  fontes?: string;
}

export const mavData: MavItem[] = [
  // ── SUBLISTA A ─────────────────────────────────────────────────────────────

  // Classe 1 — Agonistas adrenérgicos endovenosos
  {
    id: 1, nomeExibicao: "Epinefrina (adrenalina)", nomeISMP: "EPINEfrina (adrenalina)",
    apresentacao: "1 mg/mL solução injetável — ampola 1 mL",
    sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Hipertensão grave, Fibrilação, Edema pulmonar",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina",
    antidoto: "Sem antídoto específico. Hipertensão grave: fentolamina IV (alfa-bloqueador)",
  },
  {
    id: 2, nomeExibicao: "Norepinefrina (noradrenalina)", nomeISMP: "NOREPInefrina (noradrenalina)",
    apresentacao: "2 mg/mL solução injetável — ampola 4 mL",
    sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Arritmia, Bradicardia, Hipotensão, Distúrbio eletrolítico",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina",
    antidoto: "Sem antídoto específico. Hipertensão grave: fentolamina IV",
  },
  {
    id: 3, nomeExibicao: "Dopamina", nomeISMP: "DOPAmina, cloridrato",
    apresentacao: "5 mg/mL solução injetável — ampola 10 mL",
    sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Arritmia, Hipertensão grave",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina",
    antidoto: "Sem antídoto específico. Hipertensão grave: fentolamina IV",
  },
  {
    id: 4, nomeExibicao: "Dobutamina", nomeISMP: "DOBUTAmina, cloridrato",
    apresentacao: "12,5 mg/mL solução injetável — ampola 20 mL",
    sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Hipertensão, Arritmia",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina",
    antidoto: "Sem antídoto específico — suspender infusão e medidas de suporte",
  },
  {
    id: 5, nomeExibicao: "Etilfefrina", nomeISMP: "ETILEfrina 10 mg/mL",
    apresentacao: "10 mg/mL solução injetável — ampola 1 mL",
    sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Convulsões, AVC, edema pulmonar, hipertensão ou hipotensão profunda, isquemia ou infarto do miocárdio, disritmias, acidose e hipocalemia",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca",
    antidoto: "Sem antídoto específico. Hipertensão grave: fentolamina IV",
  },
  {
    id: 6, nomeExibicao: "Efedrina", nomeISMP: "EFEDrina",
    apresentacao: "50 mg/mL solução injetável — ampola 1 mL",
    sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Hipotensão",
    monitoramento: "Monitorar pressão arterial, pulso, frequência cardíaca",
    antidoto: "Sem antídoto específico — medidas de suporte hemodinâmico",
  },
  {
    id: 7, nomeExibicao: "Metaraminol", nomeISMP: "METAraminol",
    apresentacao: "10 mg/mL solução injetável — ampola 1 mL",
    sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Hipertensão, Arritmia cardíaca",
    monitoramento: "Monitorar ECG, pressão arterial, função cardíaca, frequência cardíaca, pressão capilar pulmonar, pressão venosa central e sinais e sintomas de extravasamento",
    antidoto: "Sem antídoto específico. Hipertensão grave: fentolamina IV",
  },

  // Classe 2 — Água estéril
  {
    id: 8, nomeExibicao: "Água para injeção 500 mL", nomeISMP: "Água para injeção",
    apresentacao: "500 mL",
    sublista: "A", classeNumero: 2, classeNome: "Água estéril para injeção, inalação e irrigação em embalagens ≥ 100 mL",
    grupoFarmacologico: "ÁGUA PARA INJEÇÃO",
    riscos: "Hemólise, Intoxicação hídrica e desordens eletrolíticas hipotônicas",
    monitoramento: "Controlar os níveis séricos de sódio",
    antidoto: "Sem antídoto específico — correção lenta da hiponatremia com NaCl 0,9% ou hipertônico conforme protocolo",
  },

  // Classe 3 — Analgésicos opioides
  {
    id: 9, nomeExibicao: "Alfentanila", nomeISMP: "ALFEntanila",
    apresentacao: "0,544 mg/mL solução injetável intravenosa — ampola 5 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Depressão respiratória levando a apneia, hipóxia, bradicardia, lesão pulmonar aguda",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — repetir a cada 2–3 min se necessário",
  },
  {
    id: 10, nomeExibicao: "Fentanila (epidural, IV e IM)", nomeISMP: "FENTanila",
    apresentacao: "50 mcg/mL solução injetável epidural, IV e IM — ampola 2 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Hipotensão grave, Depressão Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — repetir a cada 2–3 min se necessário",
  },
  {
    id: 11, nomeExibicao: "Fentanila (IV e IM)", nomeISMP: "FENTanila",
    apresentacao: "50 mcg/mL solução injetável IV e IM — ampola 10 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Hipotensão grave, Depressão Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — repetir a cada 2–3 min se necessário",
  },
  {
    id: 12, nomeExibicao: "Morfina intratecal/epidural s.c.", nomeISMP: "MORFina",
    apresentacao: "0,2 mg/mL solução injetável intratecal e epidural sem conservante — ampola 1 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Mioclonia (Espasmos), Bradicardia e hipotensão, Depressão respiratória, Convulsões, Lesão Pulmonar Aguda",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — repetir a cada 2–3 min se necessário",
  },
  {
    id: 13, nomeExibicao: "Morfina", nomeISMP: "MORFina",
    apresentacao: "10 mg/mL solução injetável — ampola 1 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Mioclonia (Espasmos), Bradicardia e hipotensão, Depressão respiratória, Convulsões, Lesão Pulmonar Aguda",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — repetir a cada 2–3 min se necessário",
  },
  {
    id: 14, nomeExibicao: "Nalbufina", nomeISMP: "NALBufina",
    apresentacao: "10 mg/mL solução injetável — ampola 1 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Bradicardia, Hipotensão, Rebaixamento do nível de consciência, Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM (ação parcial — nalbufina é agonista-antagonista)",
  },
  {
    id: 15, nomeExibicao: "Petidina (meperidina)", nomeISMP: "PETIdina (Meperidina)",
    apresentacao: "50 mg/mL solução injetável — ampola 2 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Depressão respiratória, Hipotensão, Convulsões, Neurotoxicidade por acúmulo de normeperidina (tremores, mioclonia multifocal), Síndrome serotoninérgica (em associação com IMAOs ou serotonérgicos)",
    monitoramento: "Monitorar pressão arterial, frequência respiratória, nível de consciência e saturação de oxigênio durante e após administração. Monitorar sinais de neurotoxicidade (tremores, mioclonias, agitação, convulsões). Avaliar função renal. Ter naloxona disponível.",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — repetir a cada 2–3 min se necessário. Atenção: naloxona não reverte neurotoxicidade por normeperidina",
    fontes: "Bula ANVISA (Dolosal®); ISMP Brasil — Lista de MAV 2023; Gillman P. Br J Anaesth. 2005;95(4):434-441; Kaiko RF et al. Ann Neurol. 1983;13(2):180-185",
  },
  {
    id: 16, nomeExibicao: "Remifentanila", nomeISMP: "REMIfentanila",
    apresentacao: "2 mg pó liofílico para solução injetável — frasco ampola",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Bradicardia, Hipotensão, Rebaixamento do nível de consciência, Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — repetir a cada 2–3 min se necessário",
  },
  {
    id: 17, nomeExibicao: "Tramadol", nomeISMP: "TRAMadol",
    apresentacao: "100 mg solução injetável — ampola 2 mL",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Depressão respiratória, Hipotensão Grave e Síndrome serotoninérgica",
    monitoramento: "Monitorar frequência cardíaca",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM (ação parcial sobre o componente opioide). Síndrome serotoninérgica: ciproeptadina",
  },
  {
    id: 18, nomeExibicao: "Metadona 10 mg", nomeISMP: "METAdona",
    apresentacao: "10 mg comprimido",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Hipotensão, Bradicardia e Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — doses repetidas ou infusão contínua devido à meia-vida prolongada da metadona",
  },
  {
    id: 19, nomeExibicao: "Metadona 5 mg", nomeISMP: "METAdona",
    apresentacao: "5 mg comprimido",
    sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    grupoFarmacologico: "OPIOIDES",
    riscos: "Hipotensão, Bradicardia e Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração",
    antidoto: "NALOxona (Naloxona) 0,4 mg IV ou IM — doses repetidas ou infusão contínua devido à meia-vida prolongada da metadona",
  },

  // Classe 4 — Anestésicos gerais
  {
    id: 20, nomeExibicao: "Propofol", nomeISMP: "PROPOfol",
    apresentacao: "10 mg/mL emulsão injetável — ampola 20 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Hipotensão, parada respiratória e depressão cardiorrespiratória",
    monitoramento: "Frequência cardiorrespiratória; pressão arterial, triglicerídeos séricos",
    antidoto: "Sem antídoto específico — suporte ventilatório e hemodinâmico",
  },
  {
    id: 21, nomeExibicao: "Escetamina (ampola 2 mL)", nomeISMP: "ESCEtamina",
    apresentacao: "50 mg/mL solução injetável — ampola 2 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    dualClassificacao: "Também classificada em: Classe 16 — Sedativos de uso oral de ação mínima ou moderada para crianças",
    riscos: "Elevação da pressão arterial e da frequência cardíaca, hipotensão, bradicardia, apneia, obstrução das vias respiratórias",
    monitoramento: "Monitorar sinais vitais durante a administração",
    antidoto: "Sem antídoto específico. Agitação/emergência dissociativa: benzodiazepínico (midazolam)",
  },
  {
    id: 22, nomeExibicao: "Escetamina (frasco 10 mL)", nomeISMP: "ESCEtamina",
    apresentacao: "50 mg/mL solução injetável — frasco ampola 10 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    dualClassificacao: "Também classificada em: Classe 16 — Sedativos de uso oral de ação mínima ou moderada para crianças",
    riscos: "Elevação da pressão arterial e da frequência cardíaca, hipotensão, bradicardia, apneia, obstrução das vias respiratórias",
    monitoramento: "Monitorar sinais vitais durante a administração",
    antidoto: "Sem antídoto específico. Agitação/emergência dissociativa: benzodiazepínico (midazolam)",
  },
  {
    id: 23, nomeExibicao: "Etomidato", nomeISMP: "ETOMIdato",
    apresentacao: "2 mg/mL solução injetável — ampola 10 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Hiperventilação, Hipoventilação, apneia, laringoespasmo, hipertensão, hipotensão, taquicardia, bradicardia",
    monitoramento: "Monitorização cardíaca e pressão arterial",
    antidoto: "Sem antídoto específico — suporte ventilatório",
  },
  {
    id: 24, nomeExibicao: "Lidocaína 2% (ampola 5 mL)", nomeISMP: "LIDOcaína 2%",
    apresentacao: "20 mg/mL (2%) solução injetável — ampola 5 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    observacao: "Dupla classificação clínica: anestésico local e antiarrítmico",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave (Toxicidade Sistêmica — LAST)",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST. Bolus 1,5 mL/kg em 1 min, seguido de infusão 0,25 mL/kg/min",
  },
  {
    id: 25, nomeExibicao: "Lidocaína 2% (frasco 20 mL)", nomeISMP: "LIDOcaína 2%",
    apresentacao: "20 mg/mL (2%) solução injetável — frasco ampola 20 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    observacao: "Dupla classificação clínica: anestésico local e antiarrítmico",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave (Toxicidade Sistêmica — LAST)",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST. Bolus 1,5 mL/kg em 1 min, seguido de infusão 0,25 mL/kg/min",
  },
  {
    id: 26, nomeExibicao: "Lidocaína 2% + Epinefrina", nomeISMP: "LIDOcaína 2% + EPINEfrina",
    apresentacao: "20 mg/mL (2%) + 0,005 mg/mL solução injetável — ampola 20 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave (Toxicidade Sistêmica — LAST)",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST",
  },
  {
    id: 27, nomeExibicao: "Lidocaína 10% aerossol", nomeISMP: "LIDOcaína 10%",
    apresentacao: "100 mg/mL (10%) solução aerossol — frasco 50 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave (LAST) — risco aumentado em mucosas extensas",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST",
  },
  {
    id: 28, nomeExibicao: "Sevoflurano (frasco 100 mL)", nomeISMP: "SEVOflurano",
    apresentacao: "1 mL/mL solução inalatória — frasco 100 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Depressão respiratória, hipotensão grave, hipertermia maligna, apneia grave",
    monitoramento: "Monitorar pressão arterial, temperatura, frequência e ritmo cardíacos, saturação de oxigênio",
    antidoto: "Hipertermia Maligna: Dantroleno sódico 2,5 mg/kg IV em bolus — repetir até 10 mg/kg",
  },
  {
    id: 29, nomeExibicao: "Sevoflurano (frasco 250 mL)", nomeISMP: "SEVOflurano",
    apresentacao: "1 mL/mL solução inalatória — frasco 250 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Depressão respiratória, hipotensão grave, hipertermia maligna, apneia grave",
    monitoramento: "Monitorar pressão arterial, temperatura, frequência e ritmo cardíacos, saturação de oxigênio",
    antidoto: "Hipertermia Maligna: Dantroleno sódico 2,5 mg/kg IV em bolus — repetir até 10 mg/kg",
  },
  {
    id: 30, nomeExibicao: "Isoflurano", nomeISMP: "ISOFlurano",
    apresentacao: "1 mL/mL solução inalatória — frasco 240 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Depressão respiratória, Hipotensão, Hipertermia Maligna, Arritmia cardíaca, Hepatotoxicidade, Náusea e vômito pós-operatórios",
    monitoramento: "Monitorar pressão arterial, temperatura corporal, frequência cardíaca, saturação de oxigênio e ETCO₂ durante toda a administração. Monitorar sinais precoces de hipertermia maligna (rigidez muscular, taquicardia inexplicável, hipertermia). Uso exclusivo com sistema de scavenging.",
    antidoto: "Hipertermia Maligna: Dantroleno sódico 2,5 mg/kg IV em bolus — repetir até 10 mg/kg",
    fontes: "Bula ANVISA (Forane®); Stachnik JM. Am J Health Syst Pharm. 2006;63(7):623-634; ISMP Brasil — Lista de MAV 2023",
  },
  {
    id: 31, nomeExibicao: "Levobupivacaína 0,5%", nomeISMP: "LEVObupivacaína 0,5%",
    apresentacao: "5 mg/mL (0,5%) solução injetável — frasco ampola 20 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Arritmia, risco cardiovascular (Toxicidade Sistêmica — LAST)",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST. Bolus 1,5 mL/kg em 1 min, seguido de infusão 0,25 mL/kg/min",
  },
  {
    id: 32, nomeExibicao: "Levobupivacaína 0,5% + Epinefrina", nomeISMP: "LEVObupivacaína 0,5% + EPINEfrina",
    apresentacao: "5 mg/mL (0,5%) + 0,005 mg/mL solução injetável — frasco ampola 20 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Arritmia, risco cardiovascular (Toxicidade Sistêmica — LAST)",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST",
  },
  {
    id: 33, nomeExibicao: "Bupivacaína 0,5%", nomeISMP: "BUPIvacaína 0,5%",
    apresentacao: "5 mg/mL (0,5%) solução injetável — frasco ampola 20 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Toxicidade Sistêmica do Anestésico Local (LAST): convulsões, arritmia grave, Parada Cardíaca, Depressão respiratória. Bloqueio espinhal alto (via intratecal)",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca e nível de consciência durante e após administração. Monitorar sinais de LAST (zumbido, gosto metálico, agitação, convulsões, arritmias). Ter emulsão lipídica 20% (Intralipid®) imediatamente disponível.",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST. Bolus 1,5 mL/kg em 1 min, seguido de infusão 0,25 mL/kg/min",
    fontes: "Bula ANVISA (Neocaína®); Neal JM et al. Reg Anesth Pain Med. 2018;43(2):113-123 (ASRA 3ª Diretriz LAST); ISMP Brasil — Lista de MAV 2023",
  },
  {
    id: 34, nomeExibicao: "Bupivacaína 0,5% + Glicose 8% (intratecal)", nomeISMP: "BUPIvacaína 0,5% + Glicose 8% (intratecal)",
    apresentacao: "5 mg/mL (0,5%) + 80 mg/mL (8%) solução injetável intratecal — ampola 4 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Toxicidade Sistêmica do Anestésico Local (LAST): convulsões, arritmia grave, Parada Cardíaca. Bloqueio espinhal alto, Hipotensão materna grave com risco de sofrimento fetal",
    monitoramento: "Monitorar pressão arterial materna, frequência cardíaca, nível de consciência e nível sensorial do bloqueio após administração. Monitorar frequência cardíaca fetal (BCF). Ter emulsão lipídica 20% disponível. Monitorar saturação de oxigênio.",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST",
    fontes: "Bula ANVISA (Neocaína® Hiperbárica); Neal JM et al. Reg Anesth Pain Med. 2018;43(2):113-123; ISMP Brasil — Lista de MAV 2023",
  },
  {
    id: 35, nomeExibicao: "Bupivacaína 0,5% + Epinefrina", nomeISMP: "BUPIvacaína 0,5% + Epinefrina",
    apresentacao: "5 mg/mL (0,5%) + 0,005 mg/mL solução injetável — frasco ampola 20 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    riscos: "Toxicidade Sistêmica do Anestésico Local (LAST): convulsões, arritmia grave, Parada Cardíaca. Hipertensão grave por epinefrina em absorção sistêmica acidental. Isquemia tecidual",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, ECG e nível de consciência durante e após administração. Monitorar local de injeção (perfusão periférica). Monitorar sinais de LAST. Ter emulsão lipídica 20% disponível.",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST",
    fontes: "Bula ANVISA (Neocaína® com Vasoconstritor); Neal JM et al. Reg Anesth Pain Med. 2018;43(2):113-123; ISMP Brasil — Lista de MAV 2023",
  },
  {
    id: 36, nomeExibicao: "Bupivacaína 0,5% isobárica (intratecal)", nomeISMP: "BUPIvacaína 0,5% isobárica (intratecal)",
    apresentacao: "5 mg/mL (0,5%) solução injetável intratecal isobárica — ampola 4 mL",
    sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    grupoFarmacologico: "ANESTÉSICOS GERAIS, INALATÓRIOS E ENDOVENOSOS",
    dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Toxicidade Sistêmica do Anestésico Local (LAST): convulsões, arritmia grave, Parada Cardíaca. Bloqueio espinhal alto, Hipotensão materna grave com risco de sofrimento fetal",
    monitoramento: "Monitorar pressão arterial materna, frequência cardíaca, nível de consciência e nível sensorial do bloqueio após administração. Monitorar frequência cardíaca fetal (BCF). Ter emulsão lipídica 20% disponível. Monitorar saturação de oxigênio.",
    antidoto: "LAST: Emulsão Lipídica 20% (Intralipid®) IV — Protocolo ASRA LAST",
    fontes: "Bula ANVISA (Neocaína® Isobárica); Neal JM et al. Reg Anesth Pain Med. 2018;43(2):113-123; ISMP Brasil — Lista de MAV 2023",
  },

  // Classe 5 — Antagonistas adrenérgicos EV
  {
    id: 37, nomeExibicao: "Metoprolol", nomeISMP: "METOprolol",
    apresentacao: "1 mg/mL solução injetável — ampola 5 mL",
    sublista: "A", classeNumero: 5, classeNome: "Antagonistas adrenérgicos endovenosos",
    grupoFarmacologico: "BETA BLOQUEADOR",
    riscos: "Bradicardia, Hipotensão, insuficiência renal",
    monitoramento: "Monitorar frequência cardíaca, pressão arterial",
    antidoto: "Glucagon IV 3–10 mg (para bradicardia/bloqueio). Atropina 0,5–1 mg IV. Marcapasso externo se refratário",
  },

  // Classe 6 — Antiarrítmicos EV
  {
    id: 38, nomeExibicao: "Amiodarona", nomeISMP: "AmioDARONA",
    apresentacao: "50 mg/mL solução injetável intravenosa — ampola 3 mL",
    sublista: "A", classeNumero: 6, classeNome: "Antiarrítmicos endovenosos",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Arritmias, Bradicardia, Hipotensão, Toxicidade hepática e pulmonar",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória",
    antidoto: "Sem antídoto específico — suporte hemodinâmico. Bradicardia grave: atropina, marcapasso",
  },
  {
    id: 39, nomeExibicao: "Esmolol", nomeISMP: "EsMOLol",
    apresentacao: "10 mg/mL solução injetável — frasco ampola 10 mL",
    sublista: "A", classeNumero: 6, classeNome: "Antiarrítmicos endovenosos",
    grupoFarmacologico: "ANTIARRÍTMICOS",
    riscos: "Hipotensão, bradicardia, tontura, perda de consciência, insuficiência cardíaca grave, broncoespasmo",
    monitoramento: "Pressão arterial, frequência cardíaca e respiratória, nível de potássio sérico",
    antidoto: "Glucagon IV 3–10 mg. Atropina 0,5–1 mg IV. Suspender infusão (meia-vida ~9 min)",
  },

  // Classe 8 — Antitrombóticos
  {
    id: 40, nomeExibicao: "Heparina sódica SC (0,25 mL)", nomeISMP: "HEParina sódica",
    apresentacao: "5.000 UI/0,25 mL solução injetável subcutânea — ampola 0,25 mL",
    sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    grupoFarmacologico: "ANTICOAGULANTES",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Infusão contínua exclusivamente em Terapia Intensiva. Monitorar exames: hemoglobina e plaquetas. Infusão Contínua: realizar monitoramento de TTPA",
    antidoto: "Sulfato de protamina IV: 1 mg por cada 100 UI de heparina administrada (máx. 50 mg por dose)",
  },
  {
    id: 41, nomeExibicao: "Heparina sódica EV (frasco 5 mL)", nomeISMP: "HEParina sódica",
    apresentacao: "5.000 UI/mL solução injetável intravenosa — frasco ampola 5 mL",
    sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    grupoFarmacologico: "ANTICOAGULANTES",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Infusão contínua exclusivamente em Terapia Intensiva. Monitorar exames: hemoglobina e plaquetas. Infusão Contínua: realizar monitoramento de TTPA",
    antidoto: "Sulfato de protamina IV: 1 mg por cada 100 UI de heparina administrada (máx. 50 mg por dose)",
  },
  {
    id: 42, nomeExibicao: "Enoxaparina 40 mg", nomeISMP: "ENOXAparina sódica",
    apresentacao: "40 mg solução injetável subcutânea — seringa 0,4 mL",
    sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    grupoFarmacologico: "ANTICOAGULANTES",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: hemoglobina e plaquetas",
    antidoto: "Sulfato de protamina IV: 1 mg por cada 1 mg de enoxaparina (neutralização parcial ~60% da atividade anti-Xa)",
  },
  {
    id: 43, nomeExibicao: "Enoxaparina 60 mg", nomeISMP: "ENOXAparina sódica",
    apresentacao: "60 mg solução injetável subcutânea — seringa 0,6 mL",
    sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    grupoFarmacologico: "ANTICOAGULANTES",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: hemoglobina e plaquetas",
    antidoto: "Sulfato de protamina IV: 1 mg por cada 1 mg de enoxaparina (neutralização parcial ~60% da atividade anti-Xa)",
  },
  {
    id: 44, nomeExibicao: "Enoxaparina 80 mg", nomeISMP: "ENOXAparina sódica",
    apresentacao: "80 mg solução injetável subcutânea — seringa 0,8 mL",
    sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    grupoFarmacologico: "ANTICOAGULANTES",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: hemoglobina e plaquetas",
    antidoto: "Sulfato de protamina IV: 1 mg por cada 1 mg de enoxaparina (neutralização parcial ~60% da atividade anti-Xa)",
  },
  {
    id: 45, nomeExibicao: "Varfarina 5 mg", nomeISMP: "VARFarina",
    apresentacao: "5 mg comprimido",
    sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    grupoFarmacologico: "ANTICOAGULANTES",
    riscos: "Hemorragia, intoxicação cumarínica",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: INR, hemoglobina e plaquetas",
    antidoto: "Vitamina K IV 10 mg (reversão em 6–12 h) + Concentrado de Complexo Protrombínico (CCP) para reversão urgente. INR alvo definido conforme protocolo",
  },
  {
    id: 46, nomeExibicao: "Clopidogrel 75 mg", nomeISMP: "CLOpidogrel 75 mg",
    apresentacao: "75 mg comprimido",
    sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    grupoFarmacologico: "ANTICOAGULANTES",
    observacao: "Antiagregante plaquetário — mantido na classe antitrombótica",
    riscos: "Hemorragia grave (gastrointestinal, intracraniana, pós-operatória), Sangramento aumentado em procedimentos invasivos. Interação com AAS e anticoagulantes potencializa risco hemorrágico",
    monitoramento: "Monitorar sinais de sangramento (hematêmese, melena, hematúria, equimoses extensas, sangramento em sítio de punção). Monitorar hemoglobina e plaquetas. Suspender 5–7 dias antes de procedimentos cirúrgicos eletivos conforme protocolo.",
    antidoto: "Transfusão de plaquetas em sangramento grave. Sem antídoto farmacológico específico",
    fontes: "Bula ANVISA (Plavix®); ISMP Brasil — Lista de MAV 2023; Berger PB et al. Circulation. 2010;121(23):2575-2583",
  },

  // Classe 9 — Bloqueadores neuromusculares
  {
    id: 47, nomeExibicao: "Atracúrio, besilato", nomeISMP: "ATRAcúrio, besilato",
    apresentacao: "10 mg/mL solução injetável intravenosa — ampola 2,5 mL",
    sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    grupoFarmacologico: "BLOQUEADORES NEUROMUSCULARES",
    riscos: "Parada respiratória, apneia prolongada e colapso cardiovascular",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória",
    antidoto: "Neostigmina 0,05 mg/kg IV + Atropina 0,02 mg/kg IV (para reversão de bloqueio residual)",
  },
  {
    id: 48, nomeExibicao: "Cisatracúrio, besilato", nomeISMP: "CISAtracúrio, besilato",
    apresentacao: "2 mg/mL solução injetável — ampola 5 mL",
    sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    grupoFarmacologico: "BLOQUEADORES NEUROMUSCULARES",
    riscos: "Parada Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória",
    antidoto: "Neostigmina 0,05 mg/kg IV + Atropina 0,02 mg/kg IV (para reversão de bloqueio residual)",
  },
  {
    id: 49, nomeExibicao: "Rocurônio, brometo", nomeISMP: "ROCUrônio, brometo",
    apresentacao: "10 mg/mL solução injetável — frasco ampola 5 mL",
    sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    grupoFarmacologico: "BLOQUEADORES NEUROMUSCULARES",
    riscos: "Taquicardia, hipotensão e broncoespasmo",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória",
    antidoto: "Sugamadex 16 mg/kg IV (bloqueio profundo/imediato) ou 4 mg/kg (bloqueio moderado)",
  },
  {
    id: 50, nomeExibicao: "Pancurônio, brometo", nomeISMP: "PANcurônio, brometo",
    apresentacao: "2 mg/mL solução injetável — ampola 2 mL",
    sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    grupoFarmacologico: "BLOQUEADORES NEUROMUSCULARES",
    riscos: "Parada Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória",
    antidoto: "Neostigmina 0,05 mg/kg IV + Atropina 0,02 mg/kg IV (para reversão de bloqueio residual)",
  },
  {
    id: 51, nomeExibicao: "Suxametônio, cloreto", nomeISMP: "SUXAmetônio, cloreto",
    apresentacao: "100 mg pó liofílico para solução injetável — frasco ampola",
    sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    grupoFarmacologico: "BLOQUEADORES NEUROMUSCULARES",
    riscos: "Parada Respiratória, Bradicardia, Mialgia, Hipercalemia, Hipertermia Maligna",
    monitoramento: "Monitorar temperatura corporal. Monitorar pressão arterial, frequências cardíaca e respiratória",
    antidoto: "Sem antídoto específico — suporte ventilatório. Hipertermia Maligna: Dantroleno sódico 2,5 mg/kg IV",
  },

  // Classe 10 — NaCl hipertônico
  {
    id: 52, nomeExibicao: "Cloreto de sódio 20%", nomeISMP: "Cloreto de sódio 20%",
    apresentacao: "20% solução injetável — ampola 10 mL",
    sublista: "A", classeNumero: 10, classeNome: "Cloreto de sódio hipertônico injetável > 0,9%",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Hipernatremia, taquicardia, hipotensão, falência renal e edema pulmonar",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais",
    antidoto: "Sem antídoto específico — correção gradual com soluções hipotônicas conforme natremia (máx. redução de 0,5 mEq/L/h)",
  },

  // Classe 11 — Glicose hipertônica
  {
    id: 53, nomeExibicao: "Glicose 50%", nomeISMP: "Glicose 50%",
    apresentacao: "50% solução injetável — ampola 10 mL",
    sublista: "A", classeNumero: 11, classeNome: "Glicose hipertônica ≥ 20%",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Hiperglicemia, Hipocalemia, Edema Pulmonar, Perda de Consciência",
    monitoramento: "Assegurar o controle glicêmico",
    antidoto: "Hiperglicemia grave: insulina regular IV conforme protocolo. Hipocalemia: reposição de cloreto de potássio",
  },

  // Classe 12 — Inotrópicos EV
  {
    id: 54, nomeExibicao: "Deslanosídeo", nomeISMP: "DesLANOsídeo",
    apresentacao: "0,2 mg/mL solução injetável — ampola 2 mL",
    sublista: "A", classeNumero: 12, classeNome: "Inotrópicos endovenosos",
    grupoFarmacologico: "ANTIARRÍTMICOS",
    riscos: "Intoxicação digitálica: arritmia cardíaca, anorexia, náusea, vômitos, visão embaçada e desorientação",
    monitoramento: "Monitorar frequência cardíaca",
    antidoto: "Fragmentos Fab anti-digoxina (DigiFab®) IV — indicado em intoxicação grave com arritmia ameaçadora à vida",
  },
  {
    id: 55, nomeExibicao: "Milrinona, lactato", nomeISMP: "MILRInona, lactato",
    apresentacao: "1 mg/mL solução injetável — ampola 10 mL",
    sublista: "A", classeNumero: 12, classeNome: "Inotrópicos endovenosos",
    grupoFarmacologico: "INOTRÓPICOS ENDOVENOSOS",
    riscos: "Arritmia e Hipotensão grave",
    monitoramento: "Monitorar Função cardíaca e pressão arterial",
    antidoto: "Sem antídoto específico — suspender infusão e suporte hemodinâmico",
  },

  // Classe 13 — Insulinas
  {
    id: 56, nomeExibicao: "Insulina humana NPH", nomeISMP: "Insulina NPH",
    apresentacao: "100 UI/mL suspensão injetável subcutânea — frasco ampola 10 mL",
    sublista: "A", classeNumero: 13, classeNome: "Insulina subcutânea e endovenosa",
    grupoFarmacologico: "INSULINAS",
    riscos: "Hipoglicemia grave, Encefalopatia, Edema pulmonar e Convulsão",
    monitoramento: "Assegurar o controle glicêmico conforme prescrição. Não administrar por via endovenosa.",
    antidoto: "Glicose 50% IV 1–2 mL/kg (hipoglicemia grave). Glucagon IM/SC 1 mg (se sem acesso venoso)",
  },
  {
    id: 57, nomeExibicao: "Insulina humana Regular", nomeISMP: "Insulina REGULAR",
    apresentacao: "100 UI/mL solução injetável subcutânea — frasco ampola 10 mL",
    sublista: "A", classeNumero: 13, classeNome: "Insulina subcutânea e endovenosa",
    grupoFarmacologico: "INSULINAS",
    riscos: "Hipoglicemia grave, Encefalopatia, Edema pulmonar e Convulsão",
    monitoramento: "Assegurar o controle glicêmico conforme prescrição. Se infusão contínua, monitorar conforme protocolo em terapia intensiva.",
    antidoto: "Glicose 50% IV 1–2 mL/kg (hipoglicemia grave). Glucagon IM/SC 1 mg (se sem acesso venoso)",
  },

  // Classe 14 — Via epidural/intratecal
  {
    id: 58, nomeExibicao: "Clonidina (epidural/intratecal)", nomeISMP: "CLONIdina (epidural/intratecal)",
    apresentacao: "150 mcg/mL solução injetável — ampola 1 mL",
    sublista: "A", classeNumero: 14, classeNome: "Medicamentos administrados por via epidural ou intratecal",
    grupoFarmacologico: "SEDATIVOS",
    observacao: "Os demais medicamentos de uso epidural/intratecal (anestésicos locais, fentanila, morfina) estão listados nas classes 3 e 4 com nota de dupla classificação",
    riscos: "Hipotensão materna grave com risco de sofrimento fetal, Bradicardia, Sedação excessiva, Depressão respiratória. Hipertensão rebote em suspensão abrupta",
    monitoramento: "Monitorar pressão arterial e frequência cardíaca continuamente após administração. Monitorar nível de sedação, frequência respiratória e saturação de oxigênio. Monitorar frequência cardíaca fetal (BCF). Monitorar nível sensorial do bloqueio.",
    antidoto: "Sem antídoto específico. Hipotensão grave: efedrina ou fenilefrina IV. Bradicardia: atropina IV",
    fontes: "Bula ANVISA (Atensina®); Filos KS et al. Anesthesiology. 1994;81(3):591-601; Demiri M et al. Br J Anaesth. 2019;122(2):168-180; ISMP Brasil — Lista de MAV 2023",
  },

  // Classe 15 — Lipossomal
  {
    id: 59, nomeExibicao: "Anfotericina B lipossomal", nomeISMP: "Anfotericina B LIPOSsomal",
    apresentacao: "50 mg pó liofílico para solução injetável — frasco ampola",
    sublista: "A", classeNumero: 15, classeNome: "Medicamentos na forma lipossomal e seus correspondentes convencionais",
    grupoFarmacologico: "MEDICAMENTO NA FORMA LIPOSSOMAL",
    riscos: "Lesão renal, Parada Cardíaca ou Cardiopulmonar",
    monitoramento: "Monitorizar o ECG, funções hepática e renal e potássio",
    antidoto: "Sem antídoto específico — hidratação IV prévia, reposição de potássio e magnésio conforme necessário",
  },
  {
    id: 60, nomeExibicao: "Anfotericina B desoxicolato", nomeISMP: "Anfotericina B desoxicolato",
    apresentacao: "50 mg pó liofílico para solução injetável — frasco ampola",
    sublista: "A", classeNumero: 15, classeNome: "Medicamentos na forma lipossomal e seus correspondentes convencionais",
    grupoFarmacologico: "MEDICAMENTO NA FORMA LIPOSSOMAL",
    observacao: "Forma convencional — incluída por ser o correspondente da forma lipossomal",
    riscos: "Lesão renal, Parada Cardíaca ou Cardiopulmonar",
    monitoramento: "Monitorizar o ECG, funções hepática e renal e potássio",
    antidoto: "Sem antídoto específico — hidratação IV prévia, reposição de eletrólitos conforme necessário",
  },

  // Classe 16 — Sedativos orais crianças
  {
    id: 61, nomeExibicao: "Midazolam 15 mg (ampola 3 mL)", nomeISMP: "MidaZOLam",
    apresentacao: "5 mg/mL (15 mg) solução injetável — ampola 3 mL",
    sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças",
    grupoFarmacologico: "SEDATIVOS",
    dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada",
    riscos: "Depressão do SNC, Hipotensão, Depressão respiratória, Parada respiratória, Encefalopatia hipóxica",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória",
    antidoto: "FLUmazenil (Flumazenil) 0,2 mg IV a cada 60 s — máx. 1 mg. Monitorar ressedação por pelo menos 2 h",
  },
  {
    id: 62, nomeExibicao: "Midazolam 50 mg (ampola 10 mL)", nomeISMP: "MidaZOLam",
    apresentacao: "5 mg/mL (50 mg) solução injetável — ampola 10 mL",
    sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças",
    grupoFarmacologico: "SEDATIVOS",
    dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada",
    riscos: "Depressão do SNC, Hipotensão, Depressão respiratória, Parada respiratória, Encefalopatia hipóxica",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória",
    antidoto: "FLUmazenil (Flumazenil) 0,2 mg IV a cada 60 s — máx. 1 mg. Monitorar ressedação por pelo menos 2 h",
  },
  {
    id: 63, nomeExibicao: "Diazepam", nomeISMP: "DIAZepam",
    apresentacao: "5 mg/mL solução injetável — ampola 2 mL",
    sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças",
    grupoFarmacologico: "SEDATIVOS",
    dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada",
    riscos: "Depressão respiratória, Hipotensão, Sedação excessiva, Depressão neonatal (passagem placentária), Apneia neonatal, Potencialização por opioides com risco de parada respiratória",
    monitoramento: "Monitorar nível de consciência/sedação, frequência respiratória, saturação de oxigênio e pressão arterial durante e após administração. Em contexto obstétrico, monitorar condição neonatal (Apgar, frequência respiratória, tônus). Ter flumazenil disponível.",
    antidoto: "FLUmazenil (Flumazenil) 0,2 mg IV a cada 60 s — máx. 1 mg. Monitorar ressedação (meia-vida do diazepam >> flumazenil)",
    fontes: "Bula ANVISA (Diazepam®); Vodovar D et al. Br J Anaesth. 2021;126(2):516-524; ISMP Brasil — Lista de MAV 2023",
  },

  // Classe 17 — Sedativos EV
  {
    id: 64, nomeExibicao: "Dexmedetomidina", nomeISMP: "DexmedeTOMIdina",
    apresentacao: "100 mcg/mL solução injetável — frasco ampola 2 mL",
    sublista: "A", classeNumero: 17, classeNome: "Sedativos endovenosos de ação moderada",
    grupoFarmacologico: "SEDATIVOS",
    observacao: "Midazolam e diazepam também estão nesta classe — listados na Classe 16 com nota de dupla classificação",
    riscos: "Bradicardia, Hipotensão e Parada Cardíaca",
    monitoramento: "Monitorar sinais vitais durante a administração",
    antidoto: "Sem antídoto específico. Bradicardia grave: atropina IV. Hipotensão: vasopressores conforme resposta",
  },

  // Classe 20 — Nutrição parenteral
  {
    id: 65, nomeExibicao: "Bolsa de Nutrição Parenteral", nomeISMP: "Bolsa de Nutrição Parenteral",
    apresentacao: "Conforme prescrição individualizada — referendada pela Lista 6",
    sublista: "A", classeNumero: 20, classeNome: "Soluções de nutrição parenteral",
    grupoFarmacologico: "SOLUÇÕES DE NUTRIÇÃO PARENTERAL",
    riscos: "Taquicardia, anorexia, hipertrigliceridemia, hipertensão e reações alérgicas",
    monitoramento: "Monitorar temperatura corporal. Monitorar exames laboratoriais.",
    antidoto: "Sem antídoto específico — suspender infusão e tratamento conforme complicação (insulina para hiperglicemia, etc.)",
  },
  {
    id: 66, nomeExibicao: "Poliaminoácidos pediátrico", nomeISMP: "Poliaminoácidos pediátrico",
    apresentacao: "100 mg/mL solução injetável para uso pediátrico — frasco 100 mL",
    sublista: "A", classeNumero: 20, classeNome: "Soluções de nutrição parenteral",
    grupoFarmacologico: "SOLUÇÕES DE NUTRIÇÃO PARENTERAL",
    riscos: "Hiperglicemia, Hipoglicemia, Distúrbios eletrolíticos (hipernatremia, hipocalemia, hipofosfatemia), Sepse por contaminação, Colestase intra-hepática em uso prolongado",
    monitoramento: "Monitorar glicemia capilar conforme protocolo. Monitorar eletrólitos séricos (sódio, potássio, fósforo, cálcio, magnésio). Monitorar triglicerídeos e função hepática (TGO, TGP, bilirrubinas) em uso > 7 dias. Monitorar temperatura corporal e sinais de infecção. Controlar peso diário e balanço hídrico.",
    antidoto: "Sem antídoto específico — correção individualizada de cada distúrbio conforme resultado laboratorial",
    fontes: "Bula ANVISA (Aminoven Infant®/Primene®); ISMP Brasil — Lista de MAV 2023; ANVISA RDC 36/2013; Micromedex (Amino Acids, Pediatric)",
  },

  // Classe 21 — Sulfonilureias
  {
    id: 67, nomeExibicao: "Glibenclamida 5 mg", nomeISMP: "GLIBEnclamida 5 mg",
    apresentacao: "5 mg comprimido",
    sublista: "A", classeNumero: 21, classeNome: "Sulfonilureias de uso oral",
    grupoFarmacologico: "HIPOGLICEMIANTES",
    riscos: "Hipoglicemia grave e prolongada (especialmente em jejum, insuficiência renal ou hepática), Encefalopatia hipoglicêmica, Convulsão, Perda de consciência",
    monitoramento: "Monitorar glicemia capilar pré e pós-prandial conforme prescrição. Monitorar sinais e sintomas de hipoglicemia (sudorese, tremor, confusão, perda de consciência). Monitorar função renal (creatinina, TFG). Atenção redobrada em jejum pré-procedimentos.",
    antidoto: "Glicose 50% IV 1–2 mL/kg. Casos graves/refratários: Octreotide 50–100 mcg SC a cada 8 h (inibe secreção de insulina)",
    fontes: "Bula ANVISA (Daonil®); van Dalem J et al. BMJ. 2016;354:i3625; ISMP Brasil — Lista de MAV 2023; Micromedex (Glyburide)",
  },

  // ── SUBLISTA B ─────────────────────────────────────────────────────────────

  // Antiarrítmicos
  {
    id: 68, nomeExibicao: "Adenosina", nomeISMP: "adenoSINA",
    apresentacao: "3 mg/mL solução injetável intravenosa — ampola 2 mL",
    sublista: "B", classeNome: "Antiarrítmicos", subgrupo: "Antiarrítmicos",
    grupoFarmacologico: "ANTIARRÍTMICOS",
    riscos: "Arritmia Cardíaca",
    monitoramento: "Frequência cardíaca, pressão arterial",
    antidoto: "Aminofilina IV (antagonista das ações da adenosina). Efeitos passageiros (meia-vida ~10 s)",
  },
  {
    id: 69, nomeExibicao: "Digoxina 0,25 mg", nomeISMP: "DIGOxina",
    apresentacao: "0,25 mg comprimido",
    sublista: "B", classeNome: "Antiarrítmicos", subgrupo: "Antiarrítmicos",
    grupoFarmacologico: "ANTIARRÍTMICOS",
    riscos: "Taquicardia, Bloqueio cardíaco",
    monitoramento: "Controlar os níveis séricos de potássio, cálcio e magnésio. Frequência cardíaca, pressão arterial.",
    antidoto: "Fragmentos Fab anti-digoxina (DigiFab®) IV — indicado em intoxicação grave com arritmia ameaçadora à vida ou hipercalemia > 5,5 mEq/L",
  },

  // Vasodilatores
  {
    id: 70, nomeExibicao: "Alprostadil 20 mcg", nomeISMP: "ALPROstadil",
    apresentacao: "20 mcg pó liofílico para solução injetável — frasco ampola",
    sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores",
    grupoFarmacologico: "VASODILATORES",
    riscos: "Apneia, Hipotensão, Bradicardia, Parada respiratória, Febre, Erupções cutâneas",
    monitoramento: "Pressão arterial, frequência respiratória, frequência cardíaca, temperatura e sinais de infecção. Monitorar de perto os sinais e sintomas de hiperplasia antral e obstrução da saída gástrica em neonatos recebendo terapia por mais de 120 horas",
    antidoto: "Sem antídoto específico. Apneia neonatal: suporte ventilatório imediato",
  },
  {
    id: 71, nomeExibicao: "Nitroglicerina", nomeISMP: "NitroGLICERIna",
    apresentacao: "5 mg/mL solução injetável — ampola 10 mL",
    sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores",
    grupoFarmacologico: "VASODILATORES",
    riscos: "Aumento da pressão intracraniana, hipotensão, taquicardia, síncope, dispneia, bloqueio cardíaco, bradicardia, paralisia",
    monitoramento: "Monitorar rigorosamente a pressão arterial e frequência cardíaca",
    antidoto: "Sem antídoto específico — suspender infusão. Hipotensão grave: vasopressores (norepinefrina)",
  },
  {
    id: 72, nomeExibicao: "Nitroprussiato de sódio", nomeISMP: "NitroPRUSSETo de sódio",
    apresentacao: "25 mg/mL solução injetável — ampola 2 mL",
    sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores",
    grupoFarmacologico: "VASODILATORES",
    riscos: "Toxicidade por cianeto. Hipotensão grave, taquicardia, palpitações, bradicardia",
    monitoramento: "Monitorar rigorosamente a pressão arterial e a frequência cardíaca",
    antidoto: "Toxicidade por cianeto: Hidroxicobalamina (Cyanokit®) 5 g IV em 15 min. Alternativa: Nitrito de sódio + Tiossulfato de sódio IV",
  },

  // Eletrólitos
  {
    id: 73, nomeExibicao: "Bicarbonato de sódio 8,4% (ampola 10 mL)", nomeISMP: "Bicarbonato de sódio 8,4%",
    apresentacao: "8,4% solução injetável — ampola 10 mL",
    sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Hipocalemia, Alcalose metabólica, Hipertonia muscular e Tetania",
    monitoramento: "Monitorar gasometria arterial",
    antidoto: "Sem antídoto específico — correção com cloreto de amônia (alcalose grave) ou reposição de potássio conforme resultado",
  },
  {
    id: 74, nomeExibicao: "Bicarbonato de sódio 8,4% (sistema fechado 250 mL)", nomeISMP: "Bicarbonato de sódio 8,4%",
    apresentacao: "8,4% solução injetável sistema fechado — frasco 250 mL",
    sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Hipocalemia, Alcalose metabólica, Hipertonia muscular e Tetania",
    monitoramento: "Monitorar gasometria arterial",
    antidoto: "Sem antídoto específico — correção com reposição de potássio conforme resultado",
  },
  {
    id: 75, nomeExibicao: "Cloreto de potássio 19,1%", nomeISMP: "Cloreto de potássio 19,1%",
    apresentacao: "19,1% solução injetável — ampola 10 mL",
    sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Parada Cardíaca",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais",
    antidoto: "Hipercalemia grave: Gluconato de cálcio 10% IV (estabilização cardíaca) + Bicarbonato de sódio + Insulina + Glicose 50% + Kayexalate ou hemodiálise",
  },
  {
    id: 76, nomeExibicao: "Gluconato de cálcio 10%", nomeISMP: "Gliconato de cálcio 10%",
    apresentacao: "100 mg/mL (10%) solução injetável — ampola 10 mL",
    sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Arritmia, bradicardia, parada cardíaca, diminuição da pressão arterial, síncope, vasodilatação",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais",
    antidoto: "Hipercalcemia grave: hidratação IV + furosemida + bifosfonatos (zolendronato) conforme protocolo",
  },
  {
    id: 77, nomeExibicao: "Sulfato de magnésio 10%", nomeISMP: "Sulfato de magnésio 10%",
    apresentacao: "10% solução injetável — ampola 10 mL",
    sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Distúrbios eletrolíticos, Alterações cardíacas",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais",
    antidoto: "Hipermagnesemia grave: Gluconato de cálcio 10% IV (antagoniza efeitos do magnésio)",
  },
  {
    id: 78, nomeExibicao: "Sulfato de magnésio 50%", nomeISMP: "Sulfato de magnésio 50%",
    apresentacao: "50% solução injetável — ampola 10 mL",
    sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    grupoFarmacologico: "ELETRÓLITOS",
    riscos: "Distúrbios eletrolíticos, Alterações cardíacas",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais",
    antidoto: "Hipermagnesemia grave: Gluconato de cálcio 10% IV (antagoniza efeitos do magnésio)",
  },

  // Antimicrobianos
  {
    id: 79, nomeExibicao: "Benzilpenicilina benzatina 1.200.000 UI", nomeISMP: "Benzilpenicilina BENZATINA",
    apresentacao: "1.200.000 UI pó liofílico para suspensão injetável intramuscular — frasco ampola",
    sublista: "B", classeNome: "Antimicrobianos", subgrupo: "Antimicrobianos",
    grupoFarmacologico: "ANTIMICROBIANOS",
    riscos: "Parada Cardiovascular e Morte, se administrado por via endovenosa",
    monitoramento: "Monitorar reações de hipersensibilidade, incluindo anafilaxia",
    antidoto: "Anafilaxia: EPINEfrina (Adrenalina) 0,3 mg IM (face anterolateral da coxa). Uso EXCLUSIVO IM — nunca IV",
  },
  {
    id: 80, nomeExibicao: "Benzilpenicilina potássica 5.000.000 UI", nomeISMP: "Benzilpenicilina POTÁSSICA",
    apresentacao: "5.000.000 UI pó liofílico para solução injetável intravenosa — frasco ampola",
    sublista: "B", classeNome: "Antimicrobianos", subgrupo: "Antimicrobianos",
    grupoFarmacologico: "ANTIMICROBIANOS",
    riscos: "Encefalopatia, Hiperpotassemia, Hiper-reflexia, Convulsão, Coma, Arritmia cardíaca, Parada cardíaca",
    monitoramento: "Monitorar reações de hipersensibilidade, incluindo anafilaxia",
    antidoto: "Anafilaxia: EPINEfrina (Adrenalina) 0,3 mg IM. Hipercalemia grave: Gluconato de cálcio 10% IV + medidas de redistribuição",
  },

  // Uterotônicos
  {
    id: 81, nomeExibicao: "Metilergometrina", nomeISMP: "MetilERGOmetrina",
    apresentacao: "0,2 mg/mL solução injetável — ampola 1 mL",
    sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    grupoFarmacologico: "UTEROTÔNICOS",
    riscos: "Reação cardiovascular e neurológica",
    monitoramento: "Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia.",
    antidoto: "Sem antídoto específico — suspender a droga. Vasoespasmo coronariano: nitroglicerina sublingual ou IV",
  },
  {
    id: 82, nomeExibicao: "Misoprostol 25 mcg", nomeISMP: "MISOProstol",
    apresentacao: "25 mcg comprimido vaginal",
    sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    grupoFarmacologico: "UTEROTÔNICOS",
    riscos: "Hemorragia",
    monitoramento: "Monitorar atividade uterina, vitalidade fetal, dilatação cervical e esvaecimento do colo. Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia.",
    antidoto: "Sem antídoto específico. Taquissistolia: tocólise com terbutalina SC ou nifedipino VO conforme protocolo",
  },
  {
    id: 83, nomeExibicao: "Misoprostol 200 mcg", nomeISMP: "MISOProstol",
    apresentacao: "200 mcg comprimido vaginal",
    sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    grupoFarmacologico: "UTEROTÔNICOS",
    riscos: "Hemorragia",
    monitoramento: "Monitorar atividade uterina, vitalidade fetal, dilatação cervical e esvaecimento do colo. Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia.",
    antidoto: "Sem antídoto específico. Taquissistolia: tocólise com terbutalina SC ou nifedipino VO conforme protocolo",
  },
  {
    id: 84, nomeExibicao: "Ocitocina 5 UI/mL", nomeISMP: "OCItocina",
    apresentacao: "5 UI/mL solução injetável — ampola 1 mL",
    sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    grupoFarmacologico: "UTEROTÔNICOS",
    riscos: "Arritmia, Hipotensão, taquicardia, coagulação intravascular disseminada no pós-parto (CIVD), superestímulo uterino que pode causar sofrimento e morte fetal e intoxicação hídrica",
    monitoramento: "Monitorar atividade uterina, vitalidade fetal, dilatação cervical e esvaecimento do colo. Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia.",
    antidoto: "Sem antídoto específico — suspender infusão imediatamente. Taquissistolia: tocólise conforme protocolo",
  },

  // Drogas Vasoativas e Vasopressina
  {
    id: 85, nomeExibicao: "Vasopressina", nomeISMP: "VasoPRESSIna",
    apresentacao: "20 UI/mL solução injetável — ampola 1 mL",
    sublista: "B", classeNome: "Drogas Vasoativas e Vasopressina", subgrupo: "Drogas Vasoativas e Vasopressina",
    grupoFarmacologico: "DROGAS VASOATIVAS E VASOPRESSINA",
    riscos: "Anafilaxia, palidez perioral, arritmias, angina, isquemia do miocárdio, gangrena e tremor",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina",
    antidoto: "Sem antídoto específico — suspender infusão. Isquemia: nitroglicerina IV conforme protocolo",
  },

  // Outros — Sublista B
  {
    id: 86, nomeExibicao: "Atropina 0,25 mg/mL", nomeISMP: "ATROPina 0,25 mg/mL",
    apresentacao: "0,25 mg/mL solução injetável intravenosa — ampola 1 mL",
    sublista: "B", classeNome: "Anticolinérgicos", subgrupo: "Anticolinérgicos",
    grupoFarmacologico: "ANTICOLINÉRGICOS",
    riscos: "Taquicardia, Arritmia, Retenção urinária, Hipertermia, Midríase, Síndrome anticolinérgica (agitação, confusão, boca seca). Em doses < 0,5 mg: bradicardia paradoxal",
    monitoramento: "Monitorar frequência cardíaca e ECG. Monitorar pressão arterial e temperatura. Monitorar nível de consciência e sinais anticolinérgicos (midríase, pele seca e quente, retenção urinária). Em intoxicação por organofosforados: titular pela secreção brônquica, não pela frequência cardíaca.",
    antidoto: "Síndrome anticolinérgica grave: Fisostigmina 1–2 mg IV lento (cautela — pode causar bradicardia/convulsões)",
    fontes: "Bula ANVISA (Atropina®); Lavonas EJ et al. Circulation. 2023;148(16):e149-e184 (AHA 2023); ISMP Brasil — Lista de MAV 2023; Micromedex (Atropine)",
  },
  {
    id: 87, nomeExibicao: "Fenitoína sódica", nomeISMP: "FENItoína sódica",
    apresentacao: "50 mg/mL solução injetável — ampola 5 mL",
    sublista: "B", classeNome: "Anticonvulsivantes", subgrupo: "Anticonvulsivantes",
    grupoFarmacologico: "ANTICONVULSIVANTES",
    riscos: "Arritmia cardíaca grave e Hipotensão (infusão IV rápida), Nistagmo, Ataxia e Encefalopatia por toxicidade (níveis > 20 mcg/mL), Necrose tecidual grave por extravasamento (Síndrome da Luva Roxa), Stevens-Johnson (HLA-B*15:02), Depressão respiratória",
    monitoramento: "Monitorar nível sérico de fenitoína (janela terapêutica: 10–20 mcg/mL; corrigir para albumina). Monitorar ECG e pressão arterial continuamente durante infusão IV (máx. 50 mg/min). Monitorar local de infusão (extravasamento). Monitorar nível de consciência, nistagmo e ataxia (sinais de toxicidade).",
    antidoto: "Sem antídoto específico — suporte hemodinâmico. Extravasamento: hialuronidase local conforme protocolo",
    fontes: "Bula ANVISA (Hidantal®); Karnes JH et al. Clin Pharmacol Ther. 2021;109(4):952-963 (CPIC 2020); ISMP Brasil — Lista de MAV 2023; Micromedex (Phenytoin)",
  },
  {
    id: 88, nomeExibicao: "Fenobarbital", nomeISMP: "FENObarbital",
    apresentacao: "100 mg/mL solução injetável intravenosa — ampola 2 mL",
    sublista: "B", classeNome: "Anticonvulsivantes", subgrupo: "Anticonvulsivantes",
    grupoFarmacologico: "ANTICONVULSIVANTES",
    riscos: "Depressão respiratória, Hipotensão, Sedação excessiva, Apneia, Dependência física. Depressão neonatal em uso materno próximo ao parto. Múltiplas interações por indução de CYP enzimas",
    monitoramento: "Monitorar nível sérico (janela terapêutica: 15–40 mcg/mL). Monitorar nível de sedação, frequência respiratória e saturação de oxigênio. Monitorar pressão arterial e frequência cardíaca. Em contexto neonatal: monitorar frequência respiratória, tônus e Apgar.",
    antidoto: "Sem antídoto específico (flumazenil NÃO é antídoto para barbitúricos) — suporte ventilatório. Alcalinização urinária para aumentar excreção",
    fontes: "Bula ANVISA (Gardenal®); ISMP Brasil — Lista de MAV 2023; Micromedex (Phenobarbital); Hocker S et al. Epilepsia. 2018;59(8):1550-1557",
  },
  {
    id: 89, nomeExibicao: "Flumazenil", nomeISMP: "FLUmazenil",
    apresentacao: "0,1 mg/mL solução injetável — ampola 5 mL",
    sublista: "B", classeNome: "Antídotos", subgrupo: "Antídotos",
    grupoFarmacologico: "ANTÍDOTOS",
    riscos: "Ressedação (meia-vida mais curta que os benzodiazepínicos), Crise convulsiva de abstinência em dependentes crônicos de BDZ, Síndrome de abstinência aguda, Arritmia em casos raros",
    monitoramento: "Monitorar nível de consciência continuamente e por pelo menos 2 horas após a última dose (risco de ressedação). Monitorar frequência respiratória e saturação de oxigênio. Monitorar pressão arterial e frequência cardíaca. Monitorar sinais de convulsão em pacientes com uso crônico de BDZ.",
    antidoto: "Este medicamento É o antídoto dos benzodiazepínicos",
    fontes: "Bula ANVISA (Lanexat®); Sivilotti ML. Br J Clin Pharmacol. 2016;81(3):428-436; An M et al. Medicine (Baltimore). 2025;104(3):e41148; ISMP Brasil — Lista de MAV 2023",
  },
  {
    id: 90, nomeExibicao: "Naloxona 0,4 mg/mL", nomeISMP: "NALOxona 0,4 mg/mL",
    apresentacao: "0,4 mg/mL solução injetável — ampola 1 mL",
    sublista: "B", classeNome: "Antídotos", subgrupo: "Antídotos",
    grupoFarmacologico: "ANTÍDOTOS",
    riscos: "Ressedação por opioides de longa ação (meia-vida da naloxona < maioria dos opioides), Síndrome de abstinência aguda grave (taquicardia, hipertensão, edema agudo de pulmão). Em contexto obstétrico: abstinência neonatal aguda se administrada na mãe próximo ao parto",
    monitoramento: "Monitorar frequência respiratória, saturação de oxigênio e nível de consciência durante e por mínimo 2–4 horas após administração. Monitorar pressão arterial e frequência cardíaca. Monitorar sinais de ressedação. Em neonatos: monitorar frequência respiratória, tônus e resposta a estímulos.",
    antidoto: "Este medicamento É o antídoto dos opioides",
    fontes: "Bula ANVISA (Narcan®); van Lemmen MA et al. Anesthesiology. 2023;138(4):369-385; CDC. MMWR Recomm Rep. 2022;71(3):1-95; ISMP Brasil — Lista de MAV 2023",
  },
  {
    id: 91, nomeExibicao: "Prometazina", nomeISMP: "PROMEtazina",
    apresentacao: "25 mg/mL solução injetável — ampola 2 mL",
    sublista: "B", classeNome: "Anti-histamínicos", subgrupo: "Anti-histamínicos",
    grupoFarmacologico: "ANTI-HISTAMÍNICOS",
    riscos: "Necrose tecidual grave e gangrena por extravasamento ou injeção intra-arterial acidental (FDA Black Box Warning para via IV direta), Depressão respiratória, Hipotensão, Sedação excessiva, Apneia neonatal (uso materno próximo ao parto), Síndrome extrapiramidal",
    monitoramento: "Monitorar local de infusão continuamente (dor, palidez, frialdade indicam extravasamento — interromper imediatamente). Monitorar nível de consciência, frequência respiratória e saturação de oxigênio. Monitorar pressão arterial (hipotensão ortostática). Monitorar sinais extrapiramidais (distonia, acatisia). Não administrar IV em bolus direto.",
    antidoto: "Sem antídoto específico. Distonia aguda: Biperideno 2 mg IV lento ou Difenidramina 25–50 mg IV",
    fontes: "Bula ANVISA (Fenergan®); FDA Black Box Warning (Promethazine, 2009); ISMP Brasil — Lista de MAV 2023; Micromedex (Promethazine)",
  },
  {
    id: 92, nomeExibicao: "Ácido tranexâmico", nomeISMP: "Ácido TRANExâmico",
    apresentacao: "50 mg/mL solução injetável intravenosa — ampola 5 mL",
    sublista: "B", classeNome: "Antifibrinolíticos", subgrupo: "Antifibrinolíticos",
    grupoFarmacologico: "ANTIFIBRINOLÍTICOS",
    riscos: "RISCO CRÍTICO DE ERRO: confusão de ampola com anestésicos locais — administração intratecal acidental causa convulsões de início rápido e morte (mortalidade ~50%). Convulsão pós-operatória em doses elevadas. Eventos tromboembólicos (TVP, TEP) em pacientes de alto risco",
    monitoramento: "Armazenar separadamente dos anestésicos locais, fora do centro cirúrgico/sala de parto. Monitorar sinais neurológicos (convulsão) especialmente em doses altas ou insuficiência renal. Monitorar função renal (creatinina, TFG). Monitorar sinais de tromboembolismo (TVP, TEP) em pacientes de risco. Monitorar pressão arterial e diurese.",
    antidoto: "Sem antídoto específico. Convulsão por administração intratecal acidental: tratamento de suporte com benzodiazepínico IV. Suporte ventilatório",
    fontes: "Bula ANVISA (Transamin®/Hemoblock®); Patel S et al. Anaesthesia. 2019;74(6):750-755; Moran N et al. Am J Obstet Gynecol. 2022;226(3):395-400; WHO (WOMAN Trial). Lancet. 2017;389(10084):2105-2116; ISMP Brasil — Lista de MAV 2023",
  },
  {
    id: 93, nomeExibicao: "Metildopa 250/500 mg", nomeISMP: "METILdopa",
    apresentacao: "250 mg/500 mg comprimido",
    sublista: "B", classeNome: "Anti-hipertensivos", subgrupo: "Anti-hipertensivos",
    grupoFarmacologico: "ANTI-HIPERTENSIVOS",
    riscos: "Hipotensão, Sedação e sonolência excessiva (farmacodinâmica central), Síndrome de fluência reduzida, Elevação sérica de prolactina, Hepatotoxicidade (elevação de transaminases), Anemia hemolítica autoimune. Interação com anestésicos (potencialização hipotensora)",
    monitoramento: "Monitorar pressão arterial (risco de hipotensão ortostática). Monitorar nível de consciência e sedação. Monitorar frequência cardíaca fetal (BCF) e vitalidade fetal. Monitorar função hepática (TGO, TGP) em uso prolongado. Monitorar sinais de anemia hemolítica (hemograma, bilirrubinas). Avaliação periódica de prolactina em uso crônico.",
    antidoto: "Sem antídoto específico. Hipotensão grave: suporte hemodinâmico; vasopressores com cautela (sensibilidade aumentada)",
    fontes: "Bula ANVISA (Aldomet®); ISMP Brasil — Lista de MAV 2023; Micromedex (Methyldopa); Magee LA et al. N Engl J Med. 2022;386(19):1817-1826 (CHIPS Trial)",
  },
];

export interface ClassGroup {
  classeNome: string;
  classeNumero?: number;
  subgrupo?: string;
  items: MavItem[];
}

export interface SublistaGroup {
  sublista: "A" | "B";
  classes: ClassGroup[];
}

export interface FarmacoGroup {
  grupo: string;
  items: MavItem[];
}

export function getGroupedData(items: MavItem[]): SublistaGroup[] {
  const aMap = new Map<string, ClassGroup>();
  const bMap = new Map<string, ClassGroup>();

  for (const item of items) {
    if (item.sublista === "A") {
      const key = item.classeNome;
      if (!aMap.has(key)) {
        aMap.set(key, { classeNome: item.classeNome, classeNumero: item.classeNumero, items: [] });
      }
      aMap.get(key)!.items.push(item);
    } else {
      const key = item.classeNome;
      if (!bMap.has(key)) {
        bMap.set(key, { classeNome: item.classeNome, subgrupo: item.subgrupo, items: [] });
      }
      bMap.get(key)!.items.push(item);
    }
  }

  const sortedA = Array.from(aMap.values()).sort((a, b) => (a.classeNumero ?? 0) - (b.classeNumero ?? 0));

  return [
    { sublista: "A", classes: sortedA },
    { sublista: "B", classes: Array.from(bMap.values()) },
  ];
}

export function getFarmacoGroupedData(items: MavItem[]): FarmacoGroup[] {
  const map = new Map<string, MavItem[]>();
  for (const item of items) {
    if (!map.has(item.grupoFarmacologico)) map.set(item.grupoFarmacologico, []);
    map.get(item.grupoFarmacologico)!.push(item);
  }
  return Array.from(map.entries()).map(([grupo, items]) => ({ grupo, items }));
}
