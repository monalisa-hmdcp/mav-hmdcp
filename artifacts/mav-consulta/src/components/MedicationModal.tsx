import { Medication } from "@/data/mavs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  AlertTriangle, 
  Activity, 
  ShieldAlert, 
  Pill, 
  Cross,
  FileText
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MedicationModalProps {
  medication: Medication | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MedicationModal({ medication, isOpen, onClose }: MedicationModalProps) {
  if (!medication) return null;

  const isMuitoAlto = medication.nivelRisco === "Muito Alto";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col p-0 overflow-hidden gap-0">
        <div className="p-6 pb-4 bg-muted/30">
          <DialogHeader>
            <div className="flex justify-between items-start mb-2">
              <DialogTitle className="text-2xl font-bold text-primary">
                {medication.nome}
              </DialogTitle>
              <Badge 
                variant={isMuitoAlto ? "destructive" : "default"} 
                className={`font-semibold text-sm px-3 py-1 ${!isMuitoAlto ? 'bg-amber-500 hover:bg-amber-600 text-amber-950' : ''}`}
              >
                Risco {medication.nivelRisco}
              </Badge>
            </div>
            <DialogDescription className="text-base font-medium text-foreground">
              {medication.nomeGenerico}
            </DialogDescription>
            <div className="mt-2">
              <Badge variant="outline" className="bg-background">
                {medication.categoria}
              </Badge>
            </div>
          </DialogHeader>
        </div>

        <ScrollArea className="flex-grow p-6 pt-2">
          <div className="space-y-6">
            <section>
              <h4 className="flex items-center text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">
                <FileText className="w-4 h-4 mr-2" />
                Indicações Principais
              </h4>
              <p className="text-sm leading-relaxed">{medication.indicacoes}</p>
            </section>

            <Separator />

            <section>
              <h4 className="flex items-center text-sm font-bold uppercase tracking-wider text-destructive mb-2">
                <Activity className="w-4 h-4 mr-2" />
                Riscos e Efeitos Adversos
              </h4>
              <div className="bg-destructive/5 border border-destructive/20 rounded-md p-4">
                <p className="text-sm leading-relaxed font-medium text-destructive dark:text-red-400">
                  {medication.riscos}
                </p>
              </div>
            </section>

            <section>
              <h4 className="flex items-center text-sm font-bold uppercase tracking-wider text-amber-600 dark:text-amber-500 mb-2">
                <ShieldAlert className="w-4 h-4 mr-2" />
                Precauções e Cuidados
              </h4>
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-md p-4">
                <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-200">
                  {medication.precaucoes}
                </p>
              </div>
            </section>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section>
                <h4 className="flex items-center text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">
                  <Pill className="w-4 h-4 mr-2" />
                  Apresentações
                </h4>
                <p className="text-sm">{medication.apresentacoes}</p>
              </section>

              <section>
                <h4 className="flex items-center text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">
                  <Cross className="w-4 h-4 mr-2 text-green-600" />
                  Antídoto
                </h4>
                <p className="text-sm font-medium">
                  {medication.antidoto ? (
                    <span className="text-green-700 dark:text-green-400">{medication.antidoto}</span>
                  ) : (
                    <span className="text-muted-foreground italic">Não possui antídoto específico</span>
                  )}
                </p>
              </section>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}