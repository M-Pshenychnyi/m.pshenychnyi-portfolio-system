"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Вимикає режим превʼю й повертає на сторінку «Роботи» (там вже видно лише опубліковане). */
export async function exitPreview() {
  (await draftMode()).disable();
  redirect("/work");
}
