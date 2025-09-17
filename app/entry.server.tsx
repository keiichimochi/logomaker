import { PassThrough, Readable } from "stream";
import { RemixServer } from "@remix-run/react";
import type { EntryContext } from "@remix-run/node";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";

const ABORT_DELAY = 5_000;

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: EntryContext
) {
  if (isbot(request.headers.get("user-agent") ?? "")) {
    return handleBotRequest(request, responseStatusCode, responseHeaders, remixContext);
  }

  return handleBrowserRequest(request, responseStatusCode, responseHeaders, remixContext);
}

function handleBotRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: EntryContext
) {
  return new Promise<Response>((resolve, reject) => {
    let didError = false;

    const { pipe, abort } = renderToPipeableStream(
      <RemixServer context={remixContext} url={request.url} />,
      {
        onAllReady() {
          const stream = new PassThrough();
          resolve(createNodeResponse(stream, responseHeaders, responseStatusCode, didError));
          pipe(stream);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          didError = true;
          console.error(error);
        }
      }
    );

    request.signal.addEventListener("abort", abort);
    setTimeout(abort, ABORT_DELAY);
  });
}

function handleBrowserRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: EntryContext
) {
  return new Promise<Response>((resolve, reject) => {
    let didError = false;

    const { pipe, abort } = renderToPipeableStream(
      <RemixServer context={remixContext} url={request.url} />,
      {
        onShellReady() {
          const stream = new PassThrough();
          resolve(createNodeResponse(stream, responseHeaders, responseStatusCode, didError));
          pipe(stream);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          didError = true;
          console.error(error);
        }
      }
    );

    request.signal.addEventListener("abort", abort);
    setTimeout(abort, ABORT_DELAY);
  });
}

function createNodeResponse(
  stream: PassThrough,
  responseHeaders: Headers,
  responseStatusCode: number,
  didError: boolean
) {
  responseHeaders.set("Content-Type", "text/html");

  return new Response(Readable.toWeb(stream), {
    headers: responseHeaders,
    status: didError ? 500 : responseStatusCode
  });
}
