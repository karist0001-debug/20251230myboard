// app/guestbook/page.jsx
export default function Guestbook() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">방명록</h1>
      <p className="text-gray-600 mb-8">
        방문해주셔서 감사합니다. 자유롭게 인사를 남겨주세요. (준비 중)
      </p>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
        <p className="font-bold text-yellow-700">공사 중</p>
        <p className="text-sm text-yellow-600">
          방명록 기능은 아직 개발 중입니다. 곧 업데이트될 예정입니다!
        </p>
      </div>
    </div>
  );
}