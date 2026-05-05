import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Utensils, Dumbbell, Clock, Flame } from "lucide-react";
import { fetchTodayRecords } from "@/lib/lark-api";
import type { DietRecord, ExerciseRecord } from "./types";

export function TodayDetail() {
  const [dietRecords, setDietRecords] = useState<DietRecord[]>([]);
  const [exerciseRecords, setExerciseRecords] = useState<ExerciseRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [diet, exercise] = await Promise.all([
          fetchTodayRecords("tblLjAb2JCQwrh77"),
          fetchTodayRecords("tblBAYldJiWvQeD0"),
        ]);
        setDietRecords(diet as unknown as DietRecord[]);
        setExerciseRecords(exercise as unknown as ExerciseRecord[]);
      } catch (error) {
        console.error("加载今日明细失败:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const formatTime = (time: string) => {
    return new Date(time).toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            今日明细
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            加载中...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          今日明细
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="diet" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="diet" className="gap-2">
              <Utensils className="h-4 w-4" />
              饮食记录
            </TabsTrigger>
            <TabsTrigger value="exercise" className="gap-2">
              <Dumbbell className="h-4 w-4" />
              运动记录
            </TabsTrigger>
          </TabsList>

          <TabsContent value="diet" className="mt-4">
            {dietRecords.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                暂无饮食记录
              </div>
            ) : (
              <div className="space-y-3">
                {dietRecords.map((record, index) => (
                  <div
                    key={record.id || index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <Utensils className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{record.foodName}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatTime(record.time)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600 dark:text-green-400">
                        {record.calories} kcal
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="exercise" className="mt-4">
            {exerciseRecords.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                暂无运动记录
              </div>
            ) : (
              <div className="space-y-3">
                {exerciseRecords.map((record, index) => (
                  <div
                    key={record.id || index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                        <Dumbbell className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div>
                        <p className="font-medium">{record.exerciseName}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatTime(record.time)} · {record.duration}分钟
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-orange-600 dark:text-orange-400 flex items-center gap-1">
                        <Flame className="h-4 w-4" />
                        {record.calories} kcal
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
