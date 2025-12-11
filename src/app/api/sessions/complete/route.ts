import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { sessionId, performanceLogs } = await request.json();

    if (!sessionId || !performanceLogs || !Array.isArray(performanceLogs)) {
      return NextResponse.json(
        { error: "Données invalides" },
        { status: 400 }
      );
    }

    // Verify session belongs to user
    const { data: session } = await supabase
      .from("sessions")
      .select(`
        *,
        program:programs!inner(user_id)
      `)
      .eq("id", sessionId)
      .single();

    if (!session || session.program.user_id !== user.id) {
      return NextResponse.json(
        { error: "Séance non trouvée" },
        { status: 404 }
      );
    }

    // Insert performance logs
    const logsToInsert = performanceLogs.map((log: any) => ({
      user_id: user.id,
      session_id: sessionId,
      session_exercise_id: log.sessionExerciseId,
      actual_sets: log.actualSets,
      actual_reps: log.actualReps,
      actual_weight_kg: log.actualWeightKg,
      feedback: log.feedback,
      pain_location: log.painLocation || null,
      notes: log.notes || null,
    }));

    const { error: logsError } = await supabase
      .from("performance_logs")
      .insert(logsToInsert);

    if (logsError) {
      console.error("Error inserting performance logs:", logsError);
      return NextResponse.json(
        { error: "Erreur lors de l'enregistrement" },
        { status: 500 }
      );
    }

    // Mark session as completed
    await supabase
      .from("sessions")
      .update({
        status: "completed",
        completed_at: new Date().toISOString(),
      })
      .eq("id", sessionId);

    // Trigger adaptation for future sessions (check for pain or difficulty feedback)
    const needsAdaptation = performanceLogs.some(
      (log: any) => log.feedback === "too_hard" || log.feedback === "pain"
    );

    if (needsAdaptation) {
      // Call adaptation logic
      await adaptFutureSessions(supabase, session.program_id, performanceLogs);
    }

    return NextResponse.json({
      success: true,
      message: "Séance enregistrée avec succès",
    });
  } catch (error) {
    console.error("Error completing session:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'enregistrement" },
      { status: 500 }
    );
  }
}

async function adaptFutureSessions(
  supabase: any,
  programId: string,
  performanceLogs: any[]
) {
  // Get future pending sessions
  const { data: futureSessions } = await supabase
    .from("sessions")
    .select(`
      id,
      session_exercises(
        id,
        exercise_id,
        sets,
        reps,
        weight_kg,
        rest_seconds
      )
    `)
    .eq("program_id", programId)
    .eq("status", "pending");

  if (!futureSessions || futureSessions.length === 0) return;

  for (const log of performanceLogs) {
    if (log.feedback === "pain") {
      // If pain reported, reduce weight by 20% for same exercise
      for (const session of futureSessions) {
        for (const exercise of session.session_exercises) {
          if (exercise.exercise_id === log.exerciseId && exercise.weight_kg) {
            await supabase
              .from("session_exercises")
              .update({
                weight_kg: Math.round(exercise.weight_kg * 0.8 * 100) / 100,
                notes: "Charge réduite suite à une douleur signalée",
                ai_adjusted: true,
              })
              .eq("id", exercise.id);
          }
        }
      }
    } else if (log.feedback === "too_hard") {
      // Reduce weight by 10% or reduce reps
      for (const session of futureSessions) {
        for (const exercise of session.session_exercises) {
          if (exercise.exercise_id === log.exerciseId) {
            if (exercise.weight_kg) {
              await supabase
                .from("session_exercises")
                .update({
                  weight_kg: Math.round(exercise.weight_kg * 0.9 * 100) / 100,
                  ai_adjusted: true,
                })
                .eq("id", exercise.id);
            }
          }
        }
      }
    } else if (log.feedback === "too_easy") {
      // Increase weight by 5-10%
      for (const session of futureSessions) {
        for (const exercise of session.session_exercises) {
          if (exercise.exercise_id === log.exerciseId && exercise.weight_kg) {
            await supabase
              .from("session_exercises")
              .update({
                weight_kg: Math.round(exercise.weight_kg * 1.05 * 100) / 100,
                ai_adjusted: true,
              })
              .eq("id", exercise.id);
          }
        }
      }
    }
  }
}
