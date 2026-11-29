import { redirect } from "next/navigation";
import { cache } from "react";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

// 한 요청 안에서 레이아웃·페이지·조회 함수가 각각 호출해도 Supabase Auth 확인과 역할 조회는 한 번만 실행한다.
// React cache는 요청 단위로 초기화되므로 다른 요청이나 다른 사용자와 결과를 공유하지 않는다.
export const requireAdmin = cache(async () => {
  if (!hasSupabaseConfig()) redirect("/admin/login?setup=1");

  const supabase = await createClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) redirect("/admin/login");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (profileError || profile?.role !== "admin") redirect("/admin/login?reason=unauthorized");
  return userData.user;
});
