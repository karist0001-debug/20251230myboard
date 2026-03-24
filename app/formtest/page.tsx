// app/formtest/page.jsx
'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns"; // 날짜 포맷팅 함수
import { ko } from "date-fns/locale"; // 한국어 로케일
import { CalendarIcon } from "lucide-react"; // 달력 아이콘

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar"; // 캘린더 컴포넌트
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"; // 팝업 컴포넌트
import { Input } from "@/components/ui/input";

// 유효성 검사 규칙 (Schema) 정의 (zod 사용)
const formSchema = z.object({
  username: z.string().min(2, {
    message: "사용자 이름은 최소 2글자 이상이어야 합니다.",
  }),
  email: z.string().email({
    message: "올바른 이메일 형식이 아닙니다.",
  }),
  // 날짜 필드 (Date 객체 필수)
  dob: z.date({
    message: "생년월일을 선택해주세요.",
  }),
});

type FormValues = z.infer<typeof formSchema>; // 폼 데이터 타입 추론

export default function ProfileForm() {
  // 폼 정의 (useForm 훅 사용)
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
    },
  });

  // 제출 핸들러 함수
  function onSubmit(values: FormValues) {
    // 여기에 실제 데이터 전송 로직 작성 (예: API 호출)
    console.log(values);
    alert(JSON.stringify(values, null, 2));
  }

  return (
    <div className="max-w-md w-full mx-auto p-6 border rounded-lg">
      {/* shadcn의 Form 컴포넌트로 감싸기 (Context 전달) */}
      <Form {...form}>
        {/*  */}
        {/* 내부에는 일반 HTML form 태그 사용 */}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* 각 입력 필드는 FormField로 정의 */}
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>사용자 이름</FormLabel>
                <FormControl>
                  {/* {...field}가 onChange, onBlur, value 등을 자동 연결함 */}
                  <Input placeholder="홍길동" {...field} />
                </FormControl>
                <FormDescription>
                  공개적으로 표시되는 이름입니다.
                </FormDescription>
                {/* 에러 발생 시 자동으로 메시지 표시 */}
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>이메일</FormLabel>
                <FormControl>
                  <Input placeholder="example@gmail.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Date Picker 필드 */}
          <FormField
            control={form.control}
            name="dob"
            render={({ field}) => (
              <FormItem className="flex flex-col">
                <FormLabel>생년월일</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP", { locale: ko }) // 한국어 날짜 형식 (예: 2024년 1월 14일)
                        ) : (
                          <span>날짜를 선택하세요</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value} // 현재 선택된 값
                      onSelect={field.onChange} // 선택 시 폼 데이터 업데이트
                      disabled={(date) =>
                        date > new Date() || date < new Date("1900-01-01")
                      } // 미래 날짜 선택 방지 옵션 (필요 없으면 제거)
                      initialFocus

                      // 아래 3줄을 추가하면 년/월이 드롭다운으로 변경됩니다.
                      captionLayout="dropdown"
                      fromYear={1900} // 시작 연도
                      toYear={new Date().getFullYear()} // 종료 연도 (올해까지)
                    />
                  </PopoverContent>
                </Popover>
                <FormDescription>
                  생년월일은 통계 목적으로 사용됩니다.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">제출하기</Button>
        </form>
      </Form>
    </div>
  );
}