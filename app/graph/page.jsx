// app/graph/page.jsx
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// 샘플 데이터
const data = [
  { name: '1월', visit: 4000, post: 2400 },
  { name: '2월', visit: 3000, post: 1398 },
  { name: '3월', visit: 2000, post: 9800 },
  { name: '4월', visit: 2780, post: 3908 },
  { name: '5월', visit: 1890, post: 4800 },
  { name: '6월', visit: 2390, post: 3800 },
  { name: '7월', visit: 3490, post: 4300 },
];

export default function GraphPage() {
  // 천 단위 콤마 포맷터 함수 정의
  const formatNumber = (value) => {
    return new Intl.NumberFormat('ko-KR').format(value);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">대시보드 그래프</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 첫 번째 카드: 방문자 추이 (라인 차트) */}
        <Card>
          <CardHeader>
            <CardTitle>월별 방문자 추이</CardTitle>
            <CardDescription>올해 상반기 방문자 수 변화입니다.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${formatNumber(value)}명`} />
                <Tooltip formatter={(value) => [`${formatNumber(value)}명`, '방문자 수']} />
                <Line type="monotone" dataKey="visit" stroke="#2563eb" strokeWidth={2} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 두 번째 카드: 게시글 등록 수 (막대 차트) */}
        <Card>
          <CardHeader>
            <CardTitle>월별 게시글 등록 수</CardTitle>
            <CardDescription>사용자들이 작성한 게시글 통계입니다.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => formatNumber(value)} />
                <Tooltip cursor={{ fill: 'transparent' }} formatter={(value) => [`${formatNumber(value)}개`, '게시글 수']} />
                <Bar dataKey="post" fill="#0f172a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}