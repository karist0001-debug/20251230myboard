// app/not-found.jsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full py-20 text-center">
      {/* 아이콘 */}
      <div className="text-6xl mb-4">⚠️</div>

      {/* 제목 */}
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        페이지를 찾을 수 없습니다.
      </h2>

      {/* 설명 */}
      <p className="text-gray-600 mb-8">
        요청하신 페이지가 존재하지 않거나, 사용할 수 없는 페이지입니다.<br />
        입력하신 주소가 정확한지 다시 한번 확인해 주세요.
      </p>

      {/* 홈으로 가는 버튼 */}
      <Link href="/">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-bold transition shadow-md">
          메인으로 돌아가기
        </button>
      </Link>
    </div>
  );
}