"use client";

import { useState, useEffect } from "react";
import {
  Gamepad2,
  CheckCircle,
  XCircle,
  Trophy,
  Coins,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface QuizQuestion {
  id: number;
  question: string;
  scenario?: string;
  isPhishing: boolean;
  explanation: string;
  tip: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "이 문자는 피싱일까요?",
    scenario:
      "[국민은행] 고객님 계좌가 해외에서 결제되었습니다. 본인이 아니면 즉시 확인: http://kb-secure.xyz",
    isPhishing: true,
    explanation:
      "실제 국민은행 주소는 'kbstar.com'입니다. '.xyz' 도메인은 가짜입니다!",
    tip: "은행 문자의 링크는 클릭하지 말고, 직접 은행 앱이나 대표번호로 확인하세요.",
  },
  {
    id: 2,
    question: "검찰청에서 온 전화, 어떻게 해야 할까요?",
    scenario:
      '"검찰청입니다. 고객님 명의로 대포통장이 개설되었습니다. 조사를 위해 계좌를 안전계좌로 이체해주세요."',
    isPhishing: true,
    explanation:
      "검찰이나 경찰은 절대 전화로 돈을 요구하지 않습니다. 100% 사기입니다!",
    tip: "공공기관은 절대로 전화로 계좌이체나 개인정보를 요구하지 않아요.",
  },
  {
    id: 3,
    question: "이 택배 문자, 믿어도 될까요?",
    scenario:
      "[CJ대한통운] 배송 불가 상품이 있습니다. 주소 확인: https://cjlogistics.com/tracking/12345",
    isPhishing: false,
    explanation:
      "이 링크는 실제 CJ대한통운 공식 도메인(cjlogistics.com)을 사용하고 있어요.",
    tip: "택배 문자도 항상 도메인을 확인하세요. 공식 앱에서 직접 조회하는 것이 가장 안전해요.",
  },
  {
    id: 4,
    question: "이 문자, 응답해도 될까요?",
    scenario:
      "[긴급] 귀하의 건강보험료가 미납되었습니다. 즉시 납부하지 않으면 재산이 압류됩니다. 상담: 010-1234-5678",
    isPhishing: true,
    explanation:
      "건강보험공단은 개인 휴대폰 번호(010)로 연락하지 않습니다. 공식 번호는 1577-1000입니다.",
    tip: "공공기관은 개인 휴대폰 번호를 사용하지 않아요. 대표번호로 직접 확인하세요.",
  },
  {
    id: 5,
    question: "경품 당첨 문자, 진짜일까요?",
    scenario:
      "[축하합니다!] 고객님께서 100만원 상품권에 당첨되셨습니다. 수령을 위해 신분증 사진을 보내주세요.",
    isPhishing: true,
    explanation:
      "신분증 사진을 요구하는 것은 100% 사기입니다. 진짜 경품은 신분증을 요구하지 않아요.",
    tip: "당첨 문자가 와도 절대 개인정보를 보내지 마세요. 직접 해당 기업에 확인하세요.",
  },
  {
    id: 6,
    question: "자녀 사칭 문자, 어떻게 구분할까요?",
    scenario:
      '"엄마 나 폰이 고장나서 친구폰으로 연락해. 급하게 돈이 필요한데 100만원만 이 계좌로 보내줘."',
    isPhishing: true,
    explanation:
      "자녀가 갑자기 다른 번호로 돈을 요구하면 99% 사기입니다. 반드시 직접 전화해서 확인하세요.",
    tip: "가족이 돈을 요청하면, 무조건 원래 알던 번호로 직접 전화해서 확인하세요!",
  },
  {
    id: 7,
    question: "이 금융앱 설치 요청, 따라해도 될까요?",
    scenario:
      '"고객님, 저금리 대출을 위해 새로운 앱을 설치해주세요." (문자에 APK 파일 다운로드 링크 포함)',
    isPhishing: true,
    explanation:
      "정상적인 금융기관은 절대 문자로 앱 설치를 요구하지 않습니다. 악성앱 설치 유도입니다!",
    tip: "앱은 반드시 공식 앱스토어(구글플레이, 앱스토어)에서만 설치하세요.",
  },
  {
    id: 8,
    question: "카카오톡 인증번호 요청, 알려줘도 될까요?",
    scenario: '"카카오 고객센터입니다. 계정 보안 확인을 위해 방금 받은 인증번호를 알려주세요."',
    isPhishing: true,
    explanation:
      "카카오는 절대 인증번호를 물어보지 않습니다. 인증번호를 알려주면 계정을 빼앗깁니다!",
    tip: "인증번호는 비밀번호와 같아요. 누구에게도 절대 알려주면 안됩니다!",
  },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  // 랜덤으로 3문제 선택
  useEffect(() => {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 3));
  }, []);

  const handleAnswer = (answer: boolean) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    setShowResult(true);

    const isCorrect = answer === questions[currentQuestion].isPhishing;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setEarnedPoints((prev) => prev + 100);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 3));
    setCurrentQuestion(0);
    setScore(0);
    setEarnedPoints(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizCompleted(false);
  };

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <Gamepad2 className="w-12 h-12 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <p className="text-xl text-gray-600">퀴즈 준비 중...</p>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    return (
      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
          <CardContent className="p-8 text-center">
            <Trophy className="w-20 h-20 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">퀴즈 완료!</h1>
            <p className="text-xl opacity-90">오늘도 열심히 공부했어요!</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center gap-8">
                <div>
                  <p className="text-gray-600 text-lg">정답</p>
                  <p className="text-4xl font-bold text-green-600">
                    {score}/{questions.length}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-lg">획득 포인트</p>
                  <p className="text-4xl font-bold text-purple-600">
                    +{earnedPoints}P
                  </p>
                </div>
              </div>

              {score === questions.length && (
                <div className="bg-green-100 rounded-xl p-4 mt-4">
                  <div className="flex items-center justify-center gap-2 text-green-700">
                    <Sparkles className="w-6 h-6" />
                    <span className="text-xl font-bold">완벽해요! 만점!</span>
                    <Sparkles className="w-6 h-6" />
                  </div>
                </div>
              )}

              {score >= 2 && score < questions.length && (
                <div className="bg-blue-100 rounded-xl p-4 mt-4">
                  <p className="text-blue-700 text-xl font-bold">
                    잘했어요! 거의 다 맞혔어요! 👏
                  </p>
                </div>
              )}

              {score < 2 && (
                <div className="bg-amber-100 rounded-xl p-4 mt-4">
                  <p className="text-amber-700 text-xl font-bold">
                    괜찮아요! 다시 도전해봐요! 💪
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={handleRestart}
          className="w-full h-14 text-xl font-bold"
          size="lg"
        >
          <RotateCcw className="w-6 h-6 mr-2" />
          다시 도전하기
        </Button>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Gamepad2 className="w-10 h-10 text-yellow-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          🎮 오늘의 보안 퀴즈
        </h1>
        <p className="text-gray-600 text-lg">피싱을 찾아내세요!</p>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-lg">
          <span className="text-gray-600">
            문제 {currentQuestion + 1} / {questions.length}
          </span>
          <span className="text-purple-600 font-bold flex items-center gap-1">
            <Coins className="w-5 h-5" />
            {earnedPoints}P
          </span>
        </div>
        <Progress value={progress} className="h-3" />
      </div>

      {/* Question Card */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {question.question}
          </h2>

          {question.scenario && (
            <div className="bg-gray-100 rounded-xl p-4 mb-6">
              <p className="text-lg text-gray-800 leading-relaxed whitespace-pre-wrap">
                {question.scenario}
              </p>
            </div>
          )}

          {/* Answer Buttons */}
          {!showResult && (
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => handleAnswer(true)}
                variant="outline"
                className="h-20 text-xl font-bold border-2 border-red-300 hover:bg-red-50 hover:border-red-500"
              >
                🚨 피싱이다!
              </Button>
              <Button
                onClick={() => handleAnswer(false)}
                variant="outline"
                className="h-20 text-xl font-bold border-2 border-green-300 hover:bg-green-50 hover:border-green-500"
              >
                ✅ 안전하다!
              </Button>
            </div>
          )}

          {/* Result */}
          {showResult && (
            <div className="space-y-4">
              {selectedAnswer === question.isPhishing ? (
                <div className="bg-green-100 border-2 border-green-500 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                    <div>
                      <p className="text-2xl font-bold text-green-700">정답!</p>
                      <p className="text-green-600 text-lg">+100 포인트!</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-red-100 border-2 border-red-500 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <XCircle className="w-10 h-10 text-red-600" />
                    <div>
                      <p className="text-2xl font-bold text-red-700">아쉬워요!</p>
                      <p className="text-red-600 text-lg">
                        {question.isPhishing
                          ? "이건 피싱이에요!"
                          : "이건 안전한 문자예요!"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Explanation */}
              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  💡 해설
                </h3>
                <p className="text-gray-700 text-lg mb-3">
                  {question.explanation}
                </p>
                <div className="bg-white rounded-lg p-3 border-l-4 border-blue-500">
                  <p className="text-gray-800 text-lg">
                    <strong>꿀팁:</strong> {question.tip}
                  </p>
                </div>
              </div>

              {/* Next Button */}
              <Button
                onClick={handleNext}
                className="w-full h-14 text-xl font-bold"
                size="lg"
              >
                {currentQuestion < questions.length - 1 ? (
                  <>
                    다음 문제
                    <ArrowRight className="w-6 h-6 ml-2" />
                  </>
                ) : (
                  <>
                    결과 보기
                    <Trophy className="w-6 h-6 ml-2" />
                  </>
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Encouragement */}
      {!showResult && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <p className="text-center text-amber-800 text-lg">
              💪 천천히 생각해보세요! 시간 제한 없어요!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
