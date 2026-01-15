// app/api/posts/[id]/route.js
import { NextResponse } from 'next/server';
import { updatePost, deletePost } from '@/lib/data';

// PUT: 특정 ID의 게시글 수정
export async function PUT(request, { params }) {
    const { id } = await params; // URL 에 있는 id 가져오기 (예: /api/posts/1)
    const body = await request.json();
    const { title, content } = body;

    const updatedPost = updatePost(id, title, content);

    if (!updatedPost) {
        return NextResponse.json({ message: 'Post not found' }, { ststus: 404 });
    }

    return NextResponse.json(updatedPost);
}

// [추가된 함수] DELETE: 게시글 삭제
export async function DELETE(request, { params }) {
  const { id } = await params;

  const isDeleted = deletePost(id);

  if (isDeleted) {
    return NextReponse.json({ message: 'Deleted successfully' });
  } else {
    return NextResponse.json({ message: 'Post not found' }, { status: 404 });
  }
}