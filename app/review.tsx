import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import {
  MoonStarIcon,
  SunIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  RotateCcwIcon,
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
  title: 'Review',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

export default function ReviewScreen() {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const iconColor = colorScheme === 'light' ? 'black' : 'white';

  const restartQuiz = () => {
    router.push('/');
  };

  const goBack = () => {
    router.back();
  };

  const getOptionStyle = (questionIndex: number, optionIndex: number) => {
    const question = QUIZ_QUESTIONS[questionIndex];
    const isCorrect = optionIndex === question.correctAnswer;
    const isSelected = false; // We'll show all options in review

    if (isCorrect) {
      return 'bg-green-100 border-green-500 border-2';
    }

    return 'bg-card border border-border';
  };

  const getOptionTextStyle = (questionIndex: number, optionIndex: number) => {
    const question = QUIZ_QUESTIONS[questionIndex];
    const isCorrect = optionIndex === question.correctAnswer;

    if (isCorrect) {
      return 'text-green-700 font-semibold';
    }

    return 'text-foreground';
  };

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <ScrollView className="mt-8 flex-1 bg-background">
        <SafeAreaView className="px-6 py-8">
          {/* Header */}
          <View className="mb-8">
            <Text className="mb-2 text-3xl font-bold text-foreground">Answer Review</Text>
            <Text className="text-base text-muted-foreground">
              Review all questions and their correct answers
            </Text>
          </View>

          {/* Questions Review */}
          <View className="mb-8 gap-6">
            {QUIZ_QUESTIONS.map((question, questionIndex) => (
              <View
                key={question.id}
                className="rounded-xl border border-border bg-card p-6 shadow-sm">
                {/* Question Header */}
                <View className="mb-4 flex-row items-start gap-3">
                  <View className="h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Text className="text-sm font-bold text-primary">{question.id}</Text>
                  </View>
                  <Text className="flex-1 text-lg font-semibold leading-6 text-foreground">
                    {question.question}
                  </Text>
                </View>

                {/* Options */}
                <View className="mb-4 gap-3">
                  {question.options.map((option, optionIndex) => (
                    <View
                      key={optionIndex}
                      className={`rounded-lg p-3 ${getOptionStyle(questionIndex, optionIndex)}`}>
                      <View className="flex-row items-center gap-3">
                        <View className="h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                          <Text className="text-xs font-bold text-primary">
                            {String.fromCharCode(65 + optionIndex)}
                          </Text>
                        </View>
                        <Text
                          className={`flex-1 text-base ${getOptionTextStyle(questionIndex, optionIndex)}`}>
                          {option}
                        </Text>
                        {optionIndex === question.correctAnswer && (
                          <Icon
                            as={CheckCircleIcon}
                            size={20}
                            className="text-green-600"
                            color="#16a34a"
                          />
                        )}
                      </View>
                    </View>
                  ))}
                </View>

                {/* Explanation */}
                <View className="rounded-lg bg-primary/5 p-4">
                  <Text className="mb-1 text-sm font-medium text-primary">Explanation:</Text>
                  <Text className="text-sm leading-5 text-foreground">{question.explanation}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Action Buttons */}
          <View className="gap-4">
            <TouchableOpacity
              onPress={restartQuiz}
              className="w-full flex-row items-center justify-center gap-3 rounded-xl bg-primary px-8 py-4 shadow-lg">
              <RotateCcwIcon
                size={20}
                className="text-primary-foreground"
                color={colorScheme === 'light' ? 'white' : 'black'}
              />
              <Text className="text-lg font-semibold text-primary-foreground">Take Quiz Again</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={goBack}
              className="w-full flex-row items-center justify-center gap-3 rounded-xl border-2 border-primary/20 bg-secondary/50 px-8 py-4">
              <ArrowLeftIcon size={20} className="text-secondary-foreground" color={iconColor} />
              <Text className="text-lg font-semibold text-secondary-foreground">
                Back to Results
              </Text>
            </TouchableOpacity>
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
