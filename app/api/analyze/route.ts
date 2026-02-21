import { NextRequest, NextResponse } from 'next/server';
import { analyzeBehavior } from '@/lib/gasService';

/**
 * 학생 행동 분석 API Route
 */
export async function POST(request: NextRequest) {
    try {
        const { text } = await request.json();

        if (!text) {
            return NextResponse.json(
                { success: false, message: '분석할 텍스트가 필요합니다.' },
                { status: 400 }
            );
        }

        const result = await analyzeBehavior(text);

        if (!result.success) {
            return NextResponse.json(result, { status: 500 });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { success: false, message: '서버 내부 오류가 발생했습니다.' },
            { status: 500 }
        );
    }
}
