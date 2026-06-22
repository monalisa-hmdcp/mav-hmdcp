import { MavItem } from "@/data/mavs";
import { AlertTriangle, Info } from "lucide-react";

interface DrugDetailProps {
  item: MavItem | null;
  onBack?: () => void;
}

export function DrugDetail({ item, onBack }: DrugDetailProps) {
  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-8 py-16 text-muted-foreground select-none">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Info className="w-8 h-8 opacity-40" />
        </div>
        <p className="text-base font-medium">Selecione um medicamento</p>
        <p className="text-sm mt-1 opacity-70">As informações aparecerão aqui</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      {/* Back button (mobile only) */}
      {onBack && (
        <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-3 flex items-center gap-2 md:hidden">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar à lista
          </button>
        </div>
      )}

      <div className="p-5 sm:p-8 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start gap-3 flex-wrap mb-1">
            <span className="inline-flex items-center gap-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide">
              <AlertTriangle className="w-3 h-3" />
              MAV
            </span>
            <span className="inline-flex items-center bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded">
              Sublista {item.sublista}
              {item.classeNumero ? ` — Classe ${item.classeNumero}` : ""}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mt-3 leading-tight break-words">
            <ISMPName name={item.nomeISMP} />
          </h1>
          <p className="text-xs text-muted-foreground mt-1 italic">
            (formatação ISMP: letras maiúsculas destacam parte do nome para diferenciação)
          </p>
        </div>

        {/* Info cards */}
        <div className="space-y-4">
          {/* Apresentação */}
          <InfoCard label="Apresentação farmacêutica" color="blue">
            <p className="text-sm font-medium text-foreground">{item.apresentacao}</p>
          </InfoCard>

          {/* Classificação */}
          <InfoCard label="Classificação" color="teal">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                Sublista {item.sublista}
                {item.classeNumero ? ` — Classe ${item.classeNumero}` : ""}
              </p>
              <p className="text-sm text-muted-foreground">{item.classeNome}</p>
            </div>
          </InfoCard>

          {/* Riscos */}
          {item.riscos && (
            <InfoCard label="⚠ Riscos" color="red">
              <p className="text-sm text-foreground">{item.riscos}</p>
            </InfoCard>
          )}

          {/* Monitoramento */}
          {item.monitoramento && (
            <InfoCard label="Monitoramento" color="green">
              <p className="text-sm text-foreground">{item.monitoramento}</p>
            </InfoCard>
          )}

          {/* Dupla classificação */}
          {item.dualClassificacao && (
            <InfoCard label="Dupla classificação" color="amber">
              <p className="text-sm text-foreground">{item.dualClassificacao}</p>
            </InfoCard>
          )}

          {/* Observação */}
          {item.observacao && (
            <InfoCard label="Observação" color="gray">
              <p className="text-sm text-foreground">{item.observacao}</p>
            </InfoCard>
          )}

          {/* Source */}
          <div className="border border-border rounded-lg p-4 bg-muted/30 mt-6">
            <p className="text-xs text-muted-foreground leading-relaxed">
              <strong>Fonte:</strong> Lista MAV Institucional — Hospital da Mulher D. Creuza Pires — HUAC-UFCG/EBSERH.
              Classificação conforme <strong>Lista ISMP Brasil 2019</strong> e acréscimos institucionais.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  label,
  color,
  children,
}: {
  label: string;
  color: "blue" | "teal" | "red" | "green" | "amber" | "gray";
  children: React.ReactNode;
}) {
  const colors: Record<string, string> = {
    blue:  "border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20",
    teal:  "border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-900/20",
    red:   "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20",
    green: "border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20",
    amber: "border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20",
    gray:  "border-border bg-muted/40",
  };
  const labelColors: Record<string, string> = {
    blue:  "text-blue-700 dark:text-blue-400",
    teal:  "text-teal-700 dark:text-teal-400",
    red:   "text-red-700 dark:text-red-400",
    green: "text-green-700 dark:text-green-500",
    amber: "text-amber-700 dark:text-amber-500",
    gray:  "text-muted-foreground",
  };

  return (
    <div className={`border rounded-lg p-4 ${colors[color]}`}>
      <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${labelColors[color]}`}>{label}</p>
      {children}
    </div>
  );
}

function ISMPName({ name }: { name: string }) {
  const parts: { text: string; isUpper: boolean }[] = [];
  let current = "";
  let inUpper = false;

  for (let i = 0; i < name.length; i++) {
    const char = name[i];
    const isUpper = char >= "A" && char <= "Z";

    if (i === 0) {
      inUpper = isUpper;
      current = char;
    } else if (isUpper === inUpper || !/[a-zA-Z]/.test(char)) {
      current += char;
    } else {
      parts.push({ text: current, isUpper: inUpper });
      current = char;
      inUpper = isUpper;
    }
  }
  if (current) parts.push({ text: current, isUpper: inUpper });

  return (
    <>
      {parts.map((p, i) =>
        p.isUpper && /[A-Z]{2,}/.test(p.text) ? (
          <span key={i} className="text-primary font-extrabold">
            {p.text}
          </span>
        ) : (
          <span key={i}>{p.text}</span>
        )
      )}
    </>
  );
}
