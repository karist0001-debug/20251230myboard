// app/page.jsx
"use client";

import { useEffect, useState } from "react";
import Spinner from './components/Spinner'; // 로딩 컴포넌트 가져오기

// shadcn/ui 컴포넌트 임포트
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [inputText, setInputText] = useState("");
  const [searchText, setSearchText] = useState("");

  // 팝업 관련 상태
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // 수정 모드인지 확인하기 위한 상태 (null이면 새 글 작성, 숫자가 있으면 수정)
  const [editingId, setEditingId] = useState(null);

  // 로딩 상태 관리 (false: 안 보임, true: 보임)
  const [isLoading, setIsLoading] = useState(false);

  const fetchPosts = async () => {
    // 데이터 불러올 때도 로딩을 보여주고 싶다면 여기서 true/false 제어 가능
    const res = await fetch('/api/posts');
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 검색 핸들러
  const handleSearch = () => setSearchText(inputText);
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const filteredPosts = posts.filter((post) => {
    const term = searchText.toLowerCase();
    return (
      post.title.toLowerCase().includes(term) ||
      post.content.toLowerCase().includes(term)
    );
  });

  // 게시글 클릭 시 수정 모드로 팝업 열기
  const openEditModal = (post) => {
    setEditingId(post.id); // 수정할 ID 저장
    setTitle(post.title); // 기존 제목 채우기
    setContent(post.content); // 기존 내용 채우기
    setIsModalOpen(true); // 팝업 열기
  };

  // 글쓰기 버튼 클릭 시 (초기화 후 열기)
  const openCreateModal = () => {
    setEditingId(null); // 수정 모드 해제
    setTitle("");
    setContent("");
    setIsModalOpen(true);
  };

  // 모달 닫기 공통 함수
  const closeModal = (open) => {
    if (!open) {
      setIsModalOpen(false);
      setTimeout(() => {
        setTitle("");
        setContent("");
        setEditingId(null);
      }, 300);
    } else {
      setIsModalOpen(true);
    }    
  };

  // [NEW] 폼 제출 (작성 vs 수정 분기 처리)
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true); // 로딩 시작

    try {
      // 일부러 로딩 화면을 확인하기 위해 0.5초 딜레이 추가 (실제 배포 시엔 삭제 가능)
      await new Promise(resolve => setTimeout(resolve, 500));

      if (editingId) {
        // 수정 모드 (PUT)
        await fetch(`/api/posts/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
      } else {
        // 작성 모드 (POST)
        await fetch("/api/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
      }

      await fetchPosts(); // 목록 새로고침
      setIsModalOpen(false); // 팝업 닫기
    } catch (error) {
      console.error("에러 발생:", error);
      alert("작업 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false); // 작업이 끝나면 무조건 로딩 종료!
    }
  };

  // [NEW] 삭제 핸들러
  const handleDelete = async () => {
    if (!editingId) return;

    if (confirm("정말로 삭제하시겠습니까?")) {
      setIsLoading(true); // 로딩 시작!

      try {
        await new Promise(resolve => setTimeout(resolve, 500)); // 0.5초 딜레이

        await fetch(`/api/posts/${editingId}`, {
          method: "DELETE",
        });

        await fetchPosts();
        setIsModalOpen(false);
      } catch (error) {
        console.error("에러 발생:", error);
      } finally {
        setIsLoading(false); // 로딩 종료!
      }
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">

      {/* 로딩 상태가 true 일 때만 화면 전체를 덮는 로딩창 표시 */}
      {isLoading && <Spinner />}
      <h1 className="text-3xl font-bold mb-6 text-center text-slate-800">자유 게시판</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2 w-full max-w-sm">
          <input
            type="text"
            placeholder="검색어 입력..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button variant="secondary" onClick={handleSearch}>
            검색
          </Button>
        </div>

        {/* 글쓰기 버튼 클릭 시 openCreateModal 실행 */}
        <Button onClick={openCreateModal}>
          글쓰기
        </Button>
      </div>

      <div className="grid space-y-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Card
              key={post.id}
              className="cursor-pointer hover:bg-slate-50 transition-colors"
              // [NEW] 클릭 이벤트 추가 및 커서 모양 변경 (cursor-pointer)
              onClick={() => openEditModal(post)}
            >
              <CardHeader>
                {post.title}
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 whitespace-pre-wrap line-clamp-3">
                  {post.content}
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center text-slate-500 py-12 border-2 border-dashed rounded-lg">
            검색 결과가 없습니다.
          </div>
        )}
      </div>

      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent className="sm:max-w-[500px]">
          {/* 제목이 상황에 따라 바뀜 */}
          <DialogHeader>
            <DialogTitle>
                {editingId ? '게시글 수정' : '새 글 작성'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="grid gap-4 py-4">
            <div className="grid gap-2">
                <Input
                    placeholder="제목을 입력하세요"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>
            <div className="grid gap-2">
                <Textarea
                    placeholder="내용을 자유롭게 작성하세요"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="h-40 resize-none"
                    required
                />
            </div>
            <DialogFooter className="flex justify-between sm:justify-between items-center gap-2">
              {/* [NEW] 삭제 버튼 (수정 모드일 때만 보임) */}
              <div>
                {editingId && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={handleDelete}
                  >
                    삭제
                  </Button>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  취소
                </Button>
                <Button type="submit">
                  {editingId ? "수정 완료" : "등록"}
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
