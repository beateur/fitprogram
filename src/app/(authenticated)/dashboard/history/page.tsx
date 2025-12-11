import { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Calendar, TrendingUp, Weight, Flame } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Historique",
  description: "Consultez l'historique de vos séances d'entraînement.",
};

export default async function HistoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Fetch completed sessions with program info
  const { data: programs } = await supabase
    .from("programs")
    .select("id")
    .eq("user_id", user.id);

  const programIds = (programs as { id: string }[] | null)?.map((p) => p.id) || [];

  const { data: completedSessions } = await supabase
    .from("sessions")
    .select(`
      *,
      program:programs(name),
      performance_logs(*)
    `)
    .eq("status", "completed")
    .in("program_id", programIds.length > 0 ? programIds : ["00000000-0000-0000-0000-000000000000"])
    .order("completed_at", { ascending: false })
    .limit(50);

  // Group sessions by month
  const sessions = (completedSessions || []) as any[];
  const sessionsByMonth = sessions.reduce(
    (acc: Record<string, any[]>, session) => {
      const date = new Date(session.completed_at);
      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
      if (!acc[monthKey]) acc[monthKey] = [];
      acc[monthKey].push(session);
      return acc;
    },
    {}
  );

  const formatMonthKey = (key: string) => {
    const [year, month] = key.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  };

  const calculateSessionStats = (logs: any[]) => {
    if (!logs || logs.length === 0) return null;

    const totalSets = logs.reduce((sum, log) => sum + (log.actual_sets || 0), 0);
    const totalWeight = logs.reduce(
      (sum, log) => sum + (log.actual_weight_kg || 0) * (log.actual_sets || 0),
      0
    );
    const feedbacks = logs.map((l) => l.feedback);
    const hasIssues = feedbacks.some(
      (f) => f === "pain" || f === "too_hard"
    );

    return { totalSets, totalWeight, hasIssues };
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Historique</h1>
        <p className="text-muted-foreground">
          Retrouvez toutes vos séances passées
        </p>
      </div>

      {/* Stats summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Séances totales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {sessions?.length || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Ce mois-ci
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {Object.values(sessionsByMonth)[0]?.length || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Flame className="h-4 w-4" />
              Série actuelle
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {calculateStreak(sessions || [])} jours
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Sessions by month */}
      {Object.keys(sessionsByMonth).length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <p>Aucune séance complétée pour le moment.</p>
            <Link
              href="/dashboard/programs"
              className="text-primary hover:underline mt-2 inline-block"
            >
              Commencer un programme →
            </Link>
          </CardContent>
        </Card>
      ) : (
        Object.keys(sessionsByMonth)
          .sort((a, b) => b.localeCompare(a))
          .map((monthKey) => (
            <div key={monthKey} className="space-y-4">
              <h2 className="text-xl font-semibold capitalize">
                {formatMonthKey(monthKey)}
              </h2>
              <div className="space-y-3">
                {sessionsByMonth[monthKey].map((session: any) => {
                  const stats = calculateSessionStats(session.performance_logs);
                  return (
                    <Card key={session.id}>
                      <CardContent className="py-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{session.name}</h3>
                              {stats?.hasIssues && (
                                <Badge variant="outline" className="text-xs">
                                  ⚠️ Issues
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {session.program?.name}
                            </p>
                          </div>

                          <div className="flex items-center gap-6 text-sm">
                            {stats && (
                              <>
                                <div className="text-center">
                                  <p className="font-medium">{stats.totalSets}</p>
                                  <p className="text-xs text-muted-foreground">
                                    séries
                                  </p>
                                </div>
                                {stats.totalWeight > 0 && (
                                  <div className="text-center">
                                    <p className="font-medium">
                                      {Math.round(stats.totalWeight)}kg
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      volume
                                    </p>
                                  </div>
                                )}
                              </>
                            )}
                            <div className="text-right">
                              <p className="font-medium">
                                {session.estimated_duration_minutes}min
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {formatDate(session.completed_at)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))
      )}
    </div>
  );
}

function calculateStreak(sessions: any[]): number {
  if (sessions.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sortedSessions = sessions
    .filter((s) => s.completed_at)
    .map((s) => {
      const date = new Date(s.completed_at);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    })
    .sort((a, b) => b - a);

  const uniqueDays = [...new Set(sortedSessions)];

  for (let i = 0; i < uniqueDays.length; i++) {
    const expectedDate = new Date(today);
    expectedDate.setDate(expectedDate.getDate() - i);
    expectedDate.setHours(0, 0, 0, 0);

    if (uniqueDays.includes(expectedDate.getTime())) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
