"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { Container } from "./container";

export function Footer() {
  const { dict } = useI18n();
  const f = dict.footer;
  return (
    <footer className="py-[60px] px-0 pb-10 border-t border-edge mt-[60px] text-center">
      <Container>
        <p className="text-text font-semibold mb-1.5">{f.name}</p>
        <p className="text-text-mute text-base">{f.sub}</p>
      </Container>
    </footer>
  );
}
