// app/layout.js
import Link from "next/link";
import "./globals.css";
import Sidebar from './components/Sidebar'; // 컴포넌트 불러오기

export const metadata = {
  title: "나만의 게시판",
  description: "Next.js로 만든 간단한 게시판",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className="h-screen flex flex-col">
        {/* 1. 상단 헤더 (Logo, User Info) */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 shrink-0 z-10">
          {/* 로고 영역 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              B
            </div>
            <span className="text-xl font-bold text-gray-800">My Board</span>
          </div>

          {/* 회원 정보 영역 (가짜 데이터) */}
          <div className="flex items-center gap-4">
            <span className="text-gray-600">
              <span className="font-bold text-gray-900">관리자(Admin)</span>님
              환영합니다.
            </span>
            <button className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded transition">
              로그아웃
            </button>
          </div>
        </header>

        {/* 2. 하단 영역 (사이드바 + 메인 콘텐츠) */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />

          {/* 중앙 메인 콘텐츠 (페이지가 바뀌는 부분) */}
          <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm min-h-[500px] border p-6">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
