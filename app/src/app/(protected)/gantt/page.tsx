"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { format, differenceInDays, addDays } from "date-fns";
import { fr } from "date-fns/locale/fr";
import { BarChart3, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Milestone {
  id: string;
  name: string;
  description: string | null;
  category: string | null;
  assignee: string | null;
  progress: number;
  isGroup: boolean;
  sortOrder: number;
  remarks: string | null;
  startDate: string;
  endDate: string;
  status: string;
  color: string;
}

interface AppEvent {
  id: string;
  title: string;
  start: string;
  type: "meeting" | "task";
}

export default function GanttPage() {
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "ADMIN";

  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [events, setEvents] = useState<AppEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Formulaire nouveau jalon
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newStart, setNewStart] = useState("");
  const [newEnd, setNewEnd] = useState("");
  const [newColor, setNewColor] = useState("#6366f1");

  const [selectedItem, setSelectedItem] = useState<{
    id?: string;
    type: "milestone" | "task";
    title: string;
    description?: string;
    start: string;
    end?: string;
    status?: string;
  } | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const [resMilestones, resEvents] = await Promise.all([
        fetch("/api/milestones"),
        fetch("/api/events"),
      ]);

      if (resMilestones.ok && resEvents.ok) {
        setMilestones(await resMilestones.json());
        setEvents(await resEvents.json());
      }
    } catch (error) {
      console.error("Erreur chargement Gantt:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreateMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/milestones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          description: newDesc || undefined,
          startDate: new Date(newStart).toISOString(),
          endDate: new Date(newEnd).toISOString(),
          color: newColor,
          status: "UPCOMING",
        }),
      });

      if (res.ok) {
        setIsCreateOpen(false);
        setNewName("");
        setNewDesc("");
        setNewStart("");
        setNewEnd("");
        fetchData();
      } else {
        const err = await res.json();
        alert(err.error || "Erreur lors de la création du jalon");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur réseau");
    }
  };

  const handleDeleteMilestone = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce jalon ?")) return;
    try {
      const res = await fetch(`/api/milestones/${id}`, { method: "DELETE" });
      if (res.ok) {
        setSelectedItem(null);
        fetchData();
      } else {
        const err = await res.json();
        alert(err.error || "Erreur de suppression");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur réseau");
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/milestones/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setSelectedItem((prev) => (prev ? { ...prev, status: newStatus } : null));
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Chargement...</div>;
  }

  const timelineStart = new Date("2026-11-16T00:00:00");
  const timelineEnd = new Date("2027-05-24T00:00:00");
  const totalDays = differenceInDays(timelineEnd, timelineStart);
  const weekStarts = [
    "2026-11-16","2026-11-23","2026-11-30","2026-12-07","2026-12-14","2026-12-21","2026-12-28",
    "2027-01-04","2027-01-11","2027-01-18","2027-01-25","2027-02-01","2027-02-08","2027-02-15","2027-02-22",
    "2027-03-01","2027-03-08","2027-03-15","2027-03-22","2027-03-29","2027-04-05","2027-04-12","2027-04-19","2027-04-26",
    "2027-05-03","2027-05-10","2027-05-17",
  ].map((date) => new Date(`${date}T00:00:00`));
  const sortedMilestones = [...milestones].sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.startDate.localeCompare(b.startDate)
  );
  const today = new Date();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BarChart3 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Diagramme de Gantt</h1>
            <p className="text-muted-foreground">Jalons du projet et échéances des tâches</p>
          </div>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" /> Nouveau jalon
        </Button>
      </div>

      <div className="bg-card rounded-lg border shadow-sm overflow-auto">
        <div className="min-w-[1440px]">
          <div className="grid border-b" style={{ gridTemplateColumns: "280px 150px 190px 190px 70px 1404px" }}>
            <div className="px-3 py-3 text-xs font-semibold border-r">Intitulé / sous-tâche</div>
            <div className="px-3 py-3 text-xs font-semibold border-r">Attribution</div>
            <div className="px-3 py-3 text-xs font-semibold border-r">Début</div>
            <div className="px-3 py-3 text-xs font-semibold border-r">Fin</div>
            <div className="px-3 py-3 text-xs font-semibold text-center border-r">% fait</div>
            <div className="grid h-full" style={{ gridTemplateColumns: "repeat(27, 52px)" }}>
              {weekStarts.map((week) => {
                const inPast = week <= today && addDays(week, 6) >= today;
                return (
                  <div
                    key={week.toISOString()}
                    className={`border-r text-center py-2 ${inPast ? "bg-yellow-100 dark:bg-yellow-950/40" : ""}`}
                  >
                    <div className="text-[10px] font-semibold">{format(week, "dd MMM", { locale: fr })}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {sortedMilestones.length === 0 && (
            <p className="p-6 text-sm text-muted-foreground">Aucun élément de planning.</p>
          )}

          {sortedMilestones.map((m) => {
            const start = new Date(m.startDate);
            const end = new Date(m.endDate);
            const startOffset = differenceInDays(start, timelineStart);
            const duration = Math.max(1, differenceInDays(end, start) + 1);
            const leftPercent = Math.max(0, (startOffset / totalDays) * 100);
            const widthPercent = Math.min(100 - leftPercent, (duration / totalDays) * 100);
            const progress = Math.max(0, Math.min(1, m.progress ?? 0));

            return (
              <div
                key={m.id}
                className={`grid min-h-11 items-stretch border-b ${m.isGroup ? "bg-muted/50 font-semibold" : "bg-card"}`}
                style={{ gridTemplateColumns: "280px 150px 190px 190px 70px 1404px" }}
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedItem({
                      id: m.id,
                      type: "milestone",
                      title: m.name,
                      description: m.remarks || m.description || "Aucune description",
                      start: m.startDate,
                      end: m.endDate,
                      status: m.status,
                    })
                  }
                  className={`px-3 py-2 text-left text-xs border-r truncate ${m.isGroup ? "" : "pl-6"}`}
                  title={m.name}
                >
                  {m.name}
                </button>
                <div className="px-3 py-2 text-xs border-r truncate" title={m.assignee || ""}>
                  {m.assignee || "—"}
                </div>
                <div className="px-3 py-2 text-xs border-r">{format(start, "dd/MM/yyyy")}</div>
                <div className="px-3 py-2 text-xs border-r">{format(end, "dd/MM/yyyy")}</div>
                <div className="px-2 py-2 text-xs text-center border-r">
                  {Math.round(progress * 100)} %
                </div>
                <div className="relative h-full min-h-11">
                  {weekStarts.map((week) => (
                    <div
                      key={week.toISOString()}
                      className={`absolute top-0 bottom-0 border-r ${
                        week <= today && addDays(week, 6) >= today ? "bg-yellow-100/70 dark:bg-yellow-950/20" : ""
                      }`}
                      style={{ left: `${(differenceInDays(week, timelineStart) / totalDays) * 100}%`, width: `${(7 / totalDays) * 100}%` }}
                    />
                  ))}
                  <div
                    className="absolute top-2 h-7 cursor-pointer overflow-hidden rounded"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${Math.max(widthPercent, 0.5)}%`,
                      backgroundColor: m.isGroup ? "#94a3b8" : "#dbe4ef",
                      minWidth: "8px",
                    }}
                    onClick={() =>
                      setSelectedItem({
                        id: m.id,
                        type: "milestone",
                        title: m.name,
                        description: m.remarks || m.description || "Aucune description",
                        start: m.startDate,
                        end: m.endDate,
                        status: m.status,
                      })
                    }
                    title={`${m.name} — ${Math.round(progress * 100)} %`}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${progress * 100}%`,
                        backgroundColor: m.color || "#6366f1",
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modale détails d'un jalon ou tâche */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-background rounded-lg shadow-xl border w-full max-w-md overflow-hidden relative">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6">
              <div className="text-xs uppercase font-semibold text-muted-foreground mb-1 tracking-wider">
                {selectedItem.type === "milestone" ? "Détails du jalon" : "Détails de la tâche"}
              </div>
              <h2 className="text-xl font-bold mb-4 pr-6 leading-tight">{selectedItem.title}</h2>

              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-[100px_1fr] gap-2">
                  <span className="text-muted-foreground font-medium">Début:</span>
                  <span>{format(new Date(selectedItem.start), "dd MMMM yyyy", { locale: fr })}</span>
                </div>

                {selectedItem.end && (
                  <div className="grid grid-cols-[100px_1fr] gap-2">
                    <span className="text-muted-foreground font-medium">Fin:</span>
                    <span>{format(new Date(selectedItem.end), "dd MMMM yyyy", { locale: fr })}</span>
                  </div>
                )}

                {selectedItem.status && (
                  <div className="grid grid-cols-[100px_1fr] gap-2 items-center">
                    <span className="text-muted-foreground font-medium">Statut:</span>
                    {selectedItem.id ? (
                      <select
                        value={selectedItem.status}
                        onChange={(e) => handleStatusChange(selectedItem.id!, e.target.value)}
                        className="p-1 rounded bg-background border text-xs"
                      >
                        <option value="UPCOMING">À venir (UPCOMING)</option>
                        <option value="IN_PROGRESS">En cours (IN_PROGRESS)</option>
                        <option value="ACHIEVED">Atteint (ACHIEVED)</option>
                        <option value="MISSED">Manqué (MISSED)</option>
                      </select>
                    ) : (
                      <span>{selectedItem.status}</span>
                    )}
                  </div>
                )}

                {selectedItem.description && (
                  <div className="mt-4 pt-4 border-t">
                    <span className="block text-muted-foreground font-medium mb-1">Description:</span>
                    <p className="whitespace-pre-wrap">{selectedItem.description}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-muted p-4 flex justify-between items-center">
              {selectedItem.type === "milestone" && selectedItem.id && isAdmin ? (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteMilestone(selectedItem.id!)}
                  className="gap-1"
                >
                  <Trash2 className="h-4 w-4" /> Supprimer
                </Button>
              ) : (
                <div />
              )}
              <Button onClick={() => setSelectedItem(null)}>Fermer</Button>
            </div>
          </div>
        </div>
      )}

      {/* Modale création nouveau jalon */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-background rounded-lg shadow-xl border w-full max-w-md p-6 relative">
            <button
              onClick={() => setIsCreateOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-bold mb-4">Nouveau Jalon Gantt</h2>
            <form onSubmit={handleCreateMilestone} className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="m-name">Nom du jalon *</Label>
                <Input
                  id="m-name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex: Soutenance intermédiaire"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="m-start">Date de début *</Label>
                  <Input
                    id="m-start"
                    type="date"
                    value={newStart}
                    onChange={(e) => setNewStart(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="m-end">Date de fin *</Label>
                  <Input
                    id="m-end"
                    type="date"
                    value={newEnd}
                    onChange={(e) => setNewEnd(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="m-color">Couleur</Label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    id="m-color"
                    value={newColor}
                    onChange={(e) => setNewColor(e.target.value)}
                    className="h-9 w-12 rounded border cursor-pointer p-0.5"
                  />
                  <span className="text-sm font-mono text-muted-foreground">{newColor}</span>
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="m-desc">Description</Label>
                <textarea
                  id="m-desc"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="flex w-full rounded-md border bg-background px-3 py-2 text-sm"
                  rows={3}
                  placeholder="Objectifs, livrables attendus..."
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit">Créer le jalon</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
