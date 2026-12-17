import { UmarMark } from "@/components/icons/umar-mark";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<UmarMark size={size.width} square />, size);
}
