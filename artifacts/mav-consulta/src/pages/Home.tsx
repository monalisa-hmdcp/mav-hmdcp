import { useState, useMemo, useRef, useEffect } from "react";
import { Moon, Sun, Search, X, ChevronDown, ChevronUp, ShieldAlert } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { mavData, MavItem, getGroupedData } from "@/data/mavs";
import { DrugListItem } from "@/components/DrugListItem";
import { DrugDetail } from "@/components/DrugDetail";

const HOSPITAL_LOGO = "data:image/png;base64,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";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState<MavItem | null>(null);
  const [mobileView, setMobileView] = useState<"list" | "detail">("list");
  const [bannerOpen, setBannerOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    if (!searchTerm.trim()) return mavData;
    const q = searchTerm.toLowerCase();
    return mavData.filter(
      (m) =>
        m.nomeExibicao.toLowerCase().includes(q) ||
        m.nomeISMP.toLowerCase().includes(q) ||
        m.classeNome.toLowerCase().includes(q) ||
        (m.apresentacao && m.apresentacao.toLowerCase().includes(q))
    );
  }, [searchTerm]);

  const grouped = useMemo(() => getGroupedData(filtered), [filtered]);

  function handleSelect(item: MavItem) {
    setSelectedItem(item);
    setMobileView("detail");
  }

  function handleBack() {
    setMobileView("list");
  }

  // Auto-select first item on desktop when search changes
  useEffect(() => {
    if (filtered.length > 0 && !filtered.find((m) => m.id === selectedItem?.id)) {
      setSelectedItem(filtered[0]);
    }
  }, [filtered]);

  const totalCount = filtered.length;

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">

      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <header className="flex-shrink-0 bg-primary text-primary-foreground shadow-md z-20">
        <div className="flex items-center gap-3 px-4 h-14 sm:h-16">
          {/* Logo */}
          <img
            src={HOSPITAL_LOGO}
            alt="Hospital da Mulher D. Creuza Pires"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded object-cover flex-shrink-0"
          />

          {/* Title */}
          <div className="flex-1 min-w-0">
            <h1 className="text-sm sm:text-base font-bold leading-tight truncate">
              Medicamentos de Alta Vigilância
            </h1>
            <p className="text-xs opacity-80 hidden sm:block truncate">
              Hospital da Mulher D. Creuza Pires
            </p>
          </div>

          {/* Search */}
          <div className="relative w-36 sm:w-56 md:w-72 flex-shrink-0">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-60" />
            <input
              ref={searchRef}
              data-testid="input-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar medicamento..."
              className="w-full pl-8 pr-7 py-1.5 text-sm rounded bg-primary-foreground/15 border border-primary-foreground/25 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/40"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Theme toggle */}
          <button
            data-testid="button-theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="flex-shrink-0 p-1.5 rounded hover:bg-primary-foreground/15 transition-colors"
            aria-label="Alternar tema"
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* ── BANNER INSTITUCIONAL ─────────────────────────────────── */}
      <div className="flex-shrink-0 border-b border-border bg-red-50 dark:bg-red-950/20">
        <button
          onClick={() => setBannerOpen((v) => !v)}
          className="w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-red-100/60 dark:hover:bg-red-900/20 transition-colors"
          aria-expanded={bannerOpen}
        >
          <ShieldAlert className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
          <span className="flex-1 text-xs font-semibold text-red-700 dark:text-red-400 uppercase tracking-wide">
            HOSPITAL DA MULHER D. CREUZA PIRES — MEDICAMENTOS DE ALTA VIGILÂNCIA (D.C.F.A 416) — GOVERNO DA PARAÍBA
          </span>
          <span className="flex-shrink-0 text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider whitespace-nowrap ml-2 hidden sm:inline">
            CLIQUE AQUI PARA MAIS DETALHES
          </span>
          {bannerOpen
            ? <ChevronUp className="w-4 h-4 text-red-500 flex-shrink-0 ml-1" />
            : <ChevronDown className="w-4 h-4 text-red-500 flex-shrink-0 ml-1" />}
        </button>

        {bannerOpen && (
          <div className="px-4 pb-4 pt-1 space-y-3 max-w-4xl">
            <p className="text-sm text-red-900 dark:text-red-200 leading-relaxed">
              <strong>Medicamentos de Alta Vigilância (MAV)</strong>, ou medicamentos potencialmente perigosos,
              são aqueles que apresentam risco aumentado de provocar danos significativos aos pacientes em
              decorrência de falha no processo de utilização. Os erros que ocorrem com esses medicamentos não
              são os mais frequentes, porém suas consequências tendem a ser mais graves, podendo ocasionar
              lesões permanentes ou a morte.
            </p>
            <p className="text-sm text-red-900 dark:text-red-200 leading-relaxed">
              Para minimizar os riscos envolvendo o uso destes medicamentos foi instituído no HMDCP barreiras
              de segurança como:{" "}
              <strong>etiquetas de identificação na cor VERMELHA</strong> e{" "}
              <strong>dupla checagem no preparo e na administração</strong>.
            </p>
          </div>
        )}
      </div>

      {/* ── BODY ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── SIDEBAR ────────────────────────────────────────────── */}
        <aside
          className={`
            w-full md:w-72 lg:w-80 flex-shrink-0 border-r border-border
            bg-card flex flex-col overflow-hidden
            ${mobileView === "detail" ? "hidden md:flex" : "flex"}
          `}
        >
          {/* Count */}
          <div className="px-3 py-2 border-b border-border bg-muted/30 flex-shrink-0">
            <p className="text-xs text-muted-foreground font-medium">
              {totalCount === mavData.length
                ? `${totalCount} medicamentos`
                : `${totalCount} de ${mavData.length} encontrados`}
            </p>
          </div>

          {/* Drug list */}
          <div className="flex-1 overflow-y-auto py-2 px-2 space-y-4">
            {totalCount === 0 ? (
              <div className="py-10 text-center text-muted-foreground text-sm px-4">
                Nenhum medicamento encontrado para "{searchTerm}"
              </div>
            ) : (
              grouped.map((sublistaGroup) => (
                <div key={sublistaGroup.sublista}>
                  {/* Sublista header */}
                  <div className="px-2 py-1.5 mb-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">
                      Sublista {sublistaGroup.sublista}
                      {sublistaGroup.sublista === "A"
                        ? " — Classes Terapêuticas"
                        : " — Medicamentos Específicos"}
                    </span>
                  </div>

                  {/* Classes */}
                  {sublistaGroup.classes.map((classGroup) => (
                    <div key={classGroup.classeNome} className="mb-3">
                      {/* Class name */}
                      <div className="px-2 py-1 mb-0.5">
                        <p className="text-[11px] font-semibold text-muted-foreground leading-tight">
                          {classGroup.classeNumero
                            ? `${classGroup.classeNumero}. ${classGroup.classeNome}`
                            : classGroup.classeNome}
                        </p>
                      </div>

                      {/* Items */}
                      <div className="space-y-0.5">
                        {classGroup.items.map((item) => (
                          <DrugListItem
                            key={item.id}
                            item={item}
                            isSelected={selectedItem?.id === item.id}
                            onClick={handleSelect}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </aside>

        {/* ── DETAIL PANEL ─────────────────────────────────────── */}
        <main
          className={`
            flex-1 overflow-hidden bg-background
            ${mobileView === "list" ? "hidden md:block" : "block"}
          `}
        >
          <DrugDetail item={selectedItem} onBack={handleBack} />
        </main>
      </div>

      {/* ── FOOTER ────────────────────────────────────────────────── */}
      <footer className="flex-shrink-0 border-t border-border bg-card px-4 py-2">
        <p className="text-xs text-muted-foreground text-center">
          <strong>Uso exclusivamente educacional e institucional.</strong>{" "}
          Consulte sempre os protocolos do HMDCP antes de qualquer conduta.
          Classificação: ISMP Brasil 2019 + acréscimos institucionais.
        </p>
      </footer>
    </div>
  );
}
