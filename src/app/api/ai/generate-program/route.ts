import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateProgramSchema } from "@/lib/validations";
import OpenAI from "openai";

// Lazy initialization to avoid build-time errors
function getOpenAI() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export async function POST(request: NextRequest) {
  try {
    const openai = getOpenAI();
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = generateProgramSchema.parse(body);

    // Check user subscription limits
    const { data: userProfile } = await supabase
      .from("users")
      .select("current_subscription_id")
      .eq("id", user.id)
      .single();

    // TODO: Implement subscription limit checks

    // Create AI generation request record
    const { data: aiRequest, error: aiRequestError } = await supabase
      .from("ai_generation_requests")
      .insert({
        user_id: user.id,
        request_type: "program",
        input_params: validatedData,
        status: "pending",
      })
      .select()
      .single();

    if (aiRequestError) {
      console.error("Error creating AI request:", aiRequestError);
      return NextResponse.json(
        { error: "Erreur lors de la création de la requête" },
        { status: 500 }
      );
    }

    // Fetch available exercises based on user equipment and level
    const { data: exercises } = await supabase
      .from("exercises")
      .select("*")
      .eq("is_active", true)
      .in("difficulty", getDifficultyLevels(validatedData.level));

    // Generate program with OpenAI
    const prompt = buildProgramPrompt(validatedData, exercises || []);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `Tu es un coach sportif expert. Tu crées des programmes d'entraînement personnalisés en français.
Tu dois retourner uniquement du JSON valide sans aucun texte avant ou après.`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 4000,
    });

    const programData = JSON.parse(
      completion.choices[0].message.content || "{}"
    );

    // Create program in database
    const { data: program, error: programError } = await supabase
      .from("programs")
      .insert({
        user_id: user.id,
        name: programData.name || `Programme ${validatedData.goal}`,
        description: programData.description,
        goal: validatedData.goal,
        level: validatedData.level,
        duration_weeks: validatedData.durationWeeks,
        sessions_per_week: validatedData.sessionsPerWeek,
        equipment_required: validatedData.equipment,
        ai_params: validatedData,
        status: "active",
      })
      .select()
      .single();

    if (programError) {
      console.error("Error creating program:", programError);
      throw new Error("Erreur lors de la création du programme");
    }

    // Create sessions and exercises
    if (programData.sessions && Array.isArray(programData.sessions)) {
      for (const sessionData of programData.sessions) {
        const { data: session, error: sessionError } = await supabase
          .from("sessions")
          .insert({
            program_id: program.id,
            week_number: sessionData.week || 1,
            day_number: sessionData.day || 1,
            name: sessionData.name,
            description: sessionData.description,
            estimated_duration_minutes:
              sessionData.duration || validatedData.sessionDurationMinutes,
            muscle_groups: sessionData.muscleGroups || [],
            status: "pending",
          })
          .select()
          .single();

        if (sessionError) {
          console.error("Error creating session:", sessionError);
          continue;
        }

        // Add exercises to session
        if (sessionData.exercises && Array.isArray(sessionData.exercises)) {
          for (let i = 0; i < sessionData.exercises.length; i++) {
            const exerciseData = sessionData.exercises[i];
            
            // Find matching exercise in database
            const matchedExercise = exercises?.find(
              (e) => e.name.toLowerCase() === exerciseData.name?.toLowerCase()
            );

            if (matchedExercise) {
              await supabase.from("session_exercises").insert({
                session_id: session.id,
                exercise_id: matchedExercise.id,
                order_index: i,
                sets: exerciseData.sets || 3,
                reps: exerciseData.reps || "12",
                weight_kg: exerciseData.weight || null,
                rest_seconds: exerciseData.rest || 60,
                notes: exerciseData.notes || null,
                ai_adjusted: false,
              });
            }
          }
        }
      }
    }

    // Update AI request as completed
    await supabase
      .from("ai_generation_requests")
      .update({
        program_id: program.id,
        output_data: programData,
        tokens_used: completion.usage?.total_tokens,
        status: "completed",
        completed_at: new Date().toISOString(),
      })
      .eq("id", aiRequest.id);

    return NextResponse.json({
      success: true,
      program: program,
    });
  } catch (error) {
    console.error("Error generating program:", error);
    return NextResponse.json(
      { error: "Erreur lors de la génération du programme" },
      { status: 500 }
    );
  }
}

function getDifficultyLevels(level: string): string[] {
  switch (level) {
    case "beginner":
      return ["beginner"];
    case "intermediate":
      return ["beginner", "intermediate"];
    case "advanced":
      return ["beginner", "intermediate", "advanced"];
    default:
      return ["beginner"];
  }
}

function buildProgramPrompt(params: any, exercises: any[]): string {
  const exerciseNames = exercises.map((e) => e.name).join(", ");
  const goalLabels: Record<string, string> = {
    weight_loss: "perte de poids",
    muscle_gain: "prise de muscle",
    fitness: "remise en forme",
    strength: "force",
    flexibility: "souplesse",
  };

  const levelLabels: Record<string, string> = {
    beginner: "débutant",
    intermediate: "intermédiaire",
    advanced: "avancé",
  };

  return `Crée un programme d'entraînement avec ces paramètres:
- Objectif: ${goalLabels[params.goal] || params.goal}
- Niveau: ${levelLabels[params.level] || params.level}
- Durée: ${params.durationWeeks} semaines
- Séances par semaine: ${params.sessionsPerWeek}
- Durée par séance: ${params.sessionDurationMinutes} minutes
- Matériel disponible: ${params.equipment.join(", ") || "aucun"}
${params.physicalConstraints?.length ? `- Contraintes: ${params.physicalConstraints.join(", ")}` : ""}

Exercices disponibles dans la base de données (utilise EXACTEMENT ces noms):
${exerciseNames}

Génère un JSON avec cette structure:
{
  "name": "Nom du programme",
  "description": "Description courte",
  "sessions": [
    {
      "week": 1,
      "day": 1,
      "name": "Nom de la séance",
      "description": "Description",
      "duration": 45,
      "muscleGroups": ["chest", "triceps"],
      "exercises": [
        {
          "name": "Nom exact de l'exercice",
          "sets": 3,
          "reps": "12",
          "rest": 60,
          "notes": "Conseil technique"
        }
      ]
    }
  ]
}

Génère toutes les séances pour la première semaine (${params.sessionsPerWeek} séances).
Utilise UNIQUEMENT des exercices de la liste fournie.`;
}
