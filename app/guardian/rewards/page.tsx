"use client";

import { useState } from "react";
import {
  Gift,
  Coins,
  Coffee,
  ShoppingBag,
  Heart,
  Send,
  CheckCircle,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface RewardItem {
  id: string;
  name: string;
  description: string;
  points: number;
  icon: string;
  category: "coffee" | "shopping" | "donation";
}

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  points: number;
}

interface GiftHistory {
  id: string;
  type: "sent" | "received";
  item: string;
  points: number;
  familyMember: string;
  date: string;
}

export default function RewardsPage() {
  const [familyMembers] = useState<FamilyMember[]>([
    { id: "1", name: "홍길동", relation: "아버지", points: 1250 },
    { id: "2", name: "김영희", relation: "어머니", points: 830 },
  ]);

  const [rewardItems] = useState<RewardItem[]>([
    {
      id: "1",
      name: "스타벅스 아메리카노",
      description: "스타벅스 아메리카노 톨 사이즈",
      points: 500,
      icon: "☕",
      category: "coffee",
    },
    {
      id: "2",
      name: "배스킨라빈스 파인트",
      description: "배스킨라빈스 파인트 아이스크림",
      points: 800,
      icon: "🍨",
      category: "coffee",
    },
    {
      id: "3",
      name: "CGV 영화 관람권",
      description: "CGV 2D 일반 영화 관람권",
      points: 1200,
      icon: "🎬",
      category: "shopping",
    },
    {
      id: "4",
      name: "편의점 상품권 1만원",
      description: "CU/GS25/세븐일레븐 상품권",
      points: 1000,
      icon: "🏪",
      category: "shopping",
    },
    {
      id: "5",
      name: "독거노인 기부",
      description: "독거노인 복지 기부",
      points: 500,
      icon: "💝",
      category: "donation",
    },
  ]);

  const [giftHistory] = useState<GiftHistory[]>([
    {
      id: "1",
      type: "sent",
      item: "스타벅스 아메리카노",
      points: 500,
      familyMember: "홍길동 (아버지)",
      date: "2026.01.14",
    },
    {
      id: "2",
      type: "sent",
      item: "포인트 선물",
      points: 200,
      familyMember: "김영희 (어머니)",
      date: "2026.01.13",
    },
  ]);

  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [selectedReward, setSelectedReward] = useState<RewardItem | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const totalFamilyPoints = familyMembers.reduce((sum, m) => sum + m.points, 0);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "coffee":
        return <Coffee className="w-5 h-5" />;
      case "shopping":
        return <ShoppingBag className="w-5 h-5" />;
      case "donation":
        return <Heart className="w-5 h-5" />;
      default:
        return <Gift className="w-5 h-5" />;
    }
  };

  const handleGift = () => {
    if (selectedMember && selectedReward) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedMember(null);
        setSelectedReward(null);
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Gift className="w-7 h-7" />
          보상 센터
        </h1>
        <p className="text-gray-600 mt-1">
          가족의 포인트로 선물을 교환하세요
        </p>
      </div>

      {/* Points Summary */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80">가족 총 포인트</p>
              <p className="text-3xl font-bold">
                {totalFamilyPoints.toLocaleString()}P
              </p>
            </div>
            <div className="bg-white/20 p-4 rounded-full">
              <Coins className="w-8 h-8" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {familyMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white/10 rounded-lg p-3 flex items-center justify-between"
              >
                <span className="text-sm">
                  {member.relation} ({member.name})
                </span>
                <span className="font-bold">{member.points.toLocaleString()}P</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Gift to Family */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="w-5 h-5" />
            포인트 선물하기
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">
            부모님의 노력에 감사의 마음을 전하세요
          </p>
          <div className="grid grid-cols-2 gap-3">
            {familyMembers.map((member) => (
              <Dialog key={member.id}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-auto py-4 flex flex-col items-center gap-2"
                    onClick={() => setSelectedMember(member)}
                  >
                    <span className="text-2xl">
                      {member.relation === "아버지" ? "👴" : "👵"}
                    </span>
                    <span className="font-medium">{member.name}</span>
                    <span className="text-sm text-gray-500">
                      {member.points.toLocaleString()}P 보유
                    </span>
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>
                      {member.name}님에게 선물하기
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    {showSuccess ? (
                      <div className="text-center py-8">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <p className="text-xl font-bold text-green-600">
                          선물 완료!
                        </p>
                        <p className="text-gray-500 mt-2">
                          {member.name}님에게 선물이 전달되었습니다
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto">
                          {rewardItems.map((item) => (
                            <Button
                              key={item.id}
                              variant={
                                selectedReward?.id === item.id
                                  ? "default"
                                  : "outline"
                              }
                              className="h-auto py-3 justify-start"
                              onClick={() => setSelectedReward(item)}
                              disabled={member.points < item.points}
                            >
                              <span className="text-2xl mr-3">{item.icon}</span>
                              <div className="text-left flex-1">
                                <p className="font-medium">{item.name}</p>
                                <p className="text-xs text-gray-500">
                                  {item.points.toLocaleString()}P
                                </p>
                              </div>
                              {member.points < item.points && (
                                <Badge variant="secondary" className="text-xs">
                                  포인트 부족
                                </Badge>
                              )}
                            </Button>
                          ))}
                        </div>
                        <Button
                          className="w-full"
                          disabled={!selectedReward}
                          onClick={handleGift}
                        >
                          <Gift className="w-4 h-4 mr-2" />
                          선물하기
                        </Button>
                      </>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reward Items */}
      <Card>
        <CardHeader>
          <CardTitle>교환 가능한 상품</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewardItems.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors"
              >
                <div className="text-4xl">{item.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    {getCategoryIcon(item.category)}
                  </div>
                  <p className="text-sm text-gray-500">{item.description}</p>
                  <p className="text-purple-600 font-bold mt-1">
                    {item.points.toLocaleString()}P
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Gift History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            선물 내역
          </CardTitle>
        </CardHeader>
        <CardContent>
          {giftHistory.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              아직 선물 내역이 없습니다
            </p>
          ) : (
            <div className="space-y-3">
              {giftHistory.map((history) => (
                <div
                  key={history.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        history.type === "sent"
                          ? "bg-pink-100"
                          : "bg-green-100"
                      }`}
                    >
                      {history.type === "sent" ? (
                        <Send className="w-5 h-5 text-pink-500" />
                      ) : (
                        <Gift className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{history.item}</p>
                      <p className="text-sm text-gray-500">
                        {history.familyMember}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-purple-600">
                      {history.type === "sent" ? "-" : "+"}
                      {history.points.toLocaleString()}P
                    </p>
                    <p className="text-xs text-gray-400">{history.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
