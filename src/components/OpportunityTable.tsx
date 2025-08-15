import { Trophy, DollarSign, Building2, TrendingUp } from "lucide-react";
import { Opportunity } from "@/types";
import { StatusBadge } from "@/components/ui/badge-variant";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface OpportunityTableProps {
  opportunities: Opportunity[];
}

export function OpportunityTable({ opportunities }: OpportunityTableProps) {
  if (opportunities.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground">Nenhuma oportunidade</h3>
          <p className="text-muted-foreground">Converta seus leads qualificados em oportunidades</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Oportunidades ({opportunities.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {opportunities.map((opportunity) => (
            <Card key={opportunity.id} className="p-4 border-l-4 border-l-primary">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-foreground">{opportunity.name}</h4>
                    <StatusBadge status={opportunity.stage} />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      <span>{opportunity.accountName}</span>
                    </div>
                    {opportunity.amount && (
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span>R$ {opportunity.amount.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold text-success">
                    {opportunity.amount ? `R$ ${(opportunity.amount / 1000).toFixed(0)}k` : 'N/A'}
                  </div>
                  <div className="text-xs text-muted-foreground">ID: {opportunity.id}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}