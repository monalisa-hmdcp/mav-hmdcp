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
  riscos?: string;
  monitoramento?: string;
}

export const mavData: MavItem[] = [
  // ── SUBLISTA A ─────────────────────────────────────────────────────────────

  // Classe 1 — Agonistas adrenérgicos endovenosos
  { id: 1, nomeExibicao: "Epinefrina (adrenalina)", nomeISMP: "EPINEFrina (adrenalina)", apresentacao: "1 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    riscos: "Hipertensão grave, Fibrilação, Edema pulmonar",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina" },
  { id: 2, nomeExibicao: "Norepinefrina (noradrenalina)", nomeISMP: "NOREPINEFrina (noradrenalina)", apresentacao: "2 mg/mL solução injetável — ampola 4 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    riscos: "Arritmia, Bradicardia, Hipotensão, Distúrbio eletrolítico",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina" },
  { id: 3, nomeExibicao: "Dopamina", nomeISMP: "DOPAmina", apresentacao: "5 mg/mL solução injetável — ampola 10 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    riscos: "Arritmia, Hipertensão grave",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina" },
  { id: 4, nomeExibicao: "Dobutamina", nomeISMP: "DOBUTAmina", apresentacao: "12,5 mg/mL solução injetável — ampola 20 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    riscos: "Hipertensão, Arritmia",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina" },
  { id: 5, nomeExibicao: "Etilfefrina", nomeISMP: "ETILEfrina", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    riscos: "Convulsões, AVC, edema pulmonar, hipertensão ou hipotensão profunda, isquemia ou infarto do miocárdio, disritmias, acidose e hipocalemia",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca" },
  { id: 6, nomeExibicao: "Efedrina", nomeISMP: "EFEdrina", apresentacao: "50 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    riscos: "Hipotensão",
    monitoramento: "Monitorar pressão arterial, pulso, frequência cardíaca" },
  { id: 7, nomeExibicao: "Metaraminol", nomeISMP: "METAraminol", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos",
    riscos: "Hipertensão, Arritmia cardíaca",
    monitoramento: "Monitorar ECG, pressão arterial, função cardíaca, frequência cardíaca, pressão capilar pulmonar, pressão venosa central e sinais e sintomas de extravasamento" },

  // Classe 2 — Água estéril
  { id: 8, nomeExibicao: "Água para injeção 500 mL", nomeISMP: "Água para injeção", apresentacao: "500 mL", sublista: "A", classeNumero: 2, classeNome: "Água estéril para injeção, inalação e irrigação em embalagens ≥ 100 mL",
    riscos: "Hemólise, Intoxicação hídrica e desordens eletrolíticas hipotônicas",
    monitoramento: "Controlar os níveis séricos de sódio" },

  // Classe 3 — Analgésicos opioides
  { id: 9, nomeExibicao: "Alfentanila", nomeISMP: "ALFENtanila", apresentacao: "0,544 mg/mL solução injetável intravenosa — ampola 5 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Depressão respiratória levando a apneia, hipóxia, bradicardia, lesão pulmonar aguda",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },
  { id: 10, nomeExibicao: "Fentanila (epidural, IV e IM)", nomeISMP: "FENTAnila", apresentacao: "50 mcg/mL solução injetável epidural, IV e IM — ampola 2 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Hipotensão grave, Depressão Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },
  { id: 11, nomeExibicao: "Fentanila (IV e IM)", nomeISMP: "FENTAnila", apresentacao: "50 mcg/mL solução injetável IV e IM — ampola 10 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Hipotensão grave, Depressão Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },
  { id: 12, nomeExibicao: "Morfina intratecal/epidural s.c.", nomeISMP: "MORFina", apresentacao: "0,2 mg/mL solução injetável intratecal e epidural sem conservante — ampola 1 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Mioclonia (Espasmos), Bradicardia e hipotensão, Depressão respiratória, Convulsões, Lesão Pulmonar Aguda",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },
  { id: 13, nomeExibicao: "Morfina", nomeISMP: "MORFina", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Mioclonia (Espasmos), Bradicardia e hipotensão, Depressão respiratória, Convulsões, Lesão Pulmonar Aguda",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },
  { id: 14, nomeExibicao: "Nalbufina", nomeISMP: "NALBUfina", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Bradicardia, Hipotensão, Rebaixamento do nível de consciência, Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },
  { id: 15, nomeExibicao: "Petidina (meperidina)", nomeISMP: "PETIdina (meperidina)", apresentacao: "50 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 16, nomeExibicao: "Remifentanila", nomeISMP: "REMIfentanila", apresentacao: "2 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Bradicardia, Hipotensão, Rebaixamento do nível de consciência, Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca" },
  { id: 17, nomeExibicao: "Tramadol", nomeISMP: "TRAMAdol", apresentacao: "100 mg solução injetável — ampola 2 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Depressão respiratória, Hipotensão Grave e Síndrome serotoninérgica",
    monitoramento: "Monitorar frequência cardíaca" },
  { id: 18, nomeExibicao: "Metadona 10 mg", nomeISMP: "METAdona", apresentacao: "10 mg comprimido", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Hipotensão, Bradicardia e Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },
  { id: 19, nomeExibicao: "Metadona 5 mg", nomeISMP: "METAdona", apresentacao: "5 mg comprimido", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral",
    riscos: "Hipotensão, Bradicardia e Depressão respiratória",
    monitoramento: "Monitorar pressão arterial, frequência respiratória e nível de consciência durante e após administração" },

  // Classe 4 — Anestésicos gerais, inalatórios e EV
  { id: 20, nomeExibicao: "Propofol", nomeISMP: "Propofol", apresentacao: "10 mg/mL emulsão injetável — ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    riscos: "Hipotensão, parada respiratória e depressão cardiorrespiratória",
    monitoramento: "Frequência cardiorrespiratória; pressão arterial, triglicerídeos séricos" },
  { id: 21, nomeExibicao: "Escetamina (ampola 2 mL)", nomeISMP: "EScetamina", apresentacao: "50 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 16 — Sedativos de uso oral de ação mínima ou moderada para crianças",
    riscos: "Elevação da pressão arterial e da frequência cardíaca, hipotensão, bradicardia, apneia, obstrução das vias respiratórias",
    monitoramento: "Monitorar sinais vitais durante a administração" },
  { id: 22, nomeExibicao: "Escetamina (frasco 10 mL)", nomeISMP: "EScetamina", apresentacao: "50 mg/mL solução injetável — frasco ampola 10 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 16 — Sedativos de uso oral de ação mínima ou moderada para crianças",
    riscos: "Elevação da pressão arterial e da frequência cardíaca, hipotensão, bradicardia, apneia, obstrução das vias respiratórias",
    monitoramento: "Monitorar sinais vitais durante a administração" },
  { id: 23, nomeExibicao: "Etomidato", nomeISMP: "ETomidato", apresentacao: "2 mg/mL solução injetável — ampola 10 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    riscos: "Hiperventilação, Hipoventilação, apneia, laringoespasmo, hipertensão, hipotensão, taquicardia, bradicardia",
    monitoramento: "Monitorização cardíaca e pressão arterial" },
  { id: 24, nomeExibicao: "Lidocaína 2% (ampola 5 mL)", nomeISMP: "LIDOcaína 2%", apresentacao: "20 mg/mL (2%) solução injetável — ampola 5 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", observacao: "Dupla classificação clínica: anestésico local e antiarrítmico",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência" },
  { id: 25, nomeExibicao: "Lidocaína 2% (frasco 20 mL)", nomeISMP: "LIDOcaína 2%", apresentacao: "20 mg/mL (2%) solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", observacao: "Dupla classificação clínica: anestésico local e antiarrítmico",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência" },
  { id: 26, nomeExibicao: "Lidocaína 2% + Epinefrina", nomeISMP: "LIDOcaína 2% + EPINEFrina", apresentacao: "20 mg/mL (2%) + 0,005 mg/mL solução injetável — ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência" },
  { id: 27, nomeExibicao: "Lidocaína 10% aerossol", nomeISMP: "LIDOcaína 10%", apresentacao: "100 mg/mL (10%) solução aerossol — frasco 50 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    riscos: "Arritmia, Convulsão e Depressão respiratória grave",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência" },
  { id: 28, nomeExibicao: "Sevoflurano (frasco 100 mL)", nomeISMP: "SEVOflurano", apresentacao: "1 mL/mL solução inalatória — frasco 100 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    riscos: "Depressão respiratória, hipotensão grave, hipertermia maligna, apneia grave",
    monitoramento: "Monitorar pressão arterial, temperatura, frequência e ritmo cardíacos, saturação de oxigênio" },
  { id: 29, nomeExibicao: "Sevoflurano (frasco 250 mL)", nomeISMP: "SEVOflurano", apresentacao: "1 mL/mL solução inalatória — frasco 250 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos",
    riscos: "Depressão respiratória, hipotensão grave, hipertermia maligna, apneia grave",
    monitoramento: "Monitorar pressão arterial, temperatura, frequência e ritmo cardíacos, saturação de oxigênio" },
  { id: 30, nomeExibicao: "Isoflurano", nomeISMP: "ISOFlurano", apresentacao: "1 mL/mL solução inalatória — frasco 240 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 31, nomeExibicao: "Levobupivacaína 0,5%", nomeISMP: "LEVOBUpivacaína 0,5%", apresentacao: "5 mg/mL (0,5%) solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Arritmia, risco cardiovascular",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência" },
  { id: 32, nomeExibicao: "Levobupivacaína 0,5% + Epinefrina", nomeISMP: "LEVOBUpivacaína 0,5% + EPINEFrina", apresentacao: "5 mg/mL (0,5%) + 0,005 mg/mL solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal",
    riscos: "Arritmia, risco cardiovascular",
    monitoramento: "Durante e após a administração, monitorar parâmetros cardiovasculares, oxigenação e nível de consciência" },
  { id: 33, nomeExibicao: "Bupivacaína 0,5%", nomeISMP: "BUPIvacaína 0,5%", apresentacao: "5 mg/mL (0,5%) solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 34, nomeExibicao: "Bupivacaína 0,5% + Glicose 8% (intratecal)", nomeISMP: "BUPIvacaína 0,5% + glicose 8%", apresentacao: "5 mg/mL (0,5%) + 80 mg/mL (8%) solução injetável intratecal — ampola 4 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },
  { id: 35, nomeExibicao: "Bupivacaína 0,5% + Epinefrina", nomeISMP: "BUPIvacaína 0,5% + EPINEFrina", apresentacao: "5 mg/mL (0,5%) + 0,005 mg/mL solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 36, nomeExibicao: "Bupivacaína 0,5% isobárica (intratecal)", nomeISMP: "BUPIvacaína 0,5% isobárica", apresentacao: "5 mg/mL (0,5%) solução injetável intratecal isobárica — ampola 4 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },

  // Classe 5 — Antagonistas adrenérgicos EV
  { id: 37, nomeExibicao: "Metoprolol", nomeISMP: "METOprolol", apresentacao: "1 mg/mL solução injetável — ampola 5 mL", sublista: "A", classeNumero: 5, classeNome: "Antagonistas adrenérgicos endovenosos",
    riscos: "Bradicardia, Hipotensão, insuficiência renal",
    monitoramento: "Monitorar frequência cardíaca, pressão arterial" },

  // Classe 6 — Antiarrítmicos EV
  { id: 38, nomeExibicao: "Amiodarona", nomeISMP: "AmioDARONA", apresentacao: "50 mg/mL solução injetável intravenosa — ampola 3 mL", sublista: "A", classeNumero: 6, classeNome: "Antiarrítmicos endovenosos",
    riscos: "Arritmias, Bradicardia, Hipotensão, Toxicidade hepática e pulmonar",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória" },
  { id: 39, nomeExibicao: "Esmolol", nomeISMP: "ESMOLol", apresentacao: "10 mg/mL solução injetável — frasco ampola 10 mL", sublista: "A", classeNumero: 6, classeNome: "Antiarrítmicos endovenosos",
    riscos: "Hipotensão, bradicardia, tontura, perda de consciência, insuficiência cardíaca grave, broncoespasmo",
    monitoramento: "Pressão arterial, frequência cardíaca e respiratória, nível de potássio sérico" },

  // Classe 8 — Antitrombóticos
  { id: 40, nomeExibicao: "Heparina sódica SC (0,25 mL)", nomeISMP: "HEparina sódica", apresentacao: "5.000 UI/0,25 mL solução injetável subcutânea — ampola 0,25 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Infusão contínua exclusivamente em Terapia Intensiva. Monitorar exames: hemoglobina e plaquetas. Infusão Contínua: realizar monitoramento de TTPA" },
  { id: 41, nomeExibicao: "Heparina sódica EV (frasco 5 mL)", nomeISMP: "HEparina sódica", apresentacao: "5.000 UI/mL solução injetável intravenosa — frasco ampola 5 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Infusão contínua exclusivamente em Terapia Intensiva. Monitorar exames: hemoglobina e plaquetas. Infusão Contínua: realizar monitoramento de TTPA" },
  { id: 42, nomeExibicao: "Enoxaparina 40 mg", nomeISMP: "ENOXAparina sódica", apresentacao: "40 mg solução injetável subcutânea — seringa 0,4 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: hemoglobina e plaquetas" },
  { id: 43, nomeExibicao: "Enoxaparina 60 mg", nomeISMP: "ENOXAparina sódica", apresentacao: "60 mg solução injetável subcutânea — seringa 0,6 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: hemoglobina e plaquetas" },
  { id: 44, nomeExibicao: "Enoxaparina 80 mg", nomeISMP: "ENOXAparina sódica", apresentacao: "80 mg solução injetável subcutânea — seringa 0,8 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    riscos: "Hemorragia",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: hemoglobina e plaquetas" },
  { id: 45, nomeExibicao: "Varfarina 5 mg", nomeISMP: "Varfarina", apresentacao: "5 mg comprimido", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes",
    riscos: "Hemorragia, intoxicação cumarínica",
    monitoramento: "Monitorar sinais de sangramento. Monitorar exames: INR, hemoglobina e plaquetas" },
  { id: 46, nomeExibicao: "Clopidogrel 75 mg", nomeISMP: "Clopidogrel", apresentacao: "75 mg comprimido", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes", observacao: "Antiagregante plaquetário — mantido na classe antitrombótica (limítrofe)" },

  // Classe 9 — Bloqueadores neuromusculares
  { id: 47, nomeExibicao: "Atracúrio, besilato", nomeISMP: "ATRAcúrio, besilato", apresentacao: "10 mg/mL solução injetável intravenosa — ampola 2,5 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    riscos: "Parada respiratória, apneia prolongada e colapso cardiovascular",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória" },
  { id: 48, nomeExibicao: "Cisatracúrio, besilato", nomeISMP: "CISatracúrio, besilato", apresentacao: "2 mg/mL solução injetável — ampola 5 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    riscos: "Parada Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória" },
  { id: 49, nomeExibicao: "Rocurônio, brometo", nomeISMP: "ROcurônio, brometo", apresentacao: "10 mg/mL solução injetável — frasco ampola 5 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    riscos: "Taquicardia, hipotensão e broncoespasmo",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória" },
  { id: 50, nomeExibicao: "Pancurônio, brometo", nomeISMP: "PANcurônio, brometo", apresentacao: "2 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    riscos: "Parada Respiratória",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória" },
  { id: 51, nomeExibicao: "Suxametônio, cloreto", nomeISMP: "SUXametônio, cloreto", apresentacao: "100 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares",
    riscos: "Parada Respiratória, Bradicardia, Mialgia, Hipercalemia, Hipertermia Maligna",
    monitoramento: "Monitorar temperatura corporal. Monitorar pressão arterial, frequências cardíaca e respiratória" },

  // Classe 10 — NaCl hipertônico
  { id: 52, nomeExibicao: "Cloreto de sódio 20%", nomeISMP: "Cloreto de sódio 20%", apresentacao: "20% solução injetável — ampola 10 mL", sublista: "A", classeNumero: 10, classeNome: "Cloreto de sódio hipertônico injetável > 0,9%",
    riscos: "Hipernatremia, taquicardia, hipotensão, falência renal e edema pulmonar",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais" },

  // Classe 11 — Glicose hipertônica
  { id: 53, nomeExibicao: "Glicose 50%", nomeISMP: "GLIcose 50%", apresentacao: "50% solução injetável — ampola 10 mL", sublista: "A", classeNumero: 11, classeNome: "Glicose hipertônica ≥ 20%",
    riscos: "Hiperglicemia, Hipocalemia, Edema Pulmonar, Perda de Consciência",
    monitoramento: "Assegurar o controle glicêmico" },

  // Classe 12 — Inotrópicos EV
  { id: 54, nomeExibicao: "Deslanosídeo", nomeISMP: "DESlanosídeo", apresentacao: "0,2 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 12, classeNome: "Inotrópicos endovenosos",
    riscos: "Intoxicação digitálica: arritmia cardíaca, anorexia, náusea, vômitos, visão embaçada e desorientação",
    monitoramento: "Monitorar frequência cardíaca" },
  { id: 55, nomeExibicao: "Milrinona, lactato", nomeISMP: "MILrinona, lactato", apresentacao: "1 mg/mL solução injetável — ampola 10 mL", sublista: "A", classeNumero: 12, classeNome: "Inotrópicos endovenosos",
    riscos: "Arritmia e Hipotensão grave",
    monitoramento: "Monitorar Função cardíaca e pressão arterial" },

  // Classe 13 — Insulinas
  { id: 56, nomeExibicao: "Insulina humana NPH", nomeISMP: "Insulina humana NPH", apresentacao: "100 UI/mL suspensão injetável subcutânea — frasco ampola 10 mL", sublista: "A", classeNumero: 13, classeNome: "Insulina subcutânea e endovenosa",
    riscos: "Hipoglicemia grave, Encefalopatia, Edema pulmonar e Convulsão",
    monitoramento: "Assegurar o controle glicêmico conforme prescrição. Não administrar por via endovenosa." },
  { id: 57, nomeExibicao: "Insulina humana Regular", nomeISMP: "Insulina humana Regular", apresentacao: "100 UI/mL solução injetável subcutânea — frasco ampola 10 mL", sublista: "A", classeNumero: 13, classeNome: "Insulina subcutânea e endovenosa",
    riscos: "Hipoglicemia grave, Encefalopatia, Edema pulmonar e Convulsão",
    monitoramento: "Assegurar o controle glicêmico conforme prescrição. Se infusão contínua, monitorar conforme protocolo em terapia intensiva." },

  // Classe 14 — Via epidural/intratecal
  { id: 58, nomeExibicao: "Clonidina (epidural/intratecal)", nomeISMP: "CLONIdina", apresentacao: "150 mcg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 14, classeNome: "Medicamentos administrados por via epidural ou intratecal", observacao: "Os demais medicamentos de uso epidural/intratecal (anestésicos locais, fentanila, morfina) estão listados nas classes 3 e 4 com nota de dupla classificação" },

  // Classe 15 — Lipossomal
  { id: 59, nomeExibicao: "Anfotericina B lipossomal", nomeISMP: "Anfotericina B LIPOSsomal", apresentacao: "50 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 15, classeNome: "Medicamentos na forma lipossomal e seus correspondentes convencionais",
    riscos: "Lesão renal, Parada Cardíaca ou Cardiopulmonar",
    monitoramento: "Monitorizar o ECG, funções hepática e renal e potássio" },
  { id: 60, nomeExibicao: "Anfotericina B desoxicolato", nomeISMP: "Anfotericina B desoxicolato", apresentacao: "50 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 15, classeNome: "Medicamentos na forma lipossomal e seus correspondentes convencionais", observacao: "Forma convencional — incluída por ser o correspondente da forma lipossomal",
    riscos: "Lesão renal, Parada Cardíaca ou Cardiopulmonar",
    monitoramento: "Monitorizar o ECG, funções hepática e renal e potássio" },

  // Classe 16 — Sedativos orais crianças
  { id: 61, nomeExibicao: "Midazolam 15 mg (ampola 3 mL)", nomeISMP: "MIDazolam", apresentacao: "5 mg/mL (15 mg) solução injetável — ampola 3 mL", sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças", dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada",
    riscos: "Depressão do SNC, Hipotensão, Depressão respiratória, Parada respiratória, Encefalopatia hipóxica",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória" },
  { id: 62, nomeExibicao: "Midazolam 50 mg (ampola 10 mL)", nomeISMP: "MIDazolam", apresentacao: "5 mg/mL (50 mg) solução injetável — ampola 10 mL", sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças", dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada",
    riscos: "Depressão do SNC, Hipotensão, Depressão respiratória, Parada respiratória, Encefalopatia hipóxica",
    monitoramento: "Monitorar pressão arterial, frequência cardíaca, frequência respiratória" },
  { id: 63, nomeExibicao: "Diazepam", nomeISMP: "DIAzepam", apresentacao: "5 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças", dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada" },

  // Classe 17 — Sedativos EV
  { id: 64, nomeExibicao: "Dexmedetomidina", nomeISMP: "DexmedeTOMIDina", apresentacao: "100 mcg/mL solução injetável — frasco ampola 2 mL", sublista: "A", classeNumero: 17, classeNome: "Sedativos endovenosos de ação moderada", observacao: "Midazolam e diazepam também estão nesta classe — listados na Classe 16 com nota de dupla classificação",
    riscos: "Bradicardia, Hipotensão e Parada Cardíaca",
    monitoramento: "Monitorar sinais vitais durante a administração" },

  // Classe 20 — Nutrição parenteral
  { id: 65, nomeExibicao: "Bolsa de Nutrição Parenteral", nomeISMP: "Bolsa de Nutrição Parenteral", apresentacao: "Conforme prescrição individualizada — referendada pela Lista 6", sublista: "A", classeNumero: 20, classeNome: "Soluções de nutrição parenteral",
    riscos: "Taquicardia, anorexia, hipertrigliceridemia, hipertensão e reações alérgicas",
    monitoramento: "Monitorar temperatura corporal. Monitorar exames laboratoriais." },
  { id: 66, nomeExibicao: "Poliaminoácidos pediátrico", nomeISMP: "POLIaminoácidos", apresentacao: "100 mg/mL solução injetável para uso pediátrico — frasco 100 mL", sublista: "A", classeNumero: 20, classeNome: "Soluções de nutrição parenteral" },

  // Classe 21 — Sulfonilureias
  { id: 67, nomeExibicao: "Glibenclamida 5 mg", nomeISMP: "gliBENclamida", apresentacao: "5 mg comprimido", sublista: "A", classeNumero: 21, classeNome: "Sulfonilureias de uso oral" },

  // ── SUBLISTA B ─────────────────────────────────────────────────────────────

  // Antiarrítmicos
  { id: 68, nomeExibicao: "Adenosina", nomeISMP: "Adenosina", apresentacao: "3 mg/mL solução injetável intravenosa — ampola 2 mL", sublista: "B", classeNome: "Antiarrítmicos", subgrupo: "Antiarrítmicos",
    riscos: "Arritmia Cardíaca",
    monitoramento: "Frequência cardíaca, pressão arterial" },
  { id: 69, nomeExibicao: "Digoxina 0,25 mg", nomeISMP: "Digoxina", apresentacao: "0,25 mg comprimido", sublista: "B", classeNome: "Antiarrítmicos", subgrupo: "Antiarrítmicos",
    riscos: "Taquicardia, Bloqueio cardíaco",
    monitoramento: "Controlar os níveis séricos de potássio, cálcio e magnésio. Frequência cardíaca, pressão arterial." },

  // Vasodilatores
  { id: 70, nomeExibicao: "Alprostadil 20 mcg", nomeISMP: "Alprostadil", apresentacao: "20 mcg pó liofílico para solução injetável — frasco ampola", sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores",
    riscos: "Apneia, Hipotensão, Bradicardia, Parada respiratória, Febre, Erupções cutâneas",
    monitoramento: "Pressão arterial, frequência respiratória, frequência cardíaca, temperatura e sinais de infecção. Monitorar de perto os sinais e sintomas de hiperplasia antral e obstrução da saída gástrica em neonatos recebendo terapia por mais de 120 horas" },
  { id: 71, nomeExibicao: "Nitroglicerina", nomeISMP: "NitroGLICERINA", apresentacao: "5 mg/mL solução injetável — ampola 10 mL", sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores",
    riscos: "Aumento da pressão intracraniana, hipotensão, taquicardia, síncope, dispneia, bloqueio cardíaco, bradicardia, paralisia",
    monitoramento: "Monitorar rigorosamente a pressão arterial e frequência cardíaca" },
  { id: 72, nomeExibicao: "Nitroprussiato de sódio", nomeISMP: "NitroPRUSSETO de sódio", apresentacao: "25 mg/mL solução injetável — ampola 2 mL", sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores",
    riscos: "Toxicidade por cianeto. Hipotensão grave, taquicardia, palpitações, bradicardia",
    monitoramento: "Monitorar rigorosamente a pressão arterial e a frequência cardíaca" },

  // Eletrólitos
  { id: 73, nomeExibicao: "Bicarbonato de sódio 8,4% (ampola 10 mL)", nomeISMP: "Bicarbonato de sódio 8,4%", apresentacao: "8,4% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    riscos: "Hipocalemia, Alcalose metabólica, Hipertonia muscular e Tetania",
    monitoramento: "Monitorar gasometria arterial" },
  { id: 74, nomeExibicao: "Bicarbonato de sódio 8,4% (sistema fechado 250 mL)", nomeISMP: "Bicarbonato de sódio 8,4%", apresentacao: "8,4% solução injetável sistema fechado — frasco 250 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    riscos: "Hipocalemia, Alcalose metabólica, Hipertonia muscular e Tetania",
    monitoramento: "Monitorar gasometria arterial" },
  { id: 75, nomeExibicao: "Cloreto de potássio 19,1%", nomeISMP: "Cloreto de potássio 19,1%", apresentacao: "19,1% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    riscos: "Parada Cardíaca",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais" },
  { id: 76, nomeExibicao: "Gluconato de cálcio 10%", nomeISMP: "Gluconato de cálcio 10%", apresentacao: "100 mg/mL (10%) solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    riscos: "Arritmia, bradicardia, parada cardíaca, diminuição da pressão arterial, síncope, vasodilatação",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais" },
  { id: 77, nomeExibicao: "Sulfato de magnésio 10%", nomeISMP: "Sulfato de magnésio 10%", apresentacao: "10% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    riscos: "Distúrbios eletrolíticos, Alterações cardíacas",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais" },
  { id: 78, nomeExibicao: "Sulfato de magnésio 50%", nomeISMP: "Sulfato de magnésio 50%", apresentacao: "50% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos",
    riscos: "Distúrbios eletrolíticos, Alterações cardíacas",
    monitoramento: "Administrar somente diluído. Não administrar em bolus. Monitorar exames laboratoriais (eletrólitos). Monitorar sinais vitais" },

  // Antimicrobianos
  { id: 79, nomeExibicao: "Benzilpenicilina benzatina 1.200.000 UI", nomeISMP: "Benzilpenicilina BENZAtina", apresentacao: "1.200.000 UI pó liofílico para suspensão injetável intramuscular — frasco ampola", sublista: "B", classeNome: "Antimicrobianos", subgrupo: "Antimicrobianos",
    riscos: "Parada Cardiovascular e Morte, se administrado por via endovenosa",
    monitoramento: "Monitorar reações de hipersensibilidade, incluindo anafilaxia" },
  { id: 80, nomeExibicao: "Benzilpenicilina potássica 5.000.000 UI", nomeISMP: "Benzilpenicilina POTÁSsica", apresentacao: "5.000.000 UI pó liofílico para solução injetável intravenosa — frasco ampola", sublista: "B", classeNome: "Antimicrobianos", subgrupo: "Antimicrobianos",
    riscos: "Encefalopatia, Hiperpotassemia, Hiper-reflexia, Convulsão, Coma, Arritmia cardíaca, Parada cardíaca",
    monitoramento: "Monitorar reações de hipersensibilidade, incluindo anafilaxia" },

  // Uterotônicos
  { id: 81, nomeExibicao: "Metilergometrina", nomeISMP: "METILergometrina", apresentacao: "0,2 mg/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    riscos: "Reação cardiovascular e neurológica",
    monitoramento: "Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia." },
  { id: 82, nomeExibicao: "Misoprostol 25 mcg", nomeISMP: "Misoprostol", apresentacao: "25 mcg comprimido vaginal", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    riscos: "Hemorragia",
    monitoramento: "Monitorar atividade uterina, vitalidade fetal, dilatação cervical e esvaecimento do colo. Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia." },
  { id: 83, nomeExibicao: "Misoprostol 200 mcg", nomeISMP: "Misoprostol", apresentacao: "200 mcg comprimido vaginal", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    riscos: "Hemorragia",
    monitoramento: "Monitorar atividade uterina, vitalidade fetal, dilatação cervical e esvaecimento do colo. Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia." },
  { id: 84, nomeExibicao: "Ocitocina 5 UI/mL", nomeISMP: "OCItocina", apresentacao: "5 UI/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos",
    riscos: "Arritmia, Hipotensão, taquicardia, coagulação intravascular disseminada no pós-parto (CIVD), superestímulo uterino que pode causar sofrimento e morte fetal e intoxicação hídrica",
    monitoramento: "Monitorar atividade uterina, vitalidade fetal, dilatação cervical e esvaecimento do colo. Resposta uterina, hemorragia, pressão arterial. Frequência cardíaca. Hemorragia." },

  // Drogas Vasoativas e Vasopressina
  { id: 85, nomeExibicao: "Vasopressina", nomeISMP: "VASopressina", apresentacao: "20 UI/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Drogas Vasoativas e Vasopressina", subgrupo: "Drogas Vasoativas e Vasopressina",
    riscos: "Anafilaxia, palidez perioral, arritmias, angina, isquemia do miocárdio, gangrena e tremor",
    monitoramento: "Monitorar débito cardíaco, débito urinário e perfusão periférica. Monitorar pressão arterial e frequência cardíaca. Atentar-se à concentração da solução e tempo de infusão. Monitorar exames laboratoriais: eletrólitos e creatinina" },

  // Outros
  { id: 86, nomeExibicao: "Atropina 0,25 mg/mL", nomeISMP: "Atropina", apresentacao: "0,25 mg/mL solução injetável intravenosa — ampola 1 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 87, nomeExibicao: "Fenitoína sódica", nomeISMP: "FENIToína sódica", apresentacao: "50 mg/mL solução injetável — ampola 5 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 88, nomeExibicao: "Fenobarbital", nomeISMP: "FENObarbital", apresentacao: "100 mg/mL solução injetável intravenosa — ampola 2 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 89, nomeExibicao: "Flumazenil", nomeISMP: "FLUmazenil", apresentacao: "0,1 mg/mL solução injetável — ampola 5 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 90, nomeExibicao: "Naloxona 0,4 mg/mL", nomeISMP: "NALOxona", apresentacao: "0,4 mg/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 91, nomeExibicao: "Prometazina", nomeISMP: "ProMETAzina", apresentacao: "25 mg/mL solução injetável — ampola 2 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 92, nomeExibicao: "Ácido tranexâmico", nomeISMP: "Ácido tranexâmico", apresentacao: "50 mg/mL solução injetável intravenosa — ampola 5 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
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
