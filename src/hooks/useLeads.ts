import { useState, useEffect, useMemo } from "react";
import { Lead, Opportunity, FilterState } from "@/types";
import leadsData from "@/data/leads.json";

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "all",
    sortBy: "score",
    sortOrder: "desc"
  });

  // Load leads data
  useEffect(() => {
    const loadLeads = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setLeads(leadsData as Lead[]);
        setError(null);
      } catch (err) {
        setError("Erro ao carregar leads");
      } finally {
        setLoading(false);
      }
    };

    loadLeads();
  }, []);

  // Load persisted filters from localStorage
  useEffect(() => {
    const savedFilters = localStorage.getItem("lead-filters");
    if (savedFilters) {
      try {
        setFilters(JSON.parse(savedFilters));
      } catch (err) {
        console.error("Error loading saved filters:", err);
      }
    }
  }, []);

  // Persist filters to localStorage
  useEffect(() => {
    localStorage.setItem("lead-filters", JSON.stringify(filters));
  }, [filters]);

  // Filter and sort leads
  const filteredLeads = useMemo(() => {
    let filtered = leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        lead.company.toLowerCase().includes(filters.search.toLowerCase());

      const matchesStatus = filters.status === "all" || lead.status === filters.status;

      return matchesSearch && matchesStatus;
    });

    // Sort leads
    filtered.sort((a, b) => {
      if (filters.sortBy === "score") {
        return filters.sortOrder === "desc" ? b.score - a.score : a.score - b.score;
      } else {
        const comparison = a.name.localeCompare(b.name);
        return filters.sortOrder === "desc" ? -comparison : comparison;
      }
    });

    return filtered;
  }, [leads, filters]);

  const updateLead = (updatedLead: Lead) => {
    setLeads(prevLeads =>
      prevLeads.map(lead =>
        lead.id === updatedLead.id ? updatedLead : lead
      )
    );
  };

  const convertLeadToOpportunity = (lead: Lead) => {
    const newOpportunity: Opportunity = {
      id: `opp-${Date.now()}`,
      name: `Oportunidade ${lead.company}`,
      stage: "Proposal",
      amount: Math.floor(Math.random() * 50000) + 10000, // Random amount between 10k-60k
      accountName: lead.company,
      leadId: lead.id
    };

    setOpportunities(prev => [...prev, newOpportunity]);

    // Update lead status to Qualified
    updateLead({ ...lead, status: "Qualified" });
  };

  return {
    leads: filteredLeads,
    opportunities,
    loading,
    error,
    filters,
    setFilters,
    updateLead,
    convertLeadToOpportunity
  };
}