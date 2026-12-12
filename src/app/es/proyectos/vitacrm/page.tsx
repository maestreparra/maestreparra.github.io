import type { Metadata } from "next";
import { VitaCrmCaseStudy } from "@/components/case-study/VitaCrmCaseStudy";
import { buildRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildRouteMetadata("vitacrm", "es");

export default function VitaCrmPage() {
  return <VitaCrmCaseStudy locale="es" />;
}
