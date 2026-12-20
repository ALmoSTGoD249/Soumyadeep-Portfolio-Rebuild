import { createElement } from "react";
import { ImageResponse } from "next/og";
import SocialPreview from "../../components/social-preview";

export const runtime = "edge";

export function GET() {
  return new ImageResponse(createElement(SocialPreview), {
    width: 1200,
    height: 630,
  });
}
