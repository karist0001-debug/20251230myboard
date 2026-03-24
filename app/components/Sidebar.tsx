// app/comopnents/Sidebar.jsx
'use client'; // 클라이언트 컴포넌트 선언

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // 주소 가져오는 훅
import { Button } from "@/components/ui/button"; // Button 가져오기
import { cn } from "@/lib/utils"; // 클래스 병합 유틸리티 (shadcn 기본 제공)

export default function Sidebar() {
  const pathname = usePathname(); // 현재 주소 (예: '/settings', '/guestbook')
  // 현재 주소를 보고 어떤 메뉴를 열지 결정하는 함수
  const getOpenMenu = (path) => {
    const communityPaths = ['/', '/guestbook', '/graph'];
    const systemPaths = ['/notice', '/settings', '/formtest'];

    // 시스템 그룹인지 먼저 확인
    if (systemPaths.some((p) => path.startsWith(p))) {
      return 'system';
    }
    // 커뮤니티 그룹인지 확인 (정확히 '/' 이거나 하위 경로일 때)
    if (communityPaths.some((p) => path === '/' ? path === p : path.startsWith(p))) {
      return 'community';
    }
    // 둘 다 아니면 기본적으로 커뮤니티 (또는 null로 해서 다 닫을 수도 있음)
    return 'community';
  };

  const [activeMenu, setActiveMenu] = useState(() => getOpenMenu(pathname)); // 초기값 설정 단계에서 즉시 계산 (깜박임 방지 핵심!)

  // 주소가 바뀔 때도(클릭해서 이동 시) 즉시 반영
  useEffect(() => {
    const newMenu = getOpenMenu(pathname);

    if (activeMenu !== newMenu) {
      setActiveMenu(newMenu);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // 메뉴 클릭 핸들러
  const handleMenuClick = (menuName) => {
    // 만약 이미 열려 있는 메뉴를 또 누르면 -> 닫기 (null)
    // 다른 메뉴를 누르면 -> 그 메뉴를 활성화 (기존 것은 자동으로 닫힘)
    setActiveMenu(activeMenu === menuName ? null : menuName);
  };

  return (
    <aside className="w-64 bg-slate-950 text-slate-100 flex flex-col p-4 shrink-0 overflow-y-auto border-r border-slate-800">
      <nav className="space-y-6">

        {/* --- 그룹 1: 커뮤니티 --- */}
        <div className="flex flex-col gap-1">
          {/* 클릭 영역 (제목 + 화살표) */}
          <button
            onClick={() => handleMenuClick('community')}
            className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2 px-2 uppercase tracking-wider hover:text-slate-200 transition-colors">
            Community
            {/* activeMenu가 'community'인지 확인 */}
            <span className="text-[10px]">{activeMenu === 'community' ? '▼' : '▲'}</span>
          </button>

          {/* 내용물 (조건부 렌더링) */}
          {activeMenu === 'community' && (
            <>
              <Link href="/" passHref>
                <Button 
                  variant="ghost" 
                  className={cn(
                    "w-full justify-start gap-2", 
                    pathname === '/' ? "bg-slate-800 text-white hover:bg-slate-800" : "text-slate-400 hover:text-white hover:bg-slate-800"
                  )}
                >
                  자유 게시판
                </Button>
              </Link>

              <Link href="/guestbook" passHref>
                <Button 
                  variant="ghost" 
                  className={cn(
                    "w-full justify-start gap-2", 
                    pathname.startsWith('/guestbook') ? "bg-slate-800 text-white hover:bg-slate-800" : "text-slate-400 hover:text-white hover:bg-slate-800"
                  )}
                >
                  방명록
                </Button>
              </Link>

              <Link href="/graph" passHref>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-2",
                    pathname.startsWith('/graph') ? "bg-slate-800 text-white hover:bg-slate-800" : "text-slate-400 hover:text-white hover:bg-slate-800"
                  )}
                >
                  그래프
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* --- 그룹 2: 시스템 관리 --- */}
        <div className="flex flex-col gap-1">
          <button
            onClick={() => handleMenuClick('system')}
            className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2 px-2 uppercase tracking-wider hover:text-slate-200 transition-colors">
            System
            <span className="text-[10px]">{activeMenu === 'system' ? '▼' : '▲'}</span>
          </button>

          {/* 초기 상태가 false 이므로 처음에 안 보임 */}
          {activeMenu === 'system' && (
            <>
              <Link href="/notice" passHref>
                <Button 
                  variant="ghost" 
                  className={cn(
                    "w-full justify-start gap-2", 
                    pathname.startsWith('/notice') ? "bg-slate-800 text-white hover:bg-slate-800" : "text-slate-400 hover:text-white hover:bg-slate-800"
                  )}
                >
                공지사항
                </Button>
              </Link>

              <Link href="/settings" passHref>
                <Button 
                  variant="ghost" 
                  className={cn(
                    "w-full justify-start gap-2", 
                    pathname.startsWith('/settings') ? "bg-slate-800 text-white hover:bg-slate-800" : "text-slate-400 hover:text-white hover:bg-slate-800"
                  )}
                >
                환경 설정
                </Button>
              </Link>

              <Link href="/formtest" passHref>
                <Button 
                  variant="ghost" 
                  className={cn(
                    "w-full justify-start gap-2", 
                    pathname.startsWith('/formtest') ? "bg-slate-800 text-white hover:bg-slate-800" : "text-slate-400 hover:text-white hover:bg-slate-800"
                  )}
                >
                입력폼 테스트
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-700 text-xs text-gray-500 text-center">
        © 2025 My Board Corp.
      </div>
    </aside>
  );
}