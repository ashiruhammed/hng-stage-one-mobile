import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Stack, useRouter } from 'expo-router';
import {
  MoonStarIcon,
  SunIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
  title: 'Quiz',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

export default function QuizScreen() {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const iconColor = colorScheme === 'light' ? 'black' : 'white';

  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<(number | null)[]>(
    new Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [timeLeft, setTimeLeft] = React.useState(30);
  const [isTimerActive, setIsTimerActive] = React.useState(true);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === QUIZ_QUESTIONS.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;

  React.useEffect(() => {
    if (!isTimerActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNextQuestion();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimerActive, currentQuestionIndex]);

  React.useEffect(() => {
    setTimeLeft(30);
    setIsTimerActive(true);
  }, [currentQuestionIndex]);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(newAnswers);
    setIsTimerActive(false);
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      const score = answers.reduce((acc: number, answer: number | null, index: number) => {
        return acc + (answer === QUIZ_QUESTIONS[index].correctAnswer ? 1 : 0);
      }, 0);

      router.push({
        pathname: '/results',
        params: {
          score: score.toString(),
          total: QUIZ_QUESTIONS.length.toString(),
          answers: JSON.stringify(answers),
        },
      });
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const getOptionStyle = (optionIndex: number) => {
    const isSelected = answers[currentQuestionIndex] === optionIndex;
    const isCorrect = optionIndex === currentQuestion.correctAnswer;

    if (isSelected) {
      return isCorrect
        ? 'bg-green-100 border-green-500 border-2'
        : 'bg-red-100 border-red-500 border-2';
    }

    return 'bg-card border border-border';
  };

  const getOptionTextStyle = (optionIndex: number) => {
    const isSelected = answers[currentQuestionIndex] === optionIndex;
    const isCorrect = optionIndex === currentQuestion.correctAnswer;

    if (isSelected) {
      return isCorrect ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold';
    }

    return 'text-foreground';
  };

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <SafeAreaView className="mt-6 flex-1 bg-background">
        <View className="flex-1 px-6 py-8">
          <View className="mb-8">
            <View className="mb-2 flex-row items-center justify-between">
              <Text className="text-sm font-medium text-muted-foreground">
                Question {currentQuestionIndex + 1} of {QUIZ_QUESTIONS.length}
              </Text>
              <View className="flex-row items-center gap-2">
                <ClockIcon size={16} className="text-primary" color={iconColor} />
                <Text className="text-sm font-medium text-primary">{timeLeft}s</Text>
              </View>
            </View>
            <View className="h-2 rounded-full bg-muted">
              <View
                className="h-2 rounded-full bg-primary transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </View>
          </View>

          <View className="mb-8">
            <Text className="mb-6 text-xl font-bold leading-7 text-foreground">
              {currentQuestion.question}
            </Text>
          </View>

          <View className="mb-8 flex-1">
            <View className="gap-3">
              {currentQuestion.options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleAnswerSelect(index)}
                  className={`rounded-xl p-4 ${getOptionStyle(index)}`}
                  disabled={answers[currentQuestionIndex] !== null}>
                  <View className="flex-row items-center gap-3">
                    <View className="h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <Text className="text-sm font-bold text-primary">
                        {String.fromCharCode(65 + index)}
                      </Text>
                    </View>
                    <Text className={`flex-1 text-base ${getOptionTextStyle(index)}`}>
                      {option}
                    </Text>
                    {answers[currentQuestionIndex] === index && (
                      <Icon
                        as={index === currentQuestion.correctAnswer ? CheckCircleIcon : XCircleIcon}
                        size={20}
                        className={
                          index === currentQuestion.correctAnswer
                            ? 'text-green-600'
                            : 'text-red-600'
                        }
                        color={index === currentQuestion.correctAnswer ? '#16a34a' : '#dc2626'}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="flex-row gap-4">
            <TouchableOpacity
              onPress={handlePreviousQuestion}
              disabled={isFirstQuestion}
              className={`flex-1 flex-row items-center justify-center gap-2 rounded-xl px-6 py-4 ${
                isFirstQuestion ? 'bg-muted opacity-50' : 'bg-secondary'
              }`}>
              <ArrowLeftIcon
                size={20}
                className={isFirstQuestion ? 'text-muted-foreground' : 'text-secondary-foreground'}
                color={isFirstQuestion ? iconColor : colorScheme === 'light' ? 'black' : 'white'}
              />
              <Text
                className={`font-semibold ${
                  isFirstQuestion ? 'text-muted-foreground' : 'text-secondary-foreground'
                }`}>
                Previous
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleNextQuestion}
              className="flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4">
              <Text className="font-semibold text-primary-foreground">
                {isLastQuestion ? 'Finish' : 'Next'}
              </Text>
              {!isLastQuestion && (
                <ArrowRightIcon
                  size={20}
                  className="text-primary-foreground"
                  color={colorScheme === 'light' ? 'white' : 'black'}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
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
