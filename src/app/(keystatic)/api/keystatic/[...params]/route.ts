import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../../keystatic.config";

// У GitHub-режимі makeRouteHandler одразу вимагає змінні KEYSTATIC_*
// і кидає помилку, якщо їх немає. Тому створюємо обробник лише в момент
// запиту, щоб збірка проходила й без цих змінних.
function handler() {
  return makeRouteHandler({ config });
}

export function GET(request: Request) {
  return handler().GET(request);
}

export function POST(request: Request) {
  return handler().POST(request);
}
