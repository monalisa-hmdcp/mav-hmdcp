import { useState, useMemo } from "react";
import { Moon, Sun, ShieldAlert, AlertTriangle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";
import { mavData, Medication } from "@/data/mavs";
import { MedicationCard } from "@/components/MedicationCard";
import { MedicationModal } from "@/components/MedicationModal";
import { SearchFilter } from "@/components/SearchFilter";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(mavData.map((m) => m.categoria));
    return ["Todos", ...Array.from(cats).sort()];
  }, []);

  const filteredMavs = useMemo(() => {
    return mavData.filter((med) => {
      const matchesCategory =
        selectedCategory === "Todos" || med.categoria === selectedCategory;
      
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        searchTerm === "" ||
        med.nome.toLowerCase().includes(searchLower) ||
        med.nomeGenerico.toLowerCase().includes(searchLower) ||
        med.categoria.toLowerCase().includes(searchLower) ||
        med.riscos.toLowerCase().includes(searchLower);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const hasMuitoAltoRisk = filteredMavs.some(m => m.nivelRisco === "Muito Alto");

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
      {/* Warning Banner */}
      {hasMuitoAltoRisk && (
        <div className="bg-destructive text-destructive-foreground px-4 py-2 text-center text-sm font-semibold flex items-center justify-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          <span>DUPLA CHECAGEM OBRIGATÓRIA</span>
          <span className="hidden sm:inline font-normal opacity-90">— Medicamentos de risco muito alto em exibição.</span>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 sm:py-6 max-w-7xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  MAVs
                </h1>
                <p className="text-sm font-medium text-muted-foreground">
                  Medicamentos de Alta Vigilância
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground bg-muted/50 p-2 rounded-lg">
                <Badge variant="destructive" className="h-4 px-1.5 text-[10px]">Muito Alto</Badge>
                <Badge variant="default" className="h-4 px-1.5 text-[10px] bg-amber-500 hover:bg-amber-500 text-amber-950">Alto</Badge>
                <span className="hidden md:inline ml-1">Níveis de Risco</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="rounded-full"
              >
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        <SearchFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />

        {filteredMavs.length === 0 ? (
          <div className="text-center py-20 px-4">
            <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Nenhum medicamento encontrado</h3>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">
              Não encontramos resultados para "{searchTerm}" na categoria "{selectedCategory}". 
              Tente buscar pelo princípio ativo ou altere os filtros.
            </p>
            <Button 
              variant="link" 
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("Todos");
              }}
              className="mt-4"
            >
              Limpar filtros
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMavs.map((medication) => (
              <MedicationCard
                key={medication.id}
                medication={medication}
                onViewDetails={setSelectedMedication}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card py-8 mt-auto">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Este site é uma ferramenta de referência rápida de caráter educacional.
          </p>
          <p className="text-sm font-bold text-foreground">
            CONSULTE SEMPRE OS PROTOCOLOS INSTITUCIONAIS ANTES DE QUALQUER CONDUTA.
          </p>
          <p className="text-xs text-muted-foreground/70 mt-6">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </footer>

      {/* Modal */}
      <MedicationModal
        medication={selectedMedication}
        isOpen={!!selectedMedication}
        onClose={() => setSelectedMedication(null)}
      />
    </div>
  );
}