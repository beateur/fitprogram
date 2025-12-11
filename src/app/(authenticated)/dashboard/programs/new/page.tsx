"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  generateProgramSchema,
  type GenerateProgramInput,
} from "@/lib/validations";
import {
  goalOptions,
  levelOptions,
  equipmentOptions,
} from "@/lib/config";

export default function NewProgramPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);

  const form = useForm<GenerateProgramInput>({
    resolver: zodResolver(generateProgramSchema),
    defaultValues: {
      goal: "fitness",
      level: "beginner",
      equipment: ["none"],
      durationWeeks: 8,
      sessionsPerWeek: 3,
      sessionDurationMinutes: 45,
      physicalConstraints: [],
    },
  });

  async function onSubmit(data: GenerateProgramInput) {
    setIsGenerating(true);

    try {
      const response = await fetch("/api/ai/generate-program", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Erreur lors de la génération");
      }

      toast.success("Programme généré avec succès !");
      router.push(`/dashboard/program/${result.program.id}`);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la génération du programme");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Nouveau programme</h1>
        <p className="text-muted-foreground">
          Répondez à quelques questions pour générer votre programme personnalisé
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Objectif */}
          <Card>
            <CardHeader>
              <CardTitle>Quel est votre objectif ?</CardTitle>
              <CardDescription>
                Choisissez l&apos;objectif principal de votre programme
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="goal"
                render={({ field }) => (
                  <FormItem>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un objectif" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {goalOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Niveau */}
          <Card>
            <CardHeader>
              <CardTitle>Quel est votre niveau ?</CardTitle>
              <CardDescription>
                Soyez honnête pour un programme adapté
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un niveau" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {levelOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            <div>
                              <p className="font-medium">{option.label}</p>
                              <p className="text-xs text-muted-foreground">
                                {option.description}
                              </p>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Matériel */}
          <Card>
            <CardHeader>
              <CardTitle>Quel matériel avez-vous ?</CardTitle>
              <CardDescription>
                Sélectionnez tout le matériel disponible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="equipment"
                render={() => (
                  <FormItem>
                    <div className="grid grid-cols-2 gap-4">
                      {equipmentOptions.map((option) => (
                        <FormField
                          key={option.value}
                          control={form.control}
                          name="equipment"
                          render={({ field }) => (
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(option.value)}
                                  onCheckedChange={(checked) => {
                                    if (checked) {
                                      field.onChange([
                                        ...field.value,
                                        option.value,
                                      ]);
                                    } else {
                                      field.onChange(
                                        field.value?.filter(
                                          (v) => v !== option.value
                                        )
                                      );
                                    }
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer">
                                {option.label}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Durée et fréquence */}
          <Card>
            <CardHeader>
              <CardTitle>Durée et fréquence</CardTitle>
              <CardDescription>
                Configurez la durée de votre programme
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="durationWeeks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Durée du programme : {field.value} semaines
                    </FormLabel>
                    <FormControl>
                      <Slider
                        min={4}
                        max={12}
                        step={1}
                        value={[field.value]}
                        onValueChange={(v) => field.onChange(v[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sessionsPerWeek"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Séances par semaine : {field.value}
                    </FormLabel>
                    <FormControl>
                      <Slider
                        min={2}
                        max={6}
                        step={1}
                        value={[field.value]}
                        onValueChange={(v) => field.onChange(v[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sessionDurationMinutes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Durée par séance : {field.value} minutes
                    </FormLabel>
                    <FormControl>
                      <Slider
                        min={20}
                        max={90}
                        step={5}
                        value={[field.value]}
                        onValueChange={(v) => field.onChange(v[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Button
            type="submit"
            className="w-full gap-2"
            size="lg"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Génération en cours...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Générer mon programme
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
