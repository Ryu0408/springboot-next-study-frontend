import React from "react";

type HelloResponse = {
  message: string;
  version: string;
};

async function fetchHello(): Promise<HelloResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  const res = await fetch(`${baseUrl}/api/hello`, { cache: "no-store" });
  return res.json();
}

export default async function HomePage() {
  const hello = await fetchHello();

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="border rounded-lg px-6 py-4 shadow">
        <h1 className="text-2xl font-bold mb-2">Spring Boot + Next.js 연동 테스트</h1>
        <p>백엔드 메시지: {hello.message}</p>
        <p className="text-sm text-gray-500">API 버전: {hello.version}</p>
      </div>
    </main>
  );
}
