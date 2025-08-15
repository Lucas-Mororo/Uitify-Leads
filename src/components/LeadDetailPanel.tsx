import React, { useState } from "react";
import { X, Save, Building2, Star, CheckCircle } from "lucide-react";
import { Lead } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/badge-variant";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

interface LeadDetailPanelProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (lead: Lead) => void;
  onConvert: (lead: Lead) => void;
}

export function LeadDetailPanel({ lead, isOpen, onClose, onSave, onConvert }: LeadDetailPanelProps) {
  const [editedLead, setEditedLead] = useState<Lead | null>(null);
  const [saving, setSaving] = useState(false);
  const [converting, setConverting] = useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    setEditedLead(lead);
  }, [lead]);

  if (!lead || !editedLead) return null;

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSave = async () => {
    if (!isValidEmail(editedLead.email)) {
      toast({
        variant: "destructive",
        title: "E-mail inválido",
        description: "Por favor, insira um e-mail válido no formato exemplo@dominio.com"
      });
      return;
    }

    setSaving(true);

    // Simular delay da API
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      onSave(editedLead);
      toast({
        title: "Lead atualizado",
        description: "As alterações foram salvas com sucesso"
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro ao salvar",
        description: "Não foi possível salvar as alterações. Tente novamente."
      });
    } finally {
      setSaving(false);
    }
  };

  const handleConvert = async () => {
    setConverting(true);

    // Simular delay da API
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      onConvert(editedLead);
      toast({
        title: "Lead convertido!",
        description: "Uma nova oportunidade foi criada com sucesso"
      });
      onClose();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro na conversão",
        description: "Não foi possível converter o lead. Tente novamente."
      });
    } finally {
      setConverting(false);
    }
  };

  const handleCancel = () => {
    setEditedLead(lead);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${isOpen ? 'bg-black/50' : 'bg-transparent pointer-events-none'
        }`}
      onClick={onClose}
    >
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-lg bg-background border-l border-border shadow-strong transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold">Detalhes do Lead</h2>
              <StatusBadge status={editedLead.status} />
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Score Card */}
            <Card className="bg-gradient-primary text-primary-foreground">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-90">Score do Lead</p>
                    <p className="text-3xl font-bold">{editedLead.score}</p>
                  </div>
                  <Star className="h-8 w-8 opacity-90" />
                </div>
              </CardContent>
            </Card>

            {/* Lead Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Informações do Lead
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    value={editedLead.name}
                    onChange={(e) => setEditedLead({ ...editedLead, name: e.target.value })}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="company">Empresa</Label>
                  <Input
                    id="company"
                    value={editedLead.company}
                    onChange={(e) => setEditedLead({ ...editedLead, company: e.target.value })}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={editedLead.email}
                    onChange={(e) => setEditedLead({ ...editedLead, email: e.target.value })}
                    className={!isValidEmail(editedLead.email) && editedLead.email.length > 0 ? 'border-destructive' : ''}
                  />
                  {!isValidEmail(editedLead.email) && editedLead.email.length > 0 && (
                    <p className="text-sm text-destructive">Formato de e-mail inválido</p>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={editedLead.status}
                    onValueChange={(value: Lead['status']) =>
                      setEditedLead({ ...editedLead, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="New">Novo</SelectItem>
                      <SelectItem value="Contacted">Contatado</SelectItem>
                      <SelectItem value="Qualified">Qualificado</SelectItem>
                      <SelectItem value="Lost">Perdido</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label>Origem</Label>
                  <Input value={editedLead.source} disabled />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-border space-y-3">
            <Button
              onClick={handleConvert}
              disabled={converting || editedLead.status === 'Lost'}
              className="w-full bg-gradient-success hover:opacity-90"
              size="lg"
            >
              {converting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Convertendo...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Converter para Oportunidade
                </>
              )}
            </Button>

            <Separator />

            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                disabled={saving || !isValidEmail(editedLead.email)}
                className="flex-1"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Salvar
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={handleCancel} className="flex-1">
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}