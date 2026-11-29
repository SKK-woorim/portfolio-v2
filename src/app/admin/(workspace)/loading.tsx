// 관리자 화면 이동 시 서버 응답을 기다리는 동안 사이드바는 유지하고 본문 자리에 바로 보여 주는 뼈대 화면.
// 각 페이지의 공통 머리말(eyebrow·제목)과 카드 영역 배치를 따라 화면이 튀지 않게 한다.
export default function AdminWorkspaceLoading() {
  return (
    <div className="mx-auto max-w-6xl" role="status" aria-live="polite">
      <span className="sr-only">화면을 불러오는 중입니다.</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="h-3 w-20 rounded-full bg-[var(--border)]" />
        <div className="mt-4 h-9 w-56 rounded-xl bg-[var(--border)]" />
        <div className="mt-4 h-4 w-80 max-w-full rounded-full bg-[var(--border)]" />
        <div className="mt-8 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
          <div className="grid gap-4">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="h-10 rounded-xl bg-[var(--canvas)]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
