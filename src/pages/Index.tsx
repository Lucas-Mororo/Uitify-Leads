import { useState } from "react";
import { Lead } from "@/types";
import { LeadFilters } from "@/components/LeadFilters";
import { LeadTable } from "@/components/LeadTable";
import { LeadDetailPanel } from "@/components/LeadDetailPanel";
import { OpportunityTable } from "@/components/OpportunityTable";
import { useLeads } from "@/hooks/useLeads";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  const {
    leads,
    opportunities,
    loading,
    error,
    filters,
    setFilters,
    updateLead,
    convertLeadToOpportunity
  } = useLeads();

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const handleLeadSelect = (lead: Lead) => {
    setSelectedLead(lead);
    setIsPanelOpen(true);
  };

  const handlePanelClose = () => {
    setIsPanelOpen(false);
    setSelectedLead(null);
  };

  const handleLeadSave = (lead: Lead) => {
    updateLead(lead);
    setSelectedLead(lead);
  };

  const handleLeadConvert = (lead: Lead) => {
    convertLeadToOpportunity(lead);
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <CardContent>
            <h2 className="text-xl font-semibold text-destructive mb-2">Erro ao carregar dados</h2>
            <p className="text-muted-foreground">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = {
    totalLeads: leads.length,
    qualifiedLeads: leads.filter(l => l.status === "Qualified").length,
    totalOpportunities: opportunities.length,
    avgScore: leads.length > 0 ? Math.round(leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length) : 0
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-soft">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Painel de Leads</h1>
              <p className="text-muted-foreground mt-1">Gerencie e converta seus leads em oportunidades</p>
            </div>

            {/* Stats */}
            <div className="hidden md:flex gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{stats.totalLeads}</div>
                <div className="text-sm text-muted-foreground">Total Leads</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">{stats.qualifiedLeads}</div>
                <div className="text-sm text-muted-foreground">Qualificados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">{stats.totalOpportunities}</div>
                <div className="text-sm text-muted-foreground">Oportunidades</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Leads Section */}
          <div className="lg:col-span-2">
            <Card className="shadow-medium">
              <LeadFilters filters={filters} onFiltersChange={setFilters} />
              <LeadTable
                leads={leads}
                onLeadSelect={handleLeadSelect}
                loading={loading}
              />
            </Card>
          </div>

          {/* Opportunities Section */}
          <div>
            <OpportunityTable opportunities={opportunities} />
          </div>
        </div>
      </main>

      {/* Lead Detail Panel */}
      <LeadDetailPanel
        lead={selectedLead}
        isOpen={isPanelOpen}
        onClose={handlePanelClose}
        onSave={handleLeadSave}
        onConvert={handleLeadConvert}
      />
    </div>
  );
};

export default Index;
