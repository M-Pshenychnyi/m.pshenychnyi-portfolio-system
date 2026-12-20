import { Suspense } from "react";
import { connection } from "next/server";

// Адмінка Keystatic: окремий кореневий layout без шапки, футера й фону сайту.
async function Admin({ children }: { children: React.ReactNode }) {
  await connection();
  return <>{children}</>;
}

export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <Admin>{children}</Admin>
        </Suspense>
      </body>
    </html>
  );
}
