import { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Mes programmes",
  description: "Gérez vos programmes d'entraînement personnalisés.",
};

export default async function ProgramsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: programs } = await supabase
    .from("programs")
    .select(`
      *,
      sessions(id, status)
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500">Actif</Badge>;
      case "completed":
        return <Badge variant="secondary">Terminé</Badge>;
      case "paused":
        return <Badge variant="outline">En pause</Badge>;
      default:
        return null;
    }
  };

  const getGoalLabel = (goal: string) => {
    const labels: Record<string, string> = {
      weight_loss: "Perte de poids",
      muscle_gain: "Prise de muscle",
      fitness: "Remise en forme",
      strength: "Force",
      flexibility: "Souplesse",
    };
    return labels[goal] || goal;
  };

  const calculateProgress = (sessions: { status: string }[]) => {
    if (!sessions || sessions.length === 0) return 0;
    const completed = sessions.filter((s) => s.status === "completed").length;
    return Math.round((completed / sessions.length) * 100);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mes programmes</h1>
          <p className="text-muted-foreground">
            Créez et gérez vos programmes d&apos;entraînement
          </p>
        </div>
        <Link href="/dashboard/programs/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nouveau programme
          </Button>
        </Link>
      </div>

      {!programs || programs.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4">
              Vous n&apos;avez pas encore de programme
            </p>
            <Link href="/dashboard/programs/new">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Créer mon premier programme
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => {
            const progress = calculateProgress(program.sessions || []);
            return (
              <Card key={program.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{program.name}</CardTitle>
                    {getStatusBadge(program.status)}
                  </div>
                  <CardDescription>{program.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Objectif</p>
                      <p className="font-medium">{getGoalLabel(program.goal)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Durée</p>
                      <p className="font-medium">
                        {program.duration_weeks} semaines
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Séances/semaine</p>
                      <p className="font-medium">{program.sessions_per_week}x</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Progression</p>
                      <p className="font-medium">{progress}%</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progression</span>
                      <span className="font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>

                  <Link href={`/dashboard/program/${program.id}`}>
                    <Button className="w-full" variant="outline">
                      Voir le programme
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
