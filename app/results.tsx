import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import {
  MoonStarIcon,
  SunIcon,
  TrophyIcon,
  RotateCcwIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowLeftIcon,
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Quiz Questions Data (same as other files)
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What does 'API' stand for in programming?",
    options: [
      'Application Programming Interface',
      'Advanced Programming Integration',
      'Automated Program Interface',
      'Application Process Integration',
    ],
    correctAnswer: 0,
    explanation:
      "API stands for Application Programming Interface - it's a set of protocols and tools for building software applications.",
  },
  {
    id: 2,
    question: 'Which programming language is primarily used for Android app development?',
    options: ['Swift', 'Kotlin', 'Objective-C', 'C#'],
    correctAnswer: 1,
    explanation:
      'Kotlin is the preferred language for Android development, though Java is also widely used.',
  },
  {
    id: 3,
    question: 'What is React Native primarily used for?',
    options: [
      'Web development only',
      'Mobile app development',
      'Desktop applications',
      'Server-side programming',
    ],
    correctAnswer: 1,
    explanation:
      'React Native is a framework for building cross-platform mobile applications using React.',
  },
  {
    id: 4,
    question: "What does 'Git' refer to in software development?",
    options: [
      'A programming language',
      'A version control system',
      'A database management system',
      'A web framework',
    ],
    correctAnswer: 1,
    explanation:
      'Git is a distributed version control system used for tracking changes in source code during software development.',
  },
  {
    id: 5,
    question: 'Which company developed the JavaScript programming language?',
    options: ['Microsoft', 'Google', 'Netscape', 'Apple'],
    correctAnswer: 2,
    explanation:
      'JavaScript was created by Brendan Eich at Netscape Communications Corporation in 1995.',
  },
  {
    id: 6,
    question: "What does 'CSS' stand for?",
    options: [
      'Computer Style Sheets',
      'Cascading Style Sheets',
      'Creative Style System',
      'Centralized Style Sheets',
    ],
    correctAnswer: 1,
    explanation:
      "CSS stands for Cascading Style Sheets - it's used for styling and formatting web pages.",
  },
  {
    id: 7,
    question: 'Which of the following is NOT a JavaScript framework?',
    options: ['React', 'Angular', 'Vue', 'Django'],
    correctAnswer: 3,
    explanation: 'Django is a Python web framework, not a JavaScript framework.',
  },
  {
    id: 8,
    question: "What does 'HTTP' stand for?",
    options: [
      'HyperText Transfer Protocol',
      'High Transfer Text Protocol',
      'Home Transfer Text Protocol',
      'HyperText Transport Protocol',
    ],
    correctAnswer: 0,
    explanation:
      'HTTP stands for HyperText Transfer Protocol - the foundation of data communication on the web.',
  },
  {
    id: 9,
    question: 'Which database is known for being NoSQL?',
    options: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
    correctAnswer: 2,
    explanation:
      'MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents.',
  },
  {
    id: 10,
    question: "What does 'IDE' stand for in software development?",
    options: [
      'Integrated Development Environment',
      'Internet Development Engine',
      'Interactive Design Environment',
      'Intelligent Development Engine',
    ],
    correctAnswer: 0,
    explanation:
      'IDE stands for Integrated Development Environment - a software application that provides comprehensive facilities for software development.',
  },
];

const SCREEN_OPTIONS = {
  title: 'Results',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

export default function ResultsScreen() {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const params = useLocalSearchParams();
  const iconColor = colorScheme === 'light' ? 'black' : 'white';

  const score = parseInt(params.score as string);
  const total = parseInt(params.total as string);
  const answers = JSON.parse(params.answers as string) as (number | null)[];

  const percentage = Math.round((score / total) * 100);
  const isPassing = percentage >= 70;

  const getScoreMessage = () => {
    if (percentage >= 90) return 'Outstanding! 🎉';
    if (percentage >= 80) return 'Excellent! 🌟';
    if (percentage >= 70) return 'Good job! 👍';
    if (percentage >= 60) return 'Not bad! 💪';
    return 'Keep learning! 📚';
  };

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const restartQuiz = () => {
    router.push('/');
  };

  const viewReview = () => {
    router.push('/review');
  };

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <ScrollView className="mt-8 flex-1 bg-background">
        <SafeAreaView className="px-6 py-8">
          <View className="mb-8 items-center">
            <View className="mb-6 h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 p-1 shadow-2xl">
              <View className="h-full w-full items-center justify-center rounded-full bg-background">
                <View className="h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-primary/5">
                  <TrophyIcon size={60} className="text-primary" color={iconColor} />
                </View>
              </View>
            </View>

            <Text className="mb-3 text-4xl font-bold text-foreground">Quiz Complete!</Text>
            <Text className="mb-2 text-xl font-semibold text-primary">{getScoreMessage()}</Text>

            <View className="mb-6 h-32 w-32 items-center justify-center rounded-full border-4 border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5">
              <Text className={`text-4xl font-bold ${getScoreColor()}`}>{percentage}%</Text>
              <Text className="text-sm text-muted-foreground">
                {score}/{total} correct
              </Text>
            </View>

            <View className="mb-8 w-full max-w-sm gap-4">
              <View className="flex-row items-center justify-between rounded-xl bg-primary/5 p-4">
                <Text className="font-semibold text-foreground">Correct Answers</Text>
                <Text className="text-lg font-bold text-green-600">{score}</Text>
              </View>

              <View className="flex-row items-center justify-between rounded-xl bg-primary/5 p-4">
                <Text className="font-semibold text-foreground">Incorrect Answers</Text>
                <Text className="text-lg font-bold text-red-600">{total - score}</Text>
              </View>

              <View className="flex-row items-center justify-between rounded-xl bg-primary/5 p-4">
                <Text className="font-semibold text-foreground">Total Questions</Text>
                <Text className="text-lg font-bold text-primary">{total}</Text>
              </View>
            </View>

            <View className="w-full max-w-sm gap-4">
              <TouchableOpacity
                onPress={viewReview}
                className="w-full flex-row items-center justify-center gap-3 rounded-xl bg-primary px-8 py-4 shadow-lg">
                <CheckCircleIcon
                  size={20}
                  className="text-primary-foreground"
                  color={colorScheme === 'light' ? 'white' : 'black'}
                />
                <Text className="text-lg font-semibold text-primary-foreground">
                  Review Answers
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={restartQuiz}
                className="w-full flex-row items-center justify-center gap-3 rounded-xl border-2 border-primary/20 bg-secondary/50 px-8 py-4">
                <RotateCcwIcon size={20} className="text-secondary-foreground" color={iconColor} />
                <Text className="text-lg font-semibold text-secondary-foreground">Try Again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <TouchableOpacity
      onPress={toggleColorScheme}
      className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5 text-primary" />
    </TouchableOpacity>
  );
}
