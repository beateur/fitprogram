"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Play,
  Pause,
  SkipForward,
  Check,
  Clock,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { toast } from "sonner";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { createClient } from "@/lib/supabase/client";

interface SessionExercise {
  id: string;
  order_index: number;
  sets: number;
  reps: string;
  weight_kg: number | null;
  rest_seconds: number;
  notes: string | null;
  exercise: {
    id: string;
    name: string;
    description: string | null;
    instructions: string | null;
    video_url: string | null;
    muscle_groups: string[];
  };
}

interface Session {
  id: string;
  name: string;
  description: string | null;
  estimated_duration_minutes: number;
  muscle_groups: string[] | null;
  status: string;
  program_id: string;
  session_exercises: SessionExercise[];
}

interface PerformanceLog {
  sessionExerciseId: string;
  exerciseId: string;
  actualSets: number;
  actualReps: string;
  actualWeightKg: number | null;
  feedback: "too_easy" | "ok" | "too_hard" | "pain";
  painLocation?: string;
  notes?: string;
}

export default function SessionPlayerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTimeLeft, setRestTimeLeft] = useState(0);
  const [performanceLogs, setPerformanceLogs] = useState<PerformanceLog[]>([]);
  const [currentLog, setCurrentLog] = useState<Partial<PerformanceLog>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    params.then((p) => setSessionId(p.id));
  }, [params]);

  useEffect(() => {
    if (!sessionId) return;

    const fetchSession = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("sessions")
        .select(`
          *,
          session_exercises(
            *,
            exercise:exercises(*)
          )
        `)
        .eq("id", sessionId)
        .single();

      if (data) {
        // Sort exercises by order_index
        data.session_exercises = data.session_exercises?.sort(
          (a: any, b: any) => a.order_index - b.order_index
        );
        setSession(data as Session);

        // Initialize current log with first exercise data
        if (data.session_exercises?.[0]) {
          const firstExercise = data.session_exercises[0];
          setCurrentLog({
            sessionExerciseId: firstExercise.id,
            exerciseId: firstExercise.exercise.id,
            actualSets: firstExercise.sets,
            actualReps: firstExercise.reps,
            actualWeightKg: firstExercise.weight_kg,
            feedback: "ok",
          });
        }
      }
    };

    fetchSession();
  }, [sessionId]);

  // Rest timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && restTimeLeft > 0) {
      interval = setInterval(() => {
        setRestTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (restTimeLeft === 0 && isResting) {
      setIsResting(false);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimeLeft]);

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p>Chargement de la séance...</p>
      </div>
    );
  }

  const exercises = session.session_exercises || [];
  const currentExercise = exercises[currentExerciseIndex];
  const progress = ((currentExerciseIndex + 1) / exercises.length) * 100;

  const handleNextExercise = () => {
    // Save current log
    if (currentLog.sessionExerciseId) {
      setPerformanceLogs((prev) => [
        ...prev.filter((l) => l.sessionExerciseId !== currentLog.sessionExerciseId),
        currentLog as PerformanceLog,
      ]);
    }

    if (currentExerciseIndex < exercises.length - 1) {
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);

      // Start rest timer
      setIsResting(true);
      setRestTimeLeft(currentExercise.rest_seconds);

      // Initialize next log
      const nextExercise = exercises[nextIndex];
      setCurrentLog({
        sessionExerciseId: nextExercise.id,
        exerciseId: nextExercise.exercise.id,
        actualSets: nextExercise.sets,
        actualReps: nextExercise.reps,
        actualWeightKg: nextExercise.weight_kg,
        feedback: "ok",
      });
    }
  };

  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setIsResting(false);

      const prevExercise = exercises[currentExerciseIndex - 1];
      const existingLog = performanceLogs.find(
        (l) => l.sessionExerciseId === prevExercise.id
      );
      if (existingLog) {
        setCurrentLog(existingLog);
      } else {
        setCurrentLog({
          sessionExerciseId: prevExercise.id,
          exerciseId: prevExercise.exercise.id,
          actualSets: prevExercise.sets,
          actualReps: prevExercise.reps,
          actualWeightKg: prevExercise.weight_kg,
          feedback: "ok",
        });
      }
    }
  };

  const handleCompleteSession = async () => {
    // Save last log
    const finalLogs = [
      ...performanceLogs.filter(
        (l) => l.sessionExerciseId !== currentLog.sessionExerciseId
      ),
      currentLog as PerformanceLog,
    ];

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/sessions/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.id,
          performanceLogs: finalLogs,
        }),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'enregistrement");
      }

      toast.success("Séance complétée ! Bravo ! 💪");
      router.push(`/dashboard/program/${session.program_id}`);
    } catch (error) {
      toast.error("Erreur lors de l'enregistrement de la séance");
    } finally {
      setIsSubmitting(false);
    }
  };

  const skipRest = () => {
    setIsResting(false);
    setRestTimeLeft(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/dashboard/program/${session.program_id}`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{session.name}</h1>
          <p className="text-muted-foreground">
            Exercice {currentExerciseIndex + 1} sur {exercises.length}
          </p>
        </div>
      </div>

      {/* Progress */}
      <Progress value={progress} className="h-2" />

      {/* Rest Timer Overlay */}
      {isResting && (
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="py-8 text-center">
            <p className="text-lg mb-2">Temps de repos</p>
            <p className="text-5xl font-bold mb-4">{formatTime(restTimeLeft)}</p>
            <Button variant="secondary" onClick={skipRest}>
              <SkipForward className="h-4 w-4 mr-2" />
              Passer
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Current Exercise */}
      {!isResting && currentExercise && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {currentExercise.exercise.name}
              </CardTitle>
              <CardDescription>
                {currentExercise.exercise.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Video placeholder */}
              {currentExercise.exercise.video_url ? (
                <video
                  src={currentExercise.exercise.video_url}
                  controls
                  className="w-full rounded-lg"
                />
              ) : (
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Vidéo de démonstration</p>
                </div>
              )}

              {/* Instructions */}
              {currentExercise.exercise.instructions && (
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Instructions</h4>
                  <p className="text-sm text-muted-foreground">
                    {currentExercise.exercise.instructions}
                  </p>
                </div>
              )}

              {/* Target */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold">{currentExercise.sets}</p>
                  <p className="text-sm text-muted-foreground">Séries</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold">{currentExercise.reps}</p>
                  <p className="text-sm text-muted-foreground">Répétitions</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold">
                    {currentExercise.weight_kg || "-"}
                  </p>
                  <p className="text-sm text-muted-foreground">kg</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Log Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Enregistrer ma performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Séries réalisées</Label>
                  <Input
                    type="number"
                    value={currentLog.actualSets || ""}
                    onChange={(e) =>
                      setCurrentLog({
                        ...currentLog,
                        actualSets: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Répétitions</Label>
                  <Input
                    value={currentLog.actualReps || ""}
                    onChange={(e) =>
                      setCurrentLog({
                        ...currentLog,
                        actualReps: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Poids (kg)</Label>
                  <Input
                    type="number"
                    step="0.5"
                    value={currentLog.actualWeightKg ?? ""}
                    onChange={(e) =>
                      setCurrentLog({
                        ...currentLog,
                        actualWeightKg: parseFloat(e.target.value) || null,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <Label>Comment c&apos;était ?</Label>
                <RadioGroup
                  value={currentLog.feedback}
                  onValueChange={(value: any) =>
                    setCurrentLog({ ...currentLog, feedback: value })
                  }
                  className="flex flex-wrap gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="too_easy" id="too_easy" />
                    <Label htmlFor="too_easy" className="cursor-pointer">
                      😊 Trop facile
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ok" id="ok" />
                    <Label htmlFor="ok" className="cursor-pointer">
                      👍 OK
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="too_hard" id="too_hard" />
                    <Label htmlFor="too_hard" className="cursor-pointer">
                      😓 Trop dur
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pain" id="pain" />
                    <Label htmlFor="pain" className="cursor-pointer">
                      🤕 Douleur
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {currentLog.feedback === "pain" && (
                <div>
                  <Label>Où avez-vous mal ?</Label>
                  <Input
                    placeholder="Ex: épaule droite, bas du dos..."
                    value={currentLog.painLocation || ""}
                    onChange={(e) =>
                      setCurrentLog({
                        ...currentLog,
                        painLocation: e.target.value,
                      })
                    }
                  />
                </div>
              )}

              <div>
                <Label>Notes (optionnel)</Label>
                <Textarea
                  placeholder="Commentaires sur cet exercice..."
                  value={currentLog.notes || ""}
                  onChange={(e) =>
                    setCurrentLog({ ...currentLog, notes: e.target.value })
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePreviousExercise}
              disabled={currentExerciseIndex === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Précédent
            </Button>

            {currentExerciseIndex < exercises.length - 1 ? (
              <Button onClick={handleNextExercise}>
                Suivant
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleCompleteSession}
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  "Enregistrement..."
                ) : (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Terminer la séance
                  </>
                )}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
