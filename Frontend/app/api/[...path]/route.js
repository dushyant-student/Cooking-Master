
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

async function proxyRequest(request, context) {
  try {
    const API_URL = process.env.BACKEND_API_URL;

    if (!API_URL) {
      return NextResponse.json(
        { success: false, message: "Backend URL missing" },
        { status: 500 }
      );
    }

    const { path = [] } = await context.params;

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    const backendUrl =
      `${API_URL.replace(/\/$/, "")}/api/${path
        .map(encodeURIComponent)
        .join("/")}` + new URL(request.url).search;

    const headers = new Headers();

    const contentType = request.headers.get("content-type");

    if (contentType) {
      headers.set("Content-Type", contentType);
    }

    if (token) {
      headers.set("Cookie", `token=${token}`);
    }

    const options = {
      method: request.method,
      headers,
      cache: "no-store",
    };

    if (!["GET", "HEAD"].includes(request.method)) {
      options.body = await request.arrayBuffer();
    }

    const backendResponse = await fetch(backendUrl, options);

    const responseHeaders = new Headers();

    const responseContentType =
      backendResponse.headers.get("content-type");

    if (responseContentType) {
      responseHeaders.set("Content-Type", responseContentType);
    }

    const responseBody =
      ["HEAD", 204, 304].includes(
        request.method === "HEAD"
          ? "HEAD"
          : backendResponse.status
      )
        ? null
        : await backendResponse.arrayBuffer();

    return new NextResponse(responseBody, {
      status: backendResponse.status,
      headers: responseHeaders,
    });

  } catch (error) {
    console.error("Backend Proxy Error:", error);

    return NextResponse.json(
      { success: false, message: "Backend request failed" },
      { status: 500 }
    );
  }
}

export {
  proxyRequest as GET,
  proxyRequest as POST,
  proxyRequest as PUT,
  proxyRequest as PATCH,
  proxyRequest as DELETE,
  proxyRequest as OPTIONS,
};
