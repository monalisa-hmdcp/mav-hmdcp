import { Medication } from "@/data/mavs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, AlertTriangle, Syringe } from "lucide-react";

interface MedicationCardProps {
  medication: Medication;
  onViewDetails: (med: Medication) => void;
}

export function MedicationCard({ medication, onViewDetails }: MedicationCardProps) {
  const isMuitoAlto = medication.nivelRisco === "Muito Alto";

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow duration-200 border-border/50">
      <CardHeader className="pb-3 flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="text-xl font-bold tracking-tight text-primary">
            {medication.nome}
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            {medication.nomeGenerico}
          </p>
        </div>
        <div className="flex flex-col gap-2 items-end">
          <Badge 
            variant={isMuitoAlto ? "destructive" : "default"} 
            className={`font-semibold shrink-0 shadow-sm ${!isMuitoAlto ? 'bg-amber-500 hover:bg-amber-600 text-amber-950' : ''}`}
          >
            {isMuitoAlto && <AlertTriangle className="w-3 h-3 mr-1" />}
            {medication.nivelRisco}
          </Badge>
          <Badge variant="outline" className="text-xs bg-muted/50 whitespace-nowrap">
            {medication.categoria}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <div className="bg-destructive/5 dark:bg-destructive/10 rounded-md p-3 border border-destructive/10">
          <p className="text-sm font-medium text-destructive dark:text-red-400 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-snug">{medication.riscoResumido}</span>
          </p>
        </div>
      </CardContent>

      <CardFooter className="pt-2">
        <Button 
          variant="secondary" 
          className="w-full font-semibold group" 
          onClick={() => onViewDetails(medication)}
        >
          <Info className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
          Ver Detalhes
        </Button>
      </CardFooter>
    </Card>
  );
}