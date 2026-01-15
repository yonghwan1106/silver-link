"use client";

import { useState } from "react";
import {
  Users,
  Shield,
  Bell,
  CheckCircle,
  AlertTriangle,
  Clock,
  Gamepad2,
  Gift,
  TrendingUp,
  Phone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  status: "safe" | "warning" | "danger";
  lastActive: string;
  securityScore: number;
  todayQuiz: { completed: number; total: number };
  points: number;
}

interface Alert {
  id: string;
  type: "phishing" | "quiz" | "activity";
  message: string;
  time: string;
  isRead: boolean;
  severity: "info" | "warning" | "danger";
}

export default function GuardianDashboardPage() {
  // Mock data
  const [familyMembers] = useState<FamilyMember[]>([
    {
      id: "1",
      name: "홍길동",
      relation: "아버지",
      status: "safe",
      lastActive: "10분 전",
      securityScore: 85,
      todayQuiz: { completed: 3, total: 3 },
      points: 1250,
    },
    {
      id: "2",
      name: "김영희",
      relation: "어머니",
      status: "warning",
      lastActive: "2시간 전",
      securityScore: 72,
      todayQuiz: { completed: 1, total: 3 },
      points: 830,
    },
  ]);

  const [recentAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "phishing",
      message: "아버지(홍길동)님이 피싱 의심 문자를 검사했습니다",
      time: "14:30",
      isRead: false,
      severity: "warning",
    },
    {
      id: "2",
      type: "activity",
      message: "아버지님이 피싱 문자를 삭제 처리했습니다",
      time: "14:32",
      isRead: true,
      severity: "info",
    },
    {
      id: "3",
      type: "quiz",
      message: "어머니(김영희)님이 보안 퀴즈 1문제를 완료했습니다",
      time: "11:20",
      isRead: true,
      severity: "info",
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-green-100 text-green-800 border-green-300";
      case "warning":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "danger":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case "danger":
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "safe":
        return "안전";
      case "warning":
        return "주의";
      case "danger":
        return "위험";
      default:
        return "";
    }
  };

  const getAlertIcon = (type: string, severity: string) => {
    if (severity === "danger") return <AlertTriangle className="w-5 h-5 text-red-500" />;
    if (severity === "warning") return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    if (type === "quiz") return <Gamepad2 className="w-5 h-5 text-blue-500" />;
    return <CheckCircle className="w-5 h-5 text-green-500" />;
  };

  const totalPoints = familyMembers.reduce((sum, m) => sum + m.points, 0);
  const avgSecurityScore = Math.round(
    familyMembers.reduce((sum, m) => sum + m.securityScore, 0) / familyMembers.length
  );

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">연결된 가족</p>
                <p className="text-xl font-bold">{familyMembers.length}명</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">평균 보안점수</p>
                <p className="text-xl font-bold">{avgSecurityScore}점</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Bell className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">오늘 알림</p>
                <p className="text-xl font-bold">{recentAlerts.length}건</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Gift className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">총 포인트</p>
                <p className="text-xl font-bold">{totalPoints.toLocaleString()}P</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Family Members */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            연결된 가족
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className={`border-2 rounded-xl p-4 ${getStatusColor(member.status)}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-2xl">
                    {member.relation === "아버지" ? "👴" : "👵"}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{member.name}</h3>
                    <p className="text-sm opacity-75">{member.relation}</p>
                  </div>
                </div>
                <Badge variant="outline" className={getStatusColor(member.status)}>
                  {getStatusIcon(member.status)}
                  <span className="ml-1">{getStatusLabel(member.status)}</span>
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 opacity-60" />
                  <span>활동: {member.lastActive}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 opacity-60" />
                  <span>보안점수: {member.securityScore}점</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 opacity-60" />
                  <span>
                    퀴즈: {member.todayQuiz.completed}/{member.todayQuiz.total}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 opacity-60" />
                  <span>{member.points.toLocaleString()}P</span>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>오늘 퀴즈 진행률</span>
                  <span>
                    {member.todayQuiz.completed}/{member.todayQuiz.total}
                  </span>
                </div>
                <Progress
                  value={(member.todayQuiz.completed / member.todayQuiz.total) * 100}
                  className="h-2"
                />
              </div>

              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="w-4 h-4 mr-1" />
                  전화하기
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Gift className="w-4 h-4 mr-1" />
                  포인트 선물
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              최근 알림
            </div>
            <Button variant="ghost" size="sm">
              전체보기
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  alert.isRead ? "bg-gray-50" : "bg-blue-50"
                }`}
              >
                {getAlertIcon(alert.type, alert.severity)}
                <div className="flex-1">
                  <p className={`text-sm ${alert.isRead ? "text-gray-600" : "font-medium"}`}>
                    {alert.message}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{alert.time}</p>
                </div>
                {!alert.isRead && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold mb-4">빠른 실행</h3>
          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="secondary"
              className="h-auto py-4 flex flex-col items-center gap-2 bg-white/20 hover:bg-white/30 text-white"
            >
              <Users className="w-6 h-6" />
              <span>가족 초대하기</span>
            </Button>
            <Button
              variant="secondary"
              className="h-auto py-4 flex flex-col items-center gap-2 bg-white/20 hover:bg-white/30 text-white"
            >
              <Gift className="w-6 h-6" />
              <span>포인트 교환</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
