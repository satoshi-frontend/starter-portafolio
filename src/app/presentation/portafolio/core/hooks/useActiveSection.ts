import { useEffect, useState } from "react";

import { HEADER_NAV_ITEMS, SCROLL_HEADER_OFFSET_PX } from "@portafolio";

import type { SectionId } from "@portafolio";

/**
 * @description Margen en pixeles que activa una seccion antes del offset del header.
 * @author Steveen Cues
 * @version 1.0.0
 */
const ACTIVE_SECTION_MARGIN_PX = 160;

/**
 * @description Detecta la seccion visible en el scroll y devuelve null al inicio.
 * @returns El identificador de la seccion activa o null.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function useActiveSection(): SectionId | null {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect((): (() => void) => {
    const handleScroll = (): void => {
      const scrollPosition = window.scrollY;
      let nextSection: SectionId | null = null;

      for (const item of HEADER_NAV_ITEMS) {
        const section: HTMLElement | null = document.getElementById(item.id);

        if (section === null) {
          continue;
        }

        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        if (
          sectionTop <=
          scrollPosition + SCROLL_HEADER_OFFSET_PX + ACTIVE_SECTION_MARGIN_PX
        ) {
          nextSection = item.id;
        }
      }

      setActiveSection(nextSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleNavClick = (event: MouseEvent): void => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest('a[href^="#"]');

      if (anchor === null) {
        return;
      }

      const sectionId = anchor.getAttribute("href")?.slice(1);
      const matchedItem = HEADER_NAV_ITEMS.find(
        (item) => item.id === sectionId,
      );

      if (matchedItem !== undefined) {
        setActiveSection(matchedItem.id);
      }
    };

    document.addEventListener("click", handleNavClick);

    return (): void => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleNavClick);
    };
  }, []);

  return activeSection;
}

export default useActiveSection;
