// lib/data.js
// 게시글을 저장할 임시 공간입니다. (서버 재시작 시 초기화됨)
export let posts = [
    { id: 1, title: "첫 번째 게시글", content: "Next.js 게시판 만들기 예제입니다." },
    { id: 2, title: "안녕하세요", content: "반갑습니다. 자바스크립트 만들고 있어요." },
];

// 새 글 추가 함수
export const addPost = (title, content) => {
    const newPost = {
        id: posts.length + 1,
        title,
        content,
    };
    posts.push(newPost);
    return newPost;
};

// [추가된 함수] 게시글 수정하기
export const updatePost = (id, title, content) => {
    const post = posts.find((p) => p.id === parseInt(id));
    if (post) {
        post.title = title;
        post.content = content;
        return post;
    }
    return null;
};

// [추가된 함수] 게시글 삭제하기
export const deletePost = (id) => {
  // id에 해당하는 게시글의 인덱스(순서)를 찾습니다.
  const index = posts.findIndex((p) => p.id === parseInt(id));

  if (index !== -1) {
    posts.splice(index, 1); // 해당 인덱스의 데이터 1개를 배열에서 제거
    return true; // 성공
  }
  return false; // 실패 (못 찾음)
};