import { createFileRoute, Link } from "@tanstack/react-router";
import { PHOTO_CREDITS } from "@/components/plaza/photoCredits";

export const Route = createFileRoute("/credits")({
  head: () => ({
    meta: [
      { title: "مصادر الصور — Elissa Fan Plaza" },
      { name: "description", content: "أصحاب صور إليسا المعروضة في ساحة المعجبين وتراخيصها." },
      { property: "og:title", content: "مصادر الصور — Elissa Fan Plaza" },
      {
        property: "og:description",
        content: "أصحاب صور إليسا المعروضة في ساحة المعجبين وتراخيصها.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Credits,
});

function Credits() {
  return (
    <main dir="rtl" lang="ar" className="min-h-dvh bg-background px-5 py-10 text-foreground">
      <div className="mx-auto max-w-xl">
        <Link to="/" className="text-sm text-muted-foreground underline underline-offset-4">
          العودة إلى الساحة
        </Link>
        <h1 className="mt-6 text-2xl font-bold">مصادر الصور</h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          صور إليسا المعروضة في الساحة منشورة على ويكيميديا كومنز بتراخيص حرة تسمح بإعادة
          استخدامها مع ذكر صاحبها. قُصّت الصور ووُضعت في إطارات.
        </p>
        <ul className="mt-6 space-y-4">
          {PHOTO_CREDITS.map((c) => (
            <li key={c.id} className="rounded-lg border p-4">
              <p className="font-semibold">{c.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                تصوير: <span dir="ltr">{c.author}</span>
              </p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a
                  href={c.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  الصورة الأصلية
                </a>
                <a
                  href={c.licenseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                  dir="ltr"
                >
                  {c.license}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
