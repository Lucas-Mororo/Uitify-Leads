import { Building2, Mail, Star, TrendingUp } from "lucide-react";
import { Lead } from "@/types";
import { StatusBadge } from "@/components/ui/badge-variant";
import { Card } from "@/components/ui/card";

interface LeadTableProps {
  leads: Lead[];
  onLeadSelect: (lead: Lead) => void;
  loading?: boolean;
}

export function LeadTable({ leads, onLeadSelect, loading }: LeadTableProps) {
  if (loading) {
    return (
      <div className="p-6">
        <div className="grid gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="p-4 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-48"></div>
                  <div className="h-3 bg-muted rounded w-32"></div>
                </div>
                <div className="h-6 bg-muted rounded-full w-20"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="p-12 text-center">
        <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground">Nenhum lead encontrado</h3>
        <p className="text-muted-foreground">Ajuste os filtros para ver mais resultados</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="grid gap-4">
        {leads.map((lead) => (
          <Card 
            key={lead.id}
            className="p-4 cursor-pointer transition-all hover:shadow-medium hover:bg-accent/5 group"
            onClick={() => onLeadSelect(lead)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {lead.name}
                  </h3>
                  <StatusBadge status={lead.status} />
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span>{lead.company}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{lead.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    <span>Score: {lead.score}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{lead.score}</div>
                <div className="text-xs text-muted-foreground">{lead.source}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}