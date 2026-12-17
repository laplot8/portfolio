import { UmarMark } from "@/components/icons/umar-mark";
import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<UmarMark size={size.width} />, size);
}
