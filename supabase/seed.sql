-- ===========================================
-- FitProgram - Seed Data
-- ===========================================

-- ===========================================
-- Exercises (échantillon de 30 exercices)
-- ===========================================

INSERT INTO exercises (name, description, instructions, muscle_groups, equipment, difficulty, video_url, thumbnail_url) VALUES

-- Exercices poids du corps - Débutant
('Pompes sur genoux', 'Version simplifiée des pompes classiques', 'Position à quatre pattes, mains écartées. Descendez la poitrine vers le sol en gardant le dos droit. Remontez en poussant.', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['none'], 'beginner', NULL, NULL),
('Squats', 'Exercice de base pour les jambes', 'Pieds écartés largeur épaules. Descendez comme pour vous asseoir, cuisses parallèles au sol. Remontez en poussant sur les talons.', ARRAY['quadriceps', 'glutes', 'hamstrings'], ARRAY['none'], 'beginner', NULL, NULL),
('Planche', 'Exercice statique pour le gainage', 'En appui sur les avant-bras et les pointes de pieds. Gardez le corps aligné, contractez les abdominaux. Maintenez la position.', ARRAY['core'], ARRAY['none'], 'beginner', NULL, NULL),
('Fentes avant', 'Exercice unilatéral pour les jambes', 'Un grand pas en avant, descendez le genou arrière vers le sol. Gardez le buste droit. Alternez les jambes.', ARRAY['quadriceps', 'glutes', 'hamstrings'], ARRAY['none'], 'beginner', NULL, NULL),
('Mountain climbers', 'Exercice cardio et gainage', 'En position de pompe, amenez alternativement les genoux vers la poitrine rapidement. Gardez le dos plat.', ARRAY['core', 'quadriceps'], ARRAY['none'], 'beginner', NULL, NULL),
('Crunchs', 'Exercice de base pour les abdominaux', 'Allongé sur le dos, genoux pliés. Soulevez les épaules du sol en contractant les abdos. Redescendez contrôlé.', ARRAY['core'], ARRAY['none'], 'beginner', NULL, NULL),
('Pont fessier', 'Exercice ciblant les fessiers', 'Allongé sur le dos, pieds au sol. Soulevez les hanches en contractant les fessiers. Maintenez en haut puis redescendez.', ARRAY['glutes', 'hamstrings'], ARRAY['none'], 'beginner', NULL, NULL),
('Superman', 'Renforcement du bas du dos', 'Allongé sur le ventre, bras tendus devant. Soulevez bras et jambes simultanément. Maintenez 2-3 secondes.', ARRAY['back', 'core'], ARRAY['none'], 'beginner', NULL, NULL),
('Jumping jacks', 'Exercice cardio classique', 'Debout, pieds joints. Sautez en écartant les jambes et en levant les bras au-dessus de la tête. Revenez position initiale.', ARRAY['full_body'], ARRAY['none'], 'beginner', NULL, NULL),
('Dips sur chaise', 'Triceps avec support', 'Mains sur le bord d''une chaise, jambes tendues. Descendez en pliant les coudes, remontez en poussant.', ARRAY['triceps', 'chest', 'shoulders'], ARRAY['none'], 'beginner', NULL, NULL),

-- Exercices poids du corps - Intermédiaire
('Pompes classiques', 'Le grand classique pour le haut du corps', 'Mains au sol écartées, corps aligné. Descendez la poitrine près du sol, remontez en extension complète.', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['none'], 'intermediate', NULL, NULL),
('Squats sautés', 'Version explosive des squats', 'Squat classique puis explosion vers le haut. Atterrissez en douceur et enchaînez.', ARRAY['quadriceps', 'glutes', 'calves'], ARRAY['none'], 'intermediate', NULL, NULL),
('Burpees', 'Exercice complet haute intensité', 'De debout, descendez en squat, placez les mains au sol, sautez en position pompe, pompe, ramenez les pieds, sautez bras en l''air.', ARRAY['full_body'], ARRAY['none'], 'intermediate', NULL, NULL),
('Planche latérale', 'Gainage obliques', 'En appui sur un avant-bras, corps de profil aligné. Maintenez la position en contractant les obliques.', ARRAY['core'], ARRAY['none'], 'intermediate', NULL, NULL),
('Fentes sautées', 'Fentes dynamiques', 'En position de fente, sautez pour alterner les jambes en l''air. Atterrissez en douceur.', ARRAY['quadriceps', 'glutes'], ARRAY['none'], 'intermediate', NULL, NULL),

-- Exercices avec haltères - Débutant
('Curl biceps haltères', 'Exercice d''isolation biceps', 'Debout, haltères le long du corps. Montez les haltères vers les épaules en contractant les biceps. Contrôlez la descente.', ARRAY['biceps'], ARRAY['dumbbells'], 'beginner', NULL, NULL),
('Développé épaules haltères', 'Renforcement des épaules', 'Assis ou debout, haltères à hauteur d''épaules. Poussez vers le haut jusqu''à extension des bras. Redescendez contrôlé.', ARRAY['shoulders', 'triceps'], ARRAY['dumbbells'], 'beginner', NULL, NULL),
('Rowing un bras', 'Exercice de tirage pour le dos', 'Un genou et une main sur un banc. Tirez l''haltère vers la hanche en gardant le coude près du corps.', ARRAY['back', 'biceps'], ARRAY['dumbbells', 'bench'], 'beginner', NULL, NULL),
('Goblet squat', 'Squat avec charge avant', 'Haltère tenu contre la poitrine. Squat classique en gardant le buste droit et le coude entre les genoux.', ARRAY['quadriceps', 'glutes', 'core'], ARRAY['dumbbells'], 'beginner', NULL, NULL),
('Extensions triceps', 'Isolation triceps', 'Un haltère tenu à deux mains derrière la tête. Étendez les bras vers le haut. Contrôlez la descente.', ARRAY['triceps'], ARRAY['dumbbells'], 'beginner', NULL, NULL),

-- Exercices avec haltères - Intermédiaire
('Développé couché haltères', 'Le roi des exercices pectoraux', 'Allongé sur banc, haltères à hauteur de poitrine. Poussez vers le haut puis redescendez contrôlé.', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['dumbbells', 'bench'], 'intermediate', NULL, NULL),
('Fentes marchées haltères', 'Fentes dynamiques avec charge', 'Haltères le long du corps. Avancez en fente, alternez les jambes en marchant.', ARRAY['quadriceps', 'glutes', 'hamstrings'], ARRAY['dumbbells'], 'intermediate', NULL, NULL),
('Rowing buste penché', 'Tirage bilatéral dos', 'Buste penché à 45°, haltères pendants. Tirez vers la taille en serrant les omoplates.', ARRAY['back', 'biceps'], ARRAY['dumbbells'], 'intermediate', NULL, NULL),
('Arnold press', 'Développé épaules avec rotation', 'Haltères devant les épaules, paumes vers vous. Montez en tournant les poignets, paumes vers l''avant en haut.', ARRAY['shoulders'], ARRAY['dumbbells'], 'intermediate', NULL, NULL),
('Romanian deadlift', 'Soulevé de terre jambes tendues', 'Haltères devant les cuisses. Penchez-vous en gardant les jambes quasi tendues. Contractez les ischio-jambiers pour remonter.', ARRAY['hamstrings', 'glutes', 'back'], ARRAY['dumbbells'], 'intermediate', NULL, NULL),

-- Exercices avancés
('Pompes diamant', 'Pompes triceps', 'Mains rapprochées formant un diamant sous la poitrine. Pompes en gardant les coudes près du corps.', ARRAY['triceps', 'chest'], ARRAY['none'], 'advanced', NULL, NULL),
('Pistol squat', 'Squat unipodal', 'Debout sur une jambe, l''autre tendue devant. Descendez en squat complet puis remontez.', ARRAY['quadriceps', 'glutes', 'core'], ARRAY['none'], 'advanced', NULL, NULL),
('Tractions', 'Tirage vertical au poids du corps', 'Suspendu à une barre, tirez-vous jusqu''à ce que le menton dépasse la barre. Redescendez contrôlé.', ARRAY['back', 'biceps'], ARRAY['pull_up_bar'], 'advanced', NULL, NULL),
('Dips parallettes', 'Triceps et pectoraux avancé', 'Suspendu entre deux barres parallèles. Descendez en pliant les coudes, remontez en extension complète.', ARRAY['triceps', 'chest', 'shoulders'], ARRAY['none'], 'advanced', NULL, NULL),
('Clean and press', 'Mouvement complet avec haltères', 'Haltères au sol. Tirez jusqu''aux épaules (clean) puis poussez au-dessus de la tête (press).', ARRAY['full_body', 'shoulders'], ARRAY['dumbbells'], 'advanced', NULL, NULL);

-- ===========================================
-- Plan pricing metadata (for reference)
-- ===========================================
-- Note: Ces données sont gérées côté application
-- FREE: 0€
-- PREMIUM: 9.99€/mois ou 79.99€/an
-- ULTRA: 14.99€/mois ou 119€/an
