import { useState, useEffect, useCallback } from 'react';
import { Dumbbell, ArrowLeft, Check, ChevronRight, Sun, Moon, History, Volume2, Settings, Calendar, Edit, Image } from 'lucide-react';

const defaultWorkoutData = {
  push: {
    name: "PUSH",
    subtitle: "Pectoraux / Épaules / Triceps",
    color: "from-blue-500 to-blue-700",
    exercises: [
      { name: "Développé couché barre", sets: 4, reps: "8-10", rest: 90, focus: "Monte bien en charge, contrôle la descente", explanation: "Allongé sur un banc, barre au niveau de la poitrine. Pousse la barre vers le haut en contractant les pectoraux. Descends lentement en contrôlant le mouvement.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Développé incliné haltères", sets: 4, reps: "10", rest: 90, focus: "Contrôle la descente", explanation: "Sur banc incliné (30-45°), haltères en main. Monte en contractant le haut des pectoraux, descends avec contrôle.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Pompes (callisthénie)", sets: 3, reps: "max", rest: 90, explanation: "Position planche, mains largeur d'épaules. Descends en pliant les coudes jusqu'à frôler le sol, remonte en poussant fort.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Élévations latérales", sets: 4, reps: "15", rest: 60, explanation: "Debout, haltères le long du corps. Lève les bras sur les côtés jusqu'à hauteur d'épaules, coudes légèrement fléchis.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Dips (ou machine)", sets: 3, reps: "12", rest: 90, explanation: "Sur barres parallèles, corps suspendu. Descends en pliant les coudes, remonte en poussant. Cible triceps et bas des pecs.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Écartés poulie / pec deck", sets: 3, reps: "15", rest: 60, focus: "Bonne congestion en fin de séance", explanation: "Machine pec deck ou poulies : bras écartés, ramène les mains devant en contractant les pectoraux. Mouvement d'isolation.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" }
    ]
  },
  pull: {
    name: "PULL",
    subtitle: "Dos / Biceps / Arrière épaules",
    color: "from-green-500 to-green-700",
    exercises: [
      { name: "Tractions (callisthénie)", sets: 4, reps: "max", rest: 90, explanation: "Suspendu à une barre, mains en pronation (paumes vers l'avant). Tire-toi jusqu'à ce que le menton dépasse la barre.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Rowing barre ou T-bar", sets: 4, reps: "10", rest: 90, focus: "Tire les coudes vers les hanches", explanation: "Penché en avant, barre en main. Tire la barre vers le bas du ventre en ramenant les coudes vers l'arrière. Garde le dos droit.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Tirage horizontal poulie", sets: 4, reps: "12", rest: 90, focus: "Ne tire pas avec les bras", explanation: "Assis face à la poulie, tire la poignée vers ton ventre en ramenant les omoplates. Focus sur le dos, pas les bras.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Curl barre", sets: 3, reps: "10", rest: 60, explanation: "Debout, barre en supination (paumes vers le haut). Fléchis les coudes pour monter la barre, sans bouger les épaules.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Curl incliné", sets: 3, reps: "12", rest: 60, explanation: "Allongé sur banc incliné, haltères en main. Curl avec étirement maximal du biceps en position basse.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Oiseau poulie / haltères", sets: 3, reps: "15", rest: 60, explanation: "Penché en avant, bras écartés sur les côtés. Travaille l'arrière des épaules. Contrôle le mouvement.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" }
    ]
  },
  legs: {
    name: "LEGS",
    subtitle: "Jambes / Fessiers / Mollets",
    color: "from-orange-500 to-orange-700",
    exercises: [
      { name: "Presse à cuisses", sets: 4, reps: "12", rest: 90, explanation: "Assis sur la presse, pieds sur la plateforme. Pousse avec les jambes pour déplacer la charge. Descends avec contrôle.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Fentes arrière", sets: 3, reps: "10", rest: 90, explanation: "Debout, fais un pas en arrière et descends en fléchissant les genoux. Alterne les jambes. Travaille quadriceps et fessiers.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Leg extension (léger + tempo)", sets: 3, reps: "15", rest: 60, explanation: "Assis à la machine, tends les jambes vers l'avant. Utilise un poids léger et contrôle la descente (tempo lent).", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Leg curl", sets: 4, reps: "12", rest: 60, explanation: "Allongé sur la machine, ramène les talons vers les fesses. Travaille l'arrière des cuisses (ischios).", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Mollets à la presse", sets: 4, reps: "15", rest: 60, explanation: "Sur la presse, pieds en bas de la plateforme. Pousse avec la pointe des pieds pour travailler les mollets.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Gainage (callisthénie)", sets: 3, reps: "30-60s", rest: 60, explanation: "Position planche sur les avant-bras. Maintiens le corps droit et gainé. Renforce la sangle abdominale.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" }
    ]
  },
  upper: {
    name: "FULL UPPER",
    subtitle: "Haut du corps complet",
    color: "from-purple-500 to-purple-700",
    exercises: [
      { name: "Développé couché", sets: 3, reps: "8", rest: 90, explanation: "Allongé sur banc, barre au niveau de la poitrine. Pousse vers le haut en contractant les pectoraux.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Tractions pronation", sets: 3, reps: "8", rest: 90, explanation: "Suspendu à une barre, paumes vers l'avant. Tire-toi jusqu'à ce que le menton dépasse la barre.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Développé incliné", sets: 3, reps: "10", rest: 90, explanation: "Sur banc incliné, haltères ou barre. Monte en contractant le haut des pectoraux.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Curl + Extension triceps alternés", sets: 3, reps: "12", rest: 90, explanation: "Alterne entre curl biceps et extension triceps. Superset pour les bras.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Pompes déclinées / dips", sets: 3, reps: "max", rest: 90, explanation: "Pieds surélevés pour pompes, ou dips sur barres parallèles. Donne tout ce que tu as!", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Écartés poulie + élévations latérales", sets: 3, reps: "15", rest: 60, explanation: "Superset : écartés pour les pecs, puis élévations latérales pour les épaules. Congestion maximale!", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" }
    ]
  },
  stretchMorning: {
    name: "ÉTIREMENTS MATIN",
    subtitle: "Réveil musculaire et articulaire",
    color: "from-yellow-400 to-yellow-600",
    exercises: [
      { name: "Rotations du cou / épaules", sets: 1, reps: "30s", rest: 0, description: "Petits cercles dans un sens puis l'autre", explanation: "Fais des cercles lents avec ta tête, puis avec tes épaules. Réveille tes articulations en douceur.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Cercles de bras", sets: 1, reps: "30s", rest: 0, description: "Bras tendus, grands cercles avant/arrière", explanation: "Bras tendus sur les côtés, fais de grands cercles. Alternance avant et arrière pour mobiliser les épaules.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Rotation du tronc", sets: 1, reps: "30s", rest: 0, description: "Pieds écartés, tourne lentement", explanation: "Pieds ancrés au sol, tourne le haut du corps de gauche à droite. Mobilise la colonne vertébrale.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Montées de genoux / talons-fesses", sets: 1, reps: "1 min", rest: 0, description: "Rythme lent et contrôlé", explanation: "Alterne montées de genoux et talons vers fesses. Réveille les jambes progressivement.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Ouvertures de hanches", sets: 1, reps: "10/jambe", rest: 0, description: "Monte un genou et ouvre vers l'extérieur", explanation: "Lève un genou puis ouvre-le sur le côté. Mobilise les hanches, articulation essentielle.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Fentes dynamiques", sets: 1, reps: "10/jambe", rest: 0, description: "Avance, fléchis, reviens", explanation: "Pas en avant, descends en fente, reviens. Mouvement dynamique pour activer les jambes.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Squats légers + bras tendus", sets: 1, reps: "10-12", rest: 0, explanation: "Squat léger avec les bras tendus vers le haut. Réveille tout le corps en même temps.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Pont de fessier dynamique", sets: 1, reps: "15", rest: 0, explanation: "Allongé sur le dos, monte les hanches en contractant les fessiers. Descends et répète. Active la chaîne postérieure.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" }
    ]
  },
  stretchEvening: {
    name: "ÉTIREMENTS SOIR",
    subtitle: "Relaxation et récupération",
    color: "from-indigo-500 to-indigo-700",
    exercises: [
      { name: "Pectoraux / épaules", sets: 1, reps: "30s/côté", rest: 0, description: "Avant-bras sur mur, tourne le torse", explanation: "Place ton avant-bras sur un mur, tourne ton corps dans la direction opposée. Étire les pectoraux et l'avant de l'épaule.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Dos (chat / chien yoga)", sets: 1, reps: "30s", rest: 0, explanation: "À quatre pattes, alterne dos rond (chat) et dos creusé (chien). Mobilise et détend toute la colonne.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Fessiers", sets: 1, reps: "30s/côté", rest: 0, description: "Assis, cheville sur genou opposé", explanation: "Assis, place ta cheville sur ton genou opposé. Penche-toi légèrement en avant pour étirer le fessier.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Ischios", sets: 1, reps: "30s", rest: 0, description: "Assis, penche-toi vers l'avant", explanation: "Assis jambes tendues, penche-toi en avant pour toucher tes pieds. Étire l'arrière des cuisses.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Quadriceps", sets: 1, reps: "30s/jambe", rest: 0, description: "Debout, cheville vers fesses", explanation: "Debout, attrape ta cheville et tire vers les fesses. Maintiens l'équilibre et étire l'avant de la cuisse.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Mollets", sets: 1, reps: "30s/jambe", rest: 0, description: "Pied contre mur", explanation: "Pied contre le mur, talon au sol. Avance le corps pour étirer le mollet.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Cou / trapèzes", sets: 1, reps: "20-30s/côté", rest: 0, description: "Incline la tête sur le côté", explanation: "Incline doucement la tête sur le côté, aide avec ta main si besoin. Étire le cou et les trapèzes.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" },
      { name: "Respiration / relaxation", sets: 1, reps: "2 min", rest: 0, description: "Allongé, respiration profonde", explanation: "Allongé sur le dos, yeux fermés. Respire profondément et lentement. Relâche toutes les tensions du corps.", imageUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655580.png" }
    ]
  }
};

const daysOfWeek = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export default function WorkoutApp() {
  const [screen, setScreen] = useState('home');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Données personnalisées
  const [workoutData, setWorkoutData] = useState(defaultWorkoutData);
  const [weeklySchedule, setWeeklySchedule] = useState({
    0: 'push', // Lundi
    1: 'pull', // Mardi
    2: 'rest', // Mercredi
    3: 'legs', // Jeudi
    4: 'upper', // Vendredi
    5: 'rest', // Samedi
    6: 'rest'  // Dimanche
  });
  
  const [currentWeight, setCurrentWeight] = useState('');
  const [currentReps, setCurrentReps] = useState('');
  const [sessionData, setSessionData] = useState({});
  const [workoutHistory, setWorkoutHistory] = useState([]);
  
  // États pour l'édition
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [editingExercise, setEditingExercise] = useState(null);

  const playSound = useCallback(() => {
    if (!soundEnabled) return;
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }, [soundEnabled]);

  useEffect(() => {
    let interval;
    if (isResting && restTime > 0) {
      interval = setInterval(() => {
        setRestTime(prev => {
          if (prev <= 1) {
            setIsResting(false);
            playSound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTime, playSound]);

  const getTodayWorkout = () => {
    const today = new Date().getDay();
    const adjustedDay = today === 0 ? 6 : today - 1; // Ajuster pour que lundi = 0
    return weeklySchedule[adjustedDay];
  };

  const selectWorkout = (key) => {
    setSelectedWorkout(key);
    setScreen('workout');
    setCompletedExercises([]);
    setSessionData({});
  };

  const selectExercise = (index) => {
    setSelectedExercise(index);
    setCurrentSet(1);
    setIsResting(false);
    setCurrentWeight('');
    setCurrentReps('');
    setScreen('exercise');
  };

  const completeSet = () => {
    const exercise = workoutData[selectedWorkout].exercises[selectedExercise];
    const exerciseKey = `${selectedWorkout}-${selectedExercise}`;
    
    const setData = {
      set: currentSet,
      weight: currentWeight,
      reps: currentReps,
      timestamp: new Date().toISOString()
    };
    
    setSessionData(prev => ({
      ...prev,
      [exerciseKey]: [...(prev[exerciseKey] || []), setData]
    }));

    if (currentSet < exercise.sets) {
      setCurrentSet(prev => prev + 1);
      setCurrentWeight('');
      setCurrentReps('');
      if (exercise.rest > 0) {
        setRestTime(exercise.rest);
        setIsResting(true);
      }
    } else {
      completeExercise();
    }
  };

  const completeExercise = () => {
    setCompletedExercises(prev => [...prev, selectedExercise]);
    setScreen('workout');
    setSelectedExercise(null);
    setCurrentWeight('');
    setCurrentReps('');
  };

  const finishWorkout = () => {
    const workoutSession = {
      date: new Date().toISOString(),
      workout: workoutData[selectedWorkout].name,
      exercises: completedExercises.map(idx => {
        const exercise = workoutData[selectedWorkout].exercises[idx];
        const exerciseKey = `${selectedWorkout}-${idx}`;
        return {
          name: exercise.name,
          sets: sessionData[exerciseKey] || []
        };
      })
    };
    
    setWorkoutHistory(prev => [workoutSession, ...prev]);
    setScreen('home');
    setSelectedWorkout(null);
    setCompletedExercises([]);
    setSessionData({});
  };

  const skipRest = () => {
    setIsResting(false);
    setRestTime(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const updateExercise = (workoutKey, exerciseIndex, field, value) => {
    setWorkoutData(prev => ({
      ...prev,
      [workoutKey]: {
        ...prev[workoutKey],
        exercises: prev[workoutKey].exercises.map((ex, idx) => 
          idx === exerciseIndex ? { ...ex, [field]: value } : ex
        )
      }
    }));
  };

  // Home Screen avec planning de la semaine
  if (screen === 'home') {
    const todayWorkout = getTodayWorkout();
    const today = new Date().getDay();
    const adjustedDay = today === 0 ? 6 : today - 1;

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 pt-8">
            <Dumbbell className="w-16 h-16 mx-auto mb-4 text-blue-400" />
            <h1 className="text-4xl font-bold text-white mb-2">Mon Entraînement</h1>
            <p className="text-gray-400">{daysOfWeek[adjustedDay]}</p>
          </div>

          {/* Entraînement du jour */}
          {todayWorkout !== 'rest' ? (
            <div className={`bg-gradient-to-r ${workoutData[todayWorkout].color} p-6 rounded-xl mb-6 shadow-lg`}>
              <p className="text-white/80 text-sm mb-2">🎯 ENTRAÎNEMENT DU JOUR</p>
              <h2 className="text-3xl font-bold text-white mb-2">{workoutData[todayWorkout].name}</h2>
              <p className="text-white/80 mb-4">{workoutData[todayWorkout].subtitle}</p>
              <button
                onClick={() => selectWorkout(todayWorkout)}
                className="w-full py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg font-bold transition-colors"
              >
                Commencer la séance
              </button>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-6 rounded-xl mb-6 shadow-lg">
              <p className="text-white/80 text-sm mb-2">😴 JOUR DE REPOS</p>
              <h2 className="text-3xl font-bold text-white mb-2">Récupération</h2>
              <p className="text-white/80">Profite de ce jour pour te reposer et récupérer !</p>
            </div>
          )}

          {/* Accès rapide aux étirements */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => selectWorkout('stretchMorning')}
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-4 rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              <Sun className="w-8 h-8 mx-auto mb-2 text-white" />
              <div className="text-white font-bold">Étirements Matin</div>
            </button>
            <button
              onClick={() => selectWorkout('stretchEvening')}
              className="bg-gradient-to-r from-indigo-500 to-indigo-700 p-4 rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              <Moon className="w-8 h-8 mx-auto mb-2 text-white" />
              <div className="text-white font-bold">Étirements Soir</div>
            </button>
          </div>

          {/* Menu principal */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => setScreen('schedule')}
              className="w-full p-4 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors flex items-center justify-between text-white"
            >
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-3" />
                <span className="font-semibold">Planning de la semaine</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setScreen('allWorkouts')}
              className="w-full p-4 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors flex items-center justify-between text-white"
            >
              <div className="flex items-center">
                <Dumbbell className="w-5 h-5 mr-3" />
                <span className="font-semibold">Tous les entraînements</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setScreen('settings')}
              className="w-full p-4 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors flex items-center justify-between text-white"
            >
              <div className="flex items-center">
                <Settings className="w-5 h-5 mr-3" />
                <span className="font-semibold">Paramètres & Édition</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>

            {workoutHistory.length > 0 && (
              <button
                onClick={() => setScreen('history')}
                className="w-full p-4 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors flex items-center justify-between text-white"
              >
                <div className="flex items-center">
                  <History className="w-5 h-5 mr-3" />
                  <span className="font-semibold">Historique ({workoutHistory.length})</span>
                </div>
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-center">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                soundEnabled ? 'bg-green-600 hover:bg-green-500' : 'bg-gray-700 hover:bg-gray-600'
              } text-white`}
            >
              <Volume2 className="w-5 h-5 mr-2" />
              Son {soundEnabled ? 'activé' : 'désactivé'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Planning de la semaine
 if (screen === 'schedule') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setScreen('home')}
            className="mb-6 flex items-center text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </button>

          <h2 className="text-3xl font-bold text-white mb-6">Planning de la semaine</h2>

          <div className="space-y-3">
            {daysOfWeek.map((day, index) => {
              const workoutKey = weeklySchedule[index];
              const isToday = (new Date().getDay() === 0 ? 6 : new Date().getDay() - 1) === index;
              
              return (
                <div
                  key={index}
                  className={`p-4 rounded-xl ${
                    isToday ? 'bg-gradient-to-r from-blue-600 to-blue-800 ring-2 ring-blue-400' : 'bg-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center">
                        <span className="text-white font-semibold text-lg">{day}</span>
                        {isToday && <span className="ml-2 text-xs bg-blue-400 text-blue-900 px-2 py-1 rounded-full">Aujourd'hui</span>}
                      </div>
                      <div className="text-gray-300 mt-1">
                        {workoutKey === 'rest' ? (
                          <span className="text-gray-400">😴 Repos</span>
                        ) : (
                          <span className={`font-medium`}>
                            {workoutData[workoutKey]?.name || 'Non défini'}
                          </span>
                        )}
                      </div>
                    </div>
                    <select
                      value={workoutKey}
                      onChange={(e) => setWeeklySchedule(prev => ({ ...prev, [index]: e.target.value }))}
                      className="ml-4 px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="rest">Repos</option>
                      <option value="push">PUSH</option>
                      <option value="pull">PULL</option>
                      <option value="legs">LEGS</option>
                      <option value="upper">FULL UPPER</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Liste de tous les entraînements
  if (screen === 'allWorkouts') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setScreen('home')}
            className="mb-6 flex items-center text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </button>

          <h2 className="text-3xl font-bold text-white mb-6">Tous les entraînements</h2>

          <div className="space-y-4">
            {Object.entries(workoutData).map(([key, workout]) => (
              <button
                key={key}
                onClick={() => selectWorkout(key)}
                className={`w-full p-6 bg-gradient-to-r ${workout.color} rounded-xl shadow-lg hover:scale-105 transition-transform text-left`}
              >
                <h3 className="text-2xl font-bold text-white mb-2">{workout.name}</h3>
                <p className="text-white/80 mb-3">{workout.subtitle}</p>
                <div className="flex items-center text-white/70 text-sm">
                  <Dumbbell className="w-4 h-4 mr-2" />
                  {workout.exercises.length} exercices
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Paramètres & Édition
  if (screen === 'settings') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setScreen('home')}
            className="mb-6 flex items-center text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </button>

          <h2 className="text-3xl font-bold text-white mb-6">Paramètres & Édition</h2>

          <div className="space-y-4">
            {Object.entries(workoutData).map(([key, workout]) => (
              <div key={key} className="bg-gray-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{workout.name}</h3>
                    <p className="text-gray-400 text-sm">{workout.subtitle}</p>
                  </div>
                  <button
                    onClick={() => setEditingWorkout(editingWorkout === key ? null : key)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    {editingWorkout === key ? 'Fermer' : 'Modifier'}
                  </button>
                </div>

                {editingWorkout === key && (
                  <div className="space-y-4 mt-4">
                    {workout.exercises.map((exercise, idx) => (
                      <div key={idx} className="bg-gray-700 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white font-semibold">{exercise.name}</span>
                          <button
                            onClick={() => setEditingExercise(editingExercise === `${key}-${idx}` ? null : `${key}-${idx}`)}
                            className="text-blue-400 hover:text-blue-300 text-sm"
                          >
                            {editingExercise === `${key}-${idx}` ? 'Fermer' : 'Éditer'}
                          </button>
                        </div>

                        {editingExercise === `${key}-${idx}` && (
                          <div className="space-y-3">
                            <div>
                              <label className="text-gray-300 text-sm block mb-1">Nom de l'exercice</label>
                              <input
                                type="text"
                                value={exercise.name}
                                onChange={(e) => updateExercise(key, idx, 'name', e.target.value)}
                                className="w-full px-3 py-2 bg-gray-600 text-white rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
                              />
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                              <div>
                                <label className="text-gray-300 text-sm block mb-1">Séries</label>
                                <input
                                  type="number"
                                  value={exercise.sets}
                                  onChange={(e) => updateExercise(key, idx, 'sets', parseInt(e.target.value))}
                                  className="w-full px-3 py-2 bg-gray-600 text-white rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-gray-300 text-sm block mb-1">Reps</label>
                                <input
                                  type="text"
                                  value={exercise.reps}
                                  onChange={(e) => updateExercise(key, idx, 'reps', e.target.value)}
                                  className="w-full px-3 py-2 bg-gray-600 text-white rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-gray-300 text-sm block mb-1">Repos (s)</label>
                                <input
                                  type="number"
                                  value={exercise.rest}
                                  onChange={(e) => updateExercise(key, idx, 'rest', parseInt(e.target.value))}
                                  className="w-full px-3 py-2 bg-gray-600 text-white rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="text-gray-300 text-sm block mb-1">Explication</label>
                              <textarea
                                value={exercise.explanation}
                                onChange={(e) => updateExercise(key, idx, 'explanation', e.target.value)}
                                rows="3"
                                className="w-full px-3 py-2 bg-gray-600 text-white rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
                              />
                            </div>

                            {exercise.focus && (
                              <div>
                                <label className="text-gray-300 text-sm block mb-1">Point de focus</label>
                                <input
                                  type="text"
                                  value={exercise.focus}
                                  onChange={(e) => updateExercise(key, idx, 'focus', e.target.value)}
                                  className="w-full px-3 py-2 bg-gray-600 text-white rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
                                />
                              </div>
                            )}

                            {exercise.description && (
                              <div>
                                <label className="text-gray-300 text-sm block mb-1">Description</label>
                                <input
                                  type="text"
                                  value={exercise.description}
                                  onChange={(e) => updateExercise(key, idx, 'description', e.target.value)}
                                  className="w-full px-3 py-2 bg-gray-600 text-white rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
                                />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Historique
  if (screen === 'history') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setScreen('home')}
            className="mb-6 flex items-center text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </button>

          <h2 className="text-3xl font-bold text-white mb-6">Historique des séances</h2>

          <div className="space-y-4">
            {workoutHistory.map((session, idx) => (
              <div key={idx} className="bg-gray-800 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{session.workout}</h3>
                  <span className="text-gray-400 text-sm">{formatDate(session.date)}</span>
                </div>
                <div className="space-y-2">
                  {session.exercises.map((ex, exIdx) => (
                    <div key={exIdx} className="bg-gray-700 rounded-lg p-3">
                      <div className="text-white font-semibold mb-2">{ex.name}</div>
                      <div className="space-y-1">
                        {ex.sets.map((set, setIdx) => (
                          <div key={setIdx} className="text-gray-300 text-sm flex justify-between">
                            <span>Série {set.set}</span>
                            <span>{set.weight}kg × {set.reps} reps</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Écran de sélection des exercices
  if (screen === 'workout') {
    const workout = workoutData[selectedWorkout];
    const progress = (completedExercises.length / workout.exercises.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setScreen('home')}
            className="mb-6 flex items-center text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </button>

          <div className={`bg-gradient-to-r ${workout.color} p-6 rounded-xl mb-6 shadow-lg`}>
            <h2 className="text-3xl font-bold text-white mb-2">{workout.name}</h2>
            <p className="text-white/80 mb-4">{workout.subtitle}</p>
            <div className="bg-white/20 rounded-full h-2 overflow-hidden">
              <div
                className="bg-white h-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-white/80 text-sm mt-2">
              {completedExercises.length} / {workout.exercises.length} exercices complétés
            </p>
          </div>

          <div className="space-y-3">
            {workout.exercises.map((exercise, index) => {
              const isCompleted = completedExercises.includes(index);
              const exerciseKey = `${selectedWorkout}-${index}`;
              const hasSets = sessionData[exerciseKey]?.length > 0;

              return (
                <button
                  key={index}
                  onClick={() => selectExercise(index)}
                  className={`w-full p-4 rounded-xl transition-all ${
                    isCompleted
                      ? 'bg-green-600 hover:bg-green-500'
                      : 'bg-gray-800 hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-left">
                      <div className="flex items-center">
                        {isCompleted && <Check className="w-5 h-5 mr-2 text-white" />}
                        <span className="text-white font-semibold">{exercise.name}</span>
                      </div>
                      <div className="text-gray-300 text-sm mt-1">
                        {exercise.sets} × {exercise.reps} reps
                        {exercise.rest > 0 && ` • ${exercise.rest}s repos`}
                      </div>
                      {exercise.focus && (
                        <div className="text-blue-300 text-sm mt-1 italic">💡 {exercise.focus}</div>
                      )}
                      {hasSets && (
                        <div className="text-green-300 text-xs mt-1">
                          ✓ {sessionData[exerciseKey].length} série(s) enregistrée(s)
                        </div>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              );
            })}
          </div>

          {completedExercises.length > 0 && (
            <button
              onClick={finishWorkout}
              className="w-full mt-6 py-4 bg-gradient-to-r from-green-500 to-green-700 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              Terminer la séance
            </button>
          )}
        </div>
      </div>
    );
  }

  // Écran d'exercice
  if (screen === 'exercise') {
    const exercise = workoutData[selectedWorkout].exercises[selectedExercise];

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setScreen('workout')}
            className="mb-6 flex items-center text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour aux exercices
          </button>

          <div className="bg-gray-800 rounded-xl p-6 mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">{exercise.name}</h2>
            <p className="text-gray-400 mb-4">
              Série {currentSet} / {exercise.sets}
            </p>

            {/* Explication de l'exercice */}
            <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 mb-4">
              <div className="flex items-start">
                <div className="bg-blue-500 rounded-full p-2 mr-3 flex-shrink-0">
                  <Image className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-blue-300 font-semibold mb-2">Comment faire cet exercice</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{exercise.explanation}</p>
                  {exercise.focus && (
                    <div className="mt-3 pt-3 border-t border-blue-500/30">
                      <p className="text-blue-200 text-sm">
                        <span className="font-semibold">💡 Point de focus :</span> {exercise.focus}
                      </p>
                    </div>
                  )}
                  {exercise.description && (
                    <div className="mt-2">
                      <p className="text-gray-400 text-sm italic">{exercise.description}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Poids (kg)</label>
                <input
                  type="number"
                  value={currentWeight}
                  onChange={(e) => setCurrentWeight(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg text-xl font-bold text-center border-2 border-gray-600 focus:border-blue-500 focus:outline-none"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Répétitions</label>
                <input
                  type="number"
                  value={currentReps}
                  onChange={(e) => setCurrentReps(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg text-xl font-bold text-center border-2 border-gray-600 focus:border-blue-500 focus:outline-none"
                  placeholder="0"
                />
              </div>
            </div>

            {isResting ? (
              <div className="text-center">
                <div className="bg-orange-500 rounded-full w-32 h-32 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">{formatTime(restTime)}</span>
                </div>
                <p className="text-gray-400 mb-4">Temps de repos</p>
                <button
                  onClick={skipRest}
                  className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
                >
                  Passer le repos
                </button>
              </div>
            ) : (
              <button
                onClick={completeSet}
                disabled={!currentWeight || !currentReps}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all ${
                  currentWeight && currentReps
                    ? 'bg-gradient-to-r from-green-500 to-green-700 hover:scale-105'
                    : 'bg-gray-700 cursor-not-allowed'
                }`}
              >
                <Check className="w-6 h-6 inline mr-2" />
                Valider la série
              </button>
            )}
          </div>

          {/* Historique des séries de cet exercice */}
          {sessionData[`${selectedWorkout}-${selectedExercise}`]?.length > 0 && (
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-3">Séries complétées</h3>
              <div className="space-y-2">
                {sessionData[`${selectedWorkout}-${selectedExercise}`].map((set, idx) => (
                  <div key={idx} className="flex justify-between text-gray-300 bg-gray-700 p-3 rounded-lg">
                    <span>Série {set.set}</span>
                    <span className="font-bold">{set.weight}kg × {set.reps} reps</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
