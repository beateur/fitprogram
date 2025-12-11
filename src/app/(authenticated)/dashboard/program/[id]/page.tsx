import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Dumbbell } from "lucide-react";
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
import { muscleGroupLabels } from "@/lib/config";

export const metadata: Metadata = {
  title: "Détails du programme",
};

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: program } = await supabase
    .from("programs")
    .select(`
      *,
      sessions(
        *,
        session_exercises(
          *,
          exercise:exercises(*)
        )
      )
    `)
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!program) {
    notFound();
  }

  const sessions = program.sessions || [];
  const completedSessions = sessions.filter(
    (s: any) => s.status === "completed"
  ).length;
  const progress =
    sessions.length > 0
      ? Math.round((completedSessions / sessions.length) * 100)
      : 0;

  // Group sessions by week
  const sessionsByWeek = sessions.reduce((acc: any, session: any) => {
    const week = session.week_number;
    if (!acc[week]) acc[week] = [];
    acc[week].push(session);
    return acc;
  }, {});

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500">Complétée</Badge>;
      case "pending":
        return <Badge variant="outline">À faire</Badge>;
      case "skipped":
        return <Badge variant="secondary">Passée</Badge>;
      default:
        return null;
    }
  };

  const goalLabels: Record<string, string> = {
    weight_loss: "Perte de poids",
    muscle_gain: "Prise de muscle",
    fitness: "Remise en forme",
    strength: "Force",
    flexibility: "Souplesse",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/programs">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{program.name}</h1>
          <p className="text-muted-foreground">{program.description}</p>
        </div>
        <Badge
          className={
            program.status === "active" ? "bg-green-500" : "bg-gray-500"
          }
        >
          {program.status === "active" ? "Actif" : program.status}
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Objectif
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {goalLabels[program.goal] || program.goal}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Durée
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {program.duration_weeks} semaines
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Séances/semaine
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{program.sessions_per_week}x</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Progression
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{progress}%</p>
            <Progress value={progress} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Sessions by week */}
      {Object.keys(sessionsByWeek)
        .sort((a, b) => Number(a) - Number(b))
        .map((week) => (
          <div key={week} className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Semaine {week}
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {sessionsByWeek[week]
                .sort((a: any, b: any) => a.day_number - b.day_number)
                .map((session: any) => (
                  <Card key={session.id}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">
                          {session.name}
                        </CardTitle>
                        {getStatusBadge(session.status)}
                      </div>
                      <CardDescription>{session.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {session.estimated_duration_minutes} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Dumbbell className="h-4 w-4" />
                          {session.session_exercises?.length || 0} exercices
                        </span>
                      </div>

                      {session.muscle_groups && session.muscle_groups.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {session.muscle_groups.map((mg: string) => (
                            <Badge key={mg} variant="secondary" className="text-xs">
                              {muscleGroupLabels[mg] || mg}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <Link href={`/dashboard/session/${session.id}`}>
                        <Button
                          className="w-full"
                          variant={
                            session.status === "pending" ? "default" : "outline"
                          }
                        >
                          {session.status === "pending"
                            ? "Commencer"
                            : "Voir détails"}
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}

      {sessions.length === 0 && (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            Aucune séance générée pour ce programme.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
