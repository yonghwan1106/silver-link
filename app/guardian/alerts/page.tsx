"use client";

import { useState } from "react";
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Gamepad2,
  Shield,
  Filter,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Alert {
  id: string;
  type: "phishing" | "quiz" | "activity" | "security";
  title: string;
  message: string;
  familyMember: string;
  time: string;
  date: string;
  isRead: boolean;
  severity: "info" | "warning" | "danger";
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "phishing",
      title: "피싱 의심 문자 감지",
      message: "아버지(홍길동)님이 '[국민은행] 계좌가 정지되었습니다' 문자를 검사했습니다. 위험도: 85%",
      familyMember: "홍길동",
      time: "14:30",
      date: "오늘",
      isRead: false,
      severity: "danger",
    },
    {
      id: "2",
      type: "activity",
      title: "안전 조치 완료",
      message: "아버지님이 피싱 의심 문자를 삭제 처리했습니다.",
      familyMember: "홍길동",
      time: "14:32",
      date: "오늘",
      isRead: false,
      severity: "info",
    },
    {
      id: "3",
      type: "quiz",
      title: "퀴즈 완료",
      message: "어머니(김영희)님이 오늘의 보안 퀴즈 1문제를 완료했습니다. (+100P)",
      familyMember: "김영희",
      time: "11:20",
      date: "오늘",
      isRead: true,
      severity: "info",
    },
    {
      id: "4",
      type: "security",
      title: "보안 점수 하락",
      message: "어머니(김영희)님의 보안 점수가 80점에서 72점으로 하락했습니다.",
      familyMember: "김영희",
      time: "10:00",
      date: "오늘",
      isRead: true,
      severity: "warning",
    },
    {
      id: "5",
      type: "quiz",
      title: "퀴즈 만점!",
      message: "아버지(홍길동)님이 오늘의 퀴즈를 모두 완료했습니다! 🎉 (+300P)",
      familyMember: "홍길동",
      time: "09:15",
      date: "오늘",
      isRead: true,
      severity: "info",
    },
    {
      id: "6",
      type: "phishing",
      title: "피싱 문자 차단",
      message: "아버지님이 검찰 사칭 문자를 검사하고 삭제했습니다.",
      familyMember: "홍길동",
      time: "18:45",
      date: "어제",
      isRead: true,
      severity: "warning",
    },
  ]);

  const [filter, setFilter] = useState<string>("all");

  const getAlertIcon = (type: string, severity: string) => {
    if (severity === "danger")
      return <AlertTriangle className="w-6 h-6 text-red-500" />;
    if (severity === "warning")
      return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
    if (type === "quiz") return <Gamepad2 className="w-6 h-6 text-purple-500" />;
    if (type === "security")
      return <Shield className="w-6 h-6 text-blue-500" />;
    return <CheckCircle className="w-6 h-6 text-green-500" />;
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "danger":
        return (
          <Badge variant="destructive" className="text-xs">
            위험
          </Badge>
        );
      case "warning":
        return (
          <Badge className="bg-yellow-500 text-xs">주의</Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="text-xs">
            정보
          </Badge>
        );
    }
  };

  const markAsRead = (id: string) => {
    setAlerts(
      alerts.map((alert) =>
        alert.id === id ? { ...alert, isRead: true } : alert
      )
    );
  };

  const markAllAsRead = () => {
    setAlerts(alerts.map((alert) => ({ ...alert, isRead: true })));
  };

  const deleteAlert = (id: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "all") return true;
    if (filter === "unread") return !alert.isRead;
    return alert.type === filter;
  });

  const unreadCount = alerts.filter((a) => !a.isRead).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Bell className="w-7 h-7" />
            알림 센터
          </h1>
          <p className="text-gray-600 mt-1">
            읽지 않은 알림: {unreadCount}건
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            모두 읽음
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { value: "all", label: "전체" },
          { value: "unread", label: "읽지 않음" },
          { value: "phishing", label: "피싱 감지" },
          { value: "quiz", label: "퀴즈" },
          { value: "security", label: "보안" },
        ].map((item) => (
          <Button
            key={item.value}
            variant={filter === item.value ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(item.value)}
            className="whitespace-nowrap"
          >
            {item.value === "unread" && unreadCount > 0 && (
              <span className="mr-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
            {item.label}
          </Button>
        ))}
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">해당하는 알림이 없습니다</p>
            </CardContent>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card
              key={alert.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                !alert.isRead ? "border-l-4 border-l-blue-500 bg-blue-50/50" : ""
              }`}
              onClick={() => markAsRead(alert.id)}
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {getAlertIcon(alert.type, alert.severity)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          className={`font-semibold ${
                            !alert.isRead ? "text-gray-900" : "text-gray-700"
                          }`}
                        >
                          {alert.title}
                        </h3>
                        {getSeverityBadge(alert.severity)}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-shrink-0 h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteAlert(alert.id);
                        }}
                      >
                        <Trash2 className="w-4 h-4 text-gray-400" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                      <span>{alert.familyMember}</span>
                      <span>
                        {alert.date} {alert.time}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
