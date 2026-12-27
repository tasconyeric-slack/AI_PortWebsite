import { Document } from "../document";
export { viewport } from "../document";
import { paths } from "@/content/site";
export type Props = { params: Promise<{ slug?: string[] }> };
export function generateStaticParams() {
  return ["", "en"].flatMap((l) =>
    ["", ...paths].map((p) => ({ slug: [l, ...p.split("/")].filter(Boolean) })),
  );
}
export const dynamicParams = false;
export default async function Layout({
  params,
  children,
}: Props & { children: React.ReactNode }) {
  return (
    <Document lang={(await params).slug?.[0] === "en" ? "en" : "zh-CN"}>
      {children}
    </Document>
  );
}
