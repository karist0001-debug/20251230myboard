// app/api/posts/route.js
import { NextResponse } from 'next/server';
import { posts, addPost } from '@/lib/data';

// GET: 게시글 목록 가져오기
export async function GET() {
    return NextResponse.json(posts);
}

// POST: 게시글 작성하기
export async function POST(request) {
    const body = await request.json();
    const { title, content } = body;

    const newPost = addPost(title, content);

    return NextResponse.json(newPost, { status: 201 });
}