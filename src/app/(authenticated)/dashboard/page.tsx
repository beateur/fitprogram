import { Metadata } from "next";
import Link from "next/link";
import { Plus, Calendar, TrendingUp, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const metadata: Metadata = {
  title: "Tableau de bord",
  description: "Gérez vos programmes d'entraînement et suivez votre progression.",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord</h1>
          <p className="text-muted-foreground">
            Bienvenue ! Voici un aperçu de votre progression.
          </p>
        </div>
        <Link href="/dashboard/programs/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nouveau programme
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Programme actif
            </CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Remise en forme</div>
            <p className="text-xs text-muted-foreground">
              Semaine 2 sur 8
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Séances ce mois
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              +2 par rapport au mois dernier
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Progression
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25%</div>
            <Progress value={25} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Série en cours
            </CardTitle>
            <span className="text-2xl">🔥</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 jours</div>
            <p className="text-xs text-muted-foreground">
              Continue comme ça !
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Session */}
      <Card>
        <CardHeader>
          <CardTitle>Séance du jour</CardTitle>
          <CardDescription>
            Prêt pour ta séance ? Lance-la maintenant !
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <h3 className="font-semibold">Haut du corps - Jour 1</h3>
              <p className="text-sm text-muted-foreground">
                6 exercices • ~45 min • Pectoraux, Épaules, Triceps
              </p>
            </div>
            <Link href="/dashboard/session/1">
              <Button>Commencer la séance</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Activité récente</CardTitle>
          <CardDescription>
            Vos dernières séances complétées
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                name: "Bas du corps",
                date: "Hier",
                duration: "42 min",
                exercises: 5,
              },
              {
                name: "Haut du corps",
                date: "Il y a 2 jours",
                duration: "38 min",
                exercises: 6,
              },
              {
                name: "Full body",
                date: "Il y a 4 jours",
                duration: "55 min",
                exercises: 8,
              },
            ].map((session, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b last:border-0"
              >
                <div>
                  <p className="font-medium">{session.name}</p>
                  <p className="text-sm text-muted-foreground">{session.date}</p>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <p>{session.duration}</p>
                  <p>{session.exercises} exercices</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
