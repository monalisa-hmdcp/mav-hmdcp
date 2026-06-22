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
}

export const mavData: MavItem[] = [
  // ── SUBLISTA A ─────────────────────────────────────────────────────────────

  // Classe 1 — Agonistas adrenérgicos endovenosos
  { id: 1, nomeExibicao: "Epinefrina (adrenalina)", nomeISMP: "EPINEFrina (adrenalina)", apresentacao: "1 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos" },
  { id: 2, nomeExibicao: "Norepinefrina (noradrenalina)", nomeISMP: "NOREPINEFrina (noradrenalina)", apresentacao: "2 mg/mL solução injetável — ampola 4 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos" },
  { id: 3, nomeExibicao: "Dopamina", nomeISMP: "DOPAmina", apresentacao: "5 mg/mL solução injetável — ampola 10 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos" },
  { id: 4, nomeExibicao: "Dobutamina", nomeISMP: "DOBUTAmina", apresentacao: "12,5 mg/mL solução injetável — ampola 20 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos" },
  { id: 5, nomeExibicao: "Etilfefrina", nomeISMP: "ETILEfrina", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos" },
  { id: 6, nomeExibicao: "Efedrina", nomeISMP: "EFEdrina", apresentacao: "50 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos" },
  { id: 7, nomeExibicao: "Metaraminol", nomeISMP: "METAraminol", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 1, classeNome: "Agonistas adrenérgicos endovenosos" },

  // Classe 2 — Água estéril
  { id: 8, nomeExibicao: "Água para injeção 500 mL", nomeISMP: "Água para injeção", apresentacao: "500 mL", sublista: "A", classeNumero: 2, classeNome: "Água estéril para injeção, inalação e irrigação em embalagens ≥ 100 mL" },

  // Classe 3 — Analgésicos opioides
  { id: 9, nomeExibicao: "Alfentanila", nomeISMP: "ALFENtanila", apresentacao: "0,544 mg/mL solução injetável intravenosa — ampola 5 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 10, nomeExibicao: "Fentanila (epidural, IV e IM)", nomeISMP: "FENTAnila", apresentacao: "50 mcg/mL solução injetável epidural, IV e IM — ampola 2 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },
  { id: 11, nomeExibicao: "Fentanila (IV e IM)", nomeISMP: "FENTAnila", apresentacao: "50 mcg/mL solução injetável IV e IM — ampola 10 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 12, nomeExibicao: "Morfina intratecal/epidural s.c.", nomeISMP: "MORFina", apresentacao: "0,2 mg/mL solução injetável intratecal e epidural sem conservante — ampola 1 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },
  { id: 13, nomeExibicao: "Morfina", nomeISMP: "MORFina", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 14, nomeExibicao: "Nalbufina", nomeISMP: "NALBUfina", apresentacao: "10 mg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 15, nomeExibicao: "Petidina (meperidina)", nomeISMP: "PETIdina (meperidina)", apresentacao: "50 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 16, nomeExibicao: "Remifentanila", nomeISMP: "REMIfentanila", apresentacao: "2 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 17, nomeExibicao: "Tramadol", nomeISMP: "TRAMAdol", apresentacao: "100 mg solução injetável — ampola 2 mL", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 18, nomeExibicao: "Metadona 10 mg", nomeISMP: "METAdona", apresentacao: "10 mg comprimido", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },
  { id: 19, nomeExibicao: "Metadona 5 mg", nomeISMP: "METAdona", apresentacao: "5 mg comprimido", sublista: "A", classeNumero: 3, classeNome: "Analgésicos opioides endovenosos, transdérmicos e de uso oral" },

  // Classe 4 — Anestésicos gerais, inalatórios e EV
  { id: 20, nomeExibicao: "Propofol", nomeISMP: "Propofol", apresentacao: "10 mg/mL emulsão injetável — ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 21, nomeExibicao: "Escetamina (ampola 2 mL)", nomeISMP: "EScetamina", apresentacao: "50 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 16 — Sedativos de uso oral de ação mínima ou moderada para crianças" },
  { id: 22, nomeExibicao: "Escetamina (frasco 10 mL)", nomeISMP: "EScetamina", apresentacao: "50 mg/mL solução injetável — frasco ampola 10 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 16 — Sedativos de uso oral de ação mínima ou moderada para crianças" },
  { id: 23, nomeExibicao: "Etomidato", nomeISMP: "ETomidato", apresentacao: "2 mg/mL solução injetável — ampola 10 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 24, nomeExibicao: "Lidocaína 2% (ampola 5 mL)", nomeISMP: "LIDOcaína 2%", apresentacao: "20 mg/mL (2%) solução injetável — ampola 5 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", observacao: "Dupla classificação clínica: anestésico local e antiarrítmico" },
  { id: 25, nomeExibicao: "Lidocaína 2% (frasco 20 mL)", nomeISMP: "LIDOcaína 2%", apresentacao: "20 mg/mL (2%) solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", observacao: "Dupla classificação clínica: anestésico local e antiarrítmico" },
  { id: 26, nomeExibicao: "Lidocaína 2% + Epinefrina", nomeISMP: "LIDOcaína 2% + EPINEFrina", apresentacao: "20 mg/mL (2%) + 0,005 mg/mL solução injetável — ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 27, nomeExibicao: "Lidocaína 10% aerossol", nomeISMP: "LIDOcaína 10%", apresentacao: "100 mg/mL (10%) solução aerossol — frasco 50 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 28, nomeExibicao: "Sevoflurano (frasco 100 mL)", nomeISMP: "SEVOflurano", apresentacao: "1 mL/mL solução inalatória — frasco 100 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 29, nomeExibicao: "Sevoflurano (frasco 250 mL)", nomeISMP: "SEVOflurano", apresentacao: "1 mL/mL solução inalatória — frasco 250 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 30, nomeExibicao: "Isoflurano", nomeISMP: "ISOFlurano", apresentacao: "1 mL/mL solução inalatória — frasco 240 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 31, nomeExibicao: "Levobupivacaína 0,5%", nomeISMP: "LEVOBUpivacaína 0,5%", apresentacao: "5 mg/mL (0,5%) solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },
  { id: 32, nomeExibicao: "Levobupivacaína 0,5% + Epinefrina", nomeISMP: "LEVOBUpivacaína 0,5% + EPINEFrina", apresentacao: "5 mg/mL (0,5%) + 0,005 mg/mL solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },
  { id: 33, nomeExibicao: "Bupivacaína 0,5%", nomeISMP: "BUPIvacaína 0,5%", apresentacao: "5 mg/mL (0,5%) solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 34, nomeExibicao: "Bupivacaína 0,5% + Glicose 8% (intratecal)", nomeISMP: "BUPIvacaína 0,5% + glicose 8%", apresentacao: "5 mg/mL (0,5%) + 80 mg/mL (8%) solução injetável intratecal — ampola 4 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },
  { id: 35, nomeExibicao: "Bupivacaína 0,5% + Epinefrina", nomeISMP: "BUPIvacaína 0,5% + EPINEFrina", apresentacao: "5 mg/mL (0,5%) + 0,005 mg/mL solução injetável — frasco ampola 20 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos" },
  { id: 36, nomeExibicao: "Bupivacaína 0,5% isobárica (intratecal)", nomeISMP: "BUPIvacaína 0,5% isobárica", apresentacao: "5 mg/mL (0,5%) solução injetável intratecal isobárica — ampola 4 mL", sublista: "A", classeNumero: 4, classeNome: "Anestésicos gerais, inalatórios e endovenosos", dualClassificacao: "Também classificada em: Classe 14 — Medicamentos por via epidural ou intratecal" },

  // Classe 5 — Antagonistas adrenérgicos EV
  { id: 37, nomeExibicao: "Metoprolol", nomeISMP: "METOprolol", apresentacao: "1 mg/mL solução injetável — ampola 5 mL", sublista: "A", classeNumero: 5, classeNome: "Antagonistas adrenérgicos endovenosos" },

  // Classe 6 — Antiarrítmicos EV
  { id: 38, nomeExibicao: "Amiodarona", nomeISMP: "AmioDARONA", apresentacao: "50 mg/mL solução injetável intravenosa — ampola 3 mL", sublista: "A", classeNumero: 6, classeNome: "Antiarrítmicos endovenosos" },
  { id: 39, nomeExibicao: "Esmolol", nomeISMP: "ESMOLol", apresentacao: "10 mg/mL solução injetável — frasco ampola 10 mL", sublista: "A", classeNumero: 6, classeNome: "Antiarrítmicos endovenosos" },

  // Classe 8 — Antitrombóticos
  { id: 40, nomeExibicao: "Heparina sódica SC (0,25 mL)", nomeISMP: "HEparina sódica", apresentacao: "5.000 UI/0,25 mL solução injetável subcutânea — ampola 0,25 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes" },
  { id: 41, nomeExibicao: "Heparina sódica EV (frasco 5 mL)", nomeISMP: "HEparina sódica", apresentacao: "5.000 UI/mL solução injetável intravenosa — frasco ampola 5 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes" },
  { id: 42, nomeExibicao: "Enoxaparina 40 mg", nomeISMP: "ENOXAparina sódica", apresentacao: "40 mg solução injetável subcutânea — seringa 0,4 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes" },
  { id: 43, nomeExibicao: "Enoxaparina 60 mg", nomeISMP: "ENOXAparina sódica", apresentacao: "60 mg solução injetável subcutânea — seringa 0,6 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes" },
  { id: 44, nomeExibicao: "Enoxaparina 80 mg", nomeISMP: "ENOXAparina sódica", apresentacao: "80 mg solução injetável subcutânea — seringa 0,8 mL", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes" },
  { id: 45, nomeExibicao: "Varfarina 5 mg", nomeISMP: "Varfarina", apresentacao: "5 mg comprimido", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes" },
  { id: 46, nomeExibicao: "Clopidogrel 75 mg", nomeISMP: "Clopidogrel", apresentacao: "75 mg comprimido", sublista: "A", classeNumero: 8, classeNome: "Antitrombóticos — Anticoagulantes", observacao: "Antiagregante plaquetário — mantido na classe antitrombótica (limítrofe)" },

  // Classe 9 — Bloqueadores neuromusculares
  { id: 47, nomeExibicao: "Atracúrio, besilato", nomeISMP: "ATRAcúrio, besilato", apresentacao: "10 mg/mL solução injetável intravenosa — ampola 2,5 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares" },
  { id: 48, nomeExibicao: "Cisatracúrio, besilato", nomeISMP: "CISatracúrio, besilato", apresentacao: "2 mg/mL solução injetável — ampola 5 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares" },
  { id: 49, nomeExibicao: "Rocurônio, brometo", nomeISMP: "ROcurônio, brometo", apresentacao: "10 mg/mL solução injetável — frasco ampola 5 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares" },
  { id: 50, nomeExibicao: "Pancurônio, brometo", nomeISMP: "PANcurônio, brometo", apresentacao: "2 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares" },
  { id: 51, nomeExibicao: "Suxametônio, cloreto", nomeISMP: "SUXametônio, cloreto", apresentacao: "100 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 9, classeNome: "Bloqueadores neuromusculares" },

  // Classe 10 — NaCl hipertônico
  { id: 52, nomeExibicao: "Cloreto de sódio 20%", nomeISMP: "Cloreto de sódio 20%", apresentacao: "20% solução injetável — ampola 10 mL", sublista: "A", classeNumero: 10, classeNome: "Cloreto de sódio hipertônico injetável > 0,9%" },

  // Classe 11 — Glicose hipertônica
  { id: 53, nomeExibicao: "Glicose 50%", nomeISMP: "GLIcose 50%", apresentacao: "50% solução injetável — ampola 10 mL", sublista: "A", classeNumero: 11, classeNome: "Glicose hipertônica ≥ 20%" },

  // Classe 12 — Inotrópicos EV
  { id: 54, nomeExibicao: "Deslanosídeo", nomeISMP: "DESlanosídeo", apresentacao: "0,2 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 12, classeNome: "Inotrópicos endovenosos" },
  { id: 55, nomeExibicao: "Milrinona, lactato", nomeISMP: "MILrinona, lactato", apresentacao: "1 mg/mL solução injetável — ampola 10 mL", sublista: "A", classeNumero: 12, classeNome: "Inotrópicos endovenosos" },

  // Classe 13 — Insulinas
  { id: 56, nomeExibicao: "Insulina humana NPH", nomeISMP: "Insulina humana NPH", apresentacao: "100 UI/mL suspensão injetável subcutânea — frasco ampola 10 mL", sublista: "A", classeNumero: 13, classeNome: "Insulina subcutânea e endovenosa" },
  { id: 57, nomeExibicao: "Insulina humana Regular", nomeISMP: "Insulina humana Regular", apresentacao: "100 UI/mL solução injetável subcutânea — frasco ampola 10 mL", sublista: "A", classeNumero: 13, classeNome: "Insulina subcutânea e endovenosa" },

  // Classe 14 — Via epidural/intratecal (item exclusivo desta classe: clonidina)
  { id: 58, nomeExibicao: "Clonidina (epidural/intratecal)", nomeISMP: "CLONIdina", apresentacao: "150 mcg/mL solução injetável — ampola 1 mL", sublista: "A", classeNumero: 14, classeNome: "Medicamentos administrados por via epidural ou intratecal", observacao: "Os demais medicamentos de uso epidural/intratecal (anestésicos locais, fentanila, morfina) estão listados nas classes 3 e 4 com nota de dupla classificação" },

  // Classe 15 — Lipossomal
  { id: 59, nomeExibicao: "Anfotericina B lipossomal", nomeISMP: "Anfotericina B LIPOSsomal", apresentacao: "50 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 15, classeNome: "Medicamentos na forma lipossomal e seus correspondentes convencionais" },
  { id: 60, nomeExibicao: "Anfotericina B desoxicolato", nomeISMP: "Anfotericina B desoxicolato", apresentacao: "50 mg pó liofílico para solução injetável — frasco ampola", sublista: "A", classeNumero: 15, classeNome: "Medicamentos na forma lipossomal e seus correspondentes convencionais", observacao: "Forma convencional — incluída por ser o correspondente da forma lipossomal" },

  // Classe 16 — Sedativos orais crianças
  { id: 61, nomeExibicao: "Midazolam 15 mg (ampola 3 mL)", nomeISMP: "MIDazolam", apresentacao: "5 mg/mL (15 mg) solução injetável — ampola 3 mL", sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças", dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada" },
  { id: 62, nomeExibicao: "Midazolam 50 mg (ampola 10 mL)", nomeISMP: "MIDazolam", apresentacao: "5 mg/mL (50 mg) solução injetável — ampola 10 mL", sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças", dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada" },
  { id: 63, nomeExibicao: "Diazepam", nomeISMP: "DIAzepam", apresentacao: "5 mg/mL solução injetável — ampola 2 mL", sublista: "A", classeNumero: 16, classeNome: "Sedativos de uso oral de ação mínima ou moderada para crianças", dualClassificacao: "Também classificado em: Classe 17 — Sedativos endovenosos de ação moderada" },

  // Classe 17 — Sedativos EV (item exclusivo: dexmedetomidina)
  { id: 64, nomeExibicao: "Dexmedetomidina", nomeISMP: "DexmedeTOMIDina", apresentacao: "100 mcg/mL solução injetável — frasco ampola 2 mL", sublista: "A", classeNumero: 17, classeNome: "Sedativos endovenosos de ação moderada", observacao: "Midazolam e diazepam também estão nesta classe — listados na Classe 16 com nota de dupla classificação" },

  // Classe 20 — Nutrição parenteral
  { id: 65, nomeExibicao: "Bolsa de Nutrição Parenteral", nomeISMP: "Bolsa de Nutrição Parenteral", apresentacao: "Conforme prescrição individualizada — referendada pela Lista 6", sublista: "A", classeNumero: 20, classeNome: "Soluções de nutrição parenteral" },
  { id: 66, nomeExibicao: "Poliaminoácidos pediátrico", nomeISMP: "POLIaminoácidos", apresentacao: "100 mg/mL solução injetável para uso pediátrico — frasco 100 mL", sublista: "A", classeNumero: 20, classeNome: "Soluções de nutrição parenteral" },

  // Classe 21 — Sulfonilureias
  { id: 67, nomeExibicao: "Glibenclamida 5 mg", nomeISMP: "gliBENclamida", apresentacao: "5 mg comprimido", sublista: "A", classeNumero: 21, classeNome: "Sulfonilureias de uso oral" },

  // ── SUBLISTA B ─────────────────────────────────────────────────────────────

  // Antiarrítmicos
  { id: 68, nomeExibicao: "Adenosina", nomeISMP: "Adenosina", apresentacao: "3 mg/mL solução injetável intravenosa — ampola 2 mL", sublista: "B", classeNome: "Antiarrítmicos", subgrupo: "Antiarrítmicos" },
  { id: 69, nomeExibicao: "Digoxina 0,25 mg", nomeISMP: "Digoxina", apresentacao: "0,25 mg comprimido", sublista: "B", classeNome: "Antiarrítmicos", subgrupo: "Antiarrítmicos" },

  // Vasodilatores
  { id: 70, nomeExibicao: "Alprostadil 20 mcg", nomeISMP: "Alprostadil", apresentacao: "20 mcg pó liofílico para solução injetável — frasco ampola", sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores" },
  { id: 71, nomeExibicao: "Nitroglicerina", nomeISMP: "NitroGLICERINA", apresentacao: "5 mg/mL solução injetável — ampola 10 mL", sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores" },
  { id: 72, nomeExibicao: "Nitroprussiato de sódio", nomeISMP: "NitroPRUSSETO de sódio", apresentacao: "25 mg/mL solução injetável — ampola 2 mL", sublista: "B", classeNome: "Vasodilatores", subgrupo: "Vasodilatores" },

  // Eletrólitos
  { id: 73, nomeExibicao: "Bicarbonato de sódio 8,4% (ampola 10 mL)", nomeISMP: "Bicarbonato de sódio 8,4%", apresentacao: "8,4% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos" },
  { id: 74, nomeExibicao: "Bicarbonato de sódio 8,4% (sistema fechado 250 mL)", nomeISMP: "Bicarbonato de sódio 8,4%", apresentacao: "8,4% solução injetável sistema fechado — frasco 250 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos" },
  { id: 75, nomeExibicao: "Cloreto de potássio 19,1%", nomeISMP: "Cloreto de potássio 19,1%", apresentacao: "19,1% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos" },
  { id: 76, nomeExibicao: "Gluconato de cálcio 10%", nomeISMP: "Gluconato de cálcio 10%", apresentacao: "100 mg/mL (10%) solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos" },
  { id: 77, nomeExibicao: "Sulfato de magnésio 10%", nomeISMP: "Sulfato de magnésio 10%", apresentacao: "10% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos" },
  { id: 78, nomeExibicao: "Sulfato de magnésio 50%", nomeISMP: "Sulfato de magnésio 50%", apresentacao: "50% solução injetável — ampola 10 mL", sublista: "B", classeNome: "Eletrólitos", subgrupo: "Eletrólitos" },

  // Antimicrobianos
  { id: 79, nomeExibicao: "Benzilpenicilina benzatina 1.200.000 UI", nomeISMP: "Benzilpenicilina BENZAtina", apresentacao: "1.200.000 UI pó liofílico para suspensão injetável intramuscular — frasco ampola", sublista: "B", classeNome: "Antimicrobianos", subgrupo: "Antimicrobianos" },
  { id: 80, nomeExibicao: "Benzilpenicilina potássica 5.000.000 UI", nomeISMP: "Benzilpenicilina POTÁSsica", apresentacao: "5.000.000 UI pó liofílico para solução injetável intravenosa — frasco ampola", sublista: "B", classeNome: "Antimicrobianos", subgrupo: "Antimicrobianos" },

  // Uterotônicos
  { id: 81, nomeExibicao: "Metilergometrina", nomeISMP: "METILergometrina", apresentacao: "0,2 mg/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos" },
  { id: 82, nomeExibicao: "Misoprostol 25 mcg", nomeISMP: "Misoprostol", apresentacao: "25 mcg comprimido vaginal", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos" },
  { id: 83, nomeExibicao: "Misoprostol 200 mcg", nomeISMP: "Misoprostol", apresentacao: "200 mcg comprimido vaginal", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos" },
  { id: 84, nomeExibicao: "Ocitocina 5 UI/mL", nomeISMP: "OCItocina", apresentacao: "5 UI/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Uterotônicos", subgrupo: "Uterotônicos" },

  // Drogas Vasoativas e Vasopressina
  { id: 85, nomeExibicao: "Vasopressina", nomeISMP: "VASopressina", apresentacao: "20 UI/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Drogas Vasoativas e Vasopressina", subgrupo: "Drogas Vasoativas e Vasopressina" },

  // Sem classificação correspondente
  { id: 86, nomeExibicao: "Atropina 0,25 mg/mL", nomeISMP: "Atropina", apresentacao: "0,25 mg/mL solução injetável intravenosa — ampola 1 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 87, nomeExibicao: "Fenitoína sódica", nomeISMP: "FENIToína sódica", apresentacao: "50 mg/mL solução injetável — ampola 5 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 88, nomeExibicao: "Fenobarbital", nomeISMP: "FENObarbital", apresentacao: "100 mg/mL solução injetável intravenosa — ampola 2 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 89, nomeExibicao: "Flumazenil", nomeISMP: "FLUmazenil", apresentacao: "0,1 mg/mL solução injetável — ampola 5 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 90, nomeExibicao: "Naloxona 0,4 mg/mL", nomeISMP: "NALOxona", apresentacao: "0,4 mg/mL solução injetável — ampola 1 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 91, nomeExibicao: "Prometazina", nomeISMP: "ProMETAzina", apresentacao: "25 mg/mL solução injetável — ampola 2 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
  { id: 92, nomeExibicao: "Ácido tranexâmico", nomeISMP: "Ácido tranexâmico", apresentacao: "50 mg/mL solução injetável intravenosa — ampola 5 mL", sublista: "B", classeNome: "Outros (sem classificação correspondente)", subgrupo: "Outros" },
];

// Grouped structure for sidebar rendering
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
  const groupA: ClassGroup[] = [];
  const groupB: ClassGroup[] = [];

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

  // Sort A by classeNumero
  const sortedA = Array.from(aMap.values()).sort((a, b) => (a.classeNumero ?? 0) - (b.classeNumero ?? 0));
  groupA.push(...sortedA);
  groupB.push(...bMap.values());

  return [
    { sublista: "A", classes: groupA },
    { sublista: "B", classes: groupB },
  ];
}
