"use client";

import { motion } from "framer-motion";
import type { SoundName } from "cuelume";
import { BookOpen, ChevronDown, CircleArrowOutUpRight, Lock, X } from "lucide-react";
import React, { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  getRepoDisplayTitle,
  getRepoSlugPath,
  normalizeRepoSlugPath,
} from "../../app/repo-paths";
import {
  getRepoImage,
  getRepoImageResponsiveUrls,
  getRepoLqip,
} from "../../app/repo-images";
import type { RepoDescription } from "../../app/repo-description-types";
import { getRepoSourceAction, type RepoMetadata } from "../../app/repo-metadata";
import type { RepoSection } from "../../app/repo-sections";
import { getAdjacentProjectIndex, partitionCatalogue } from "../../app/repo-catalogue";
import { createHoverFrameScheduler } from "./hover-frame-scheduler";
import { IntroCompleteContext } from "./skiper10";
import ProgressiveBlur from "./progressive-blur";
import { TextShimmer } from "./text-shimmer";

/* Lazy cuelume audio -- only runs client-side */
let _cuelumePlay: ((sound?: SoundName) => void) | null = null;
let _cuelumeReady = false;

async function ensureCuelume() {
  if (_cuelumeReady) return;
  try {
    const cuelume = await import("cuelume");
    _cuelumePlay = cuelume.play;
    _cuelumeReady = true;
  } catch {
    // silently fail if cuelume is unavailable
  }
}

function cuelumePlay(sound: SoundName) {
  if (!sfxEnabled) return;
  ensureCuelume().then(() => _cuelumePlay?.(sound)).catch(() => {});
}

function maybePlayHover() {
  if (!sfxEnabled) return;
  _cuelumePlay?.("tick");
}

function maybePlayNav() {
  if (!sfxEnabled) return;
  _cuelumePlay?.("droplet");
}

let sfxEnabled = false;
function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  if (_cuelumeReady) {
    import("cuelume").then((c) => c.setEnabled?.(sfxEnabled)).catch(() => {});
  }
}

interface Skiper80Props {
  initialSlug: string | null;
  sections: RepoSection[];
}

interface RepoItem {
  key: string;
  description: RepoDescription;
  heading: string;
  metadata: RepoMetadata;
  title: string;
  index: number;
  image: string;
  responsiveUrls: string[];
  lqip: string;
  slug: string;
}

interface TitleSnapshot {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  height: number;
  left: number;
  letterSpacing: string;
  lineHeight: string;
  top: number;
  width: number;
}

interface BoxSnapshot {
  borderRadius: string;
  height: number;
  left: number;
  top: number;
  width: number;
}

const sharedSpring = {
  type: "spring" as const,
  stiffness: 170,
  damping: 24,
  mass: 0.95,
};

function snapshotTitle(element: HTMLElement): TitleSnapshot {
  const rect = element.getBoundingClientRect();
  const styles = window.getComputedStyle(element);

  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    fontFamily: styles.fontFamily,
    fontSize: styles.fontSize,
    fontWeight: styles.fontWeight,
    letterSpacing: styles.letterSpacing,
    lineHeight: styles.lineHeight === "normal" ? styles.fontSize : styles.lineHeight,
  };
}

function snapshotBox(element: HTMLElement): BoxSnapshot {
  const rect = element.getBoundingClientRect();
  const styles = window.getComputedStyle(element);

  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    borderRadius: styles.borderRadius,
  };
}

function getInitialItemIndex(
  sections: RepoSection[],
  initialSlug: string | null,
): number | null {
  if (!initialSlug) {
    return null;
  }

  const normalizedSlug = normalizeRepoSlugPath(initialSlug);

  if (!normalizedSlug) {
    return null;
  }

  let index = 0;

  for (const section of sections) {
    for (const item of section.items) {
      if (getRepoSlugPath(item.title) === normalizedSlug) {
        return index;
      }

      index += 1;
    }
  }

  return null;
}

const Skiper80 = ({ sections, initialSlug }: Skiper80Props) => {
  const introComplete = useContext(IntroCompleteContext);
  const initialItemIndex = getInitialItemIndex(sections, initialSlug);
  const initialItems = sections.flatMap((section) => section.items);
  const initialPreviewIndex = initialItemIndex ?? Math.max(0, initialItems.findIndex((item) => !item.metadata.archived));
  const [showArchived, setShowArchived] = useState(
    initialItemIndex != null && initialItems[initialItemIndex].metadata.archived === true,
  );
  const archiveToggleRef = useRef<HTMLButtonElement>(null);
  const archiveNoticeRef = useRef<HTMLDialogElement>(null);
  const [isItemActive, setIsItemActive] = useState<number | null>(initialItemIndex);
  const [isClosing, setIsClosing] = useState(false);
  const [sourceTitleSnapshot, setSourceTitleSnapshot] =
    useState<TitleSnapshot | null>(null);
  const [targetTitleSnapshot, setTargetTitleSnapshot] =
    useState<TitleSnapshot | null>(null);
  const [sourceImageSnapshot, setSourceImageSnapshot] =
    useState<BoxSnapshot | null>(null);
  const [sourceImageSrcSnapshot, setSourceImageSrcSnapshot] =
    useState<string | null>(null);
  const [targetImageSnapshot, setTargetImageSnapshot] =
    useState<BoxSnapshot | null>(null);
  const [closingTitleSource, setClosingTitleSource] =
    useState<TitleSnapshot | null>(null);
  const [closingTitleTarget, setClosingTitleTarget] =
    useState<TitleSnapshot | null>(null);
  const [closingImageSource, setClosingImageSource] =
    useState<BoxSnapshot | null>(null);
  const [closingImageSrc, setClosingImageSrc] = useState<string | null>(null);
  const [closingImageTarget, setClosingImageTarget] =
    useState<BoxSnapshot | null>(null);
  const closingProgressRef = useRef({ title: false, image: false });
  const [closingTitleScrollOffset, setClosingTitleScrollOffset] = useState(0);
  const [loadedImages, setLoadedImages] = useState<ReadonlySet<string>>(() => new Set());
  const detailDialogRef = useRef<HTMLDialogElement | null>(null);
  const returnFocusIndexRef = useRef<number | null>(initialItemIndex);
  const isDetailOpen = isItemActive != null;
  const previewFrameRef = useRef<HTMLDivElement | null>(null);
  const previewImageRefs = useRef(new Map<number, HTMLImageElement>());
  const previewFullImageRef = useRef<HTMLImageElement | null>(null);
  const previewUpgradeTokenRef = useRef(0);
  const projectListRef = useRef<HTMLUListElement | null>(null);
  const detailTitleMeasureRef = useRef<HTMLDivElement | null>(null);
  const detailTitleRef = useRef<HTMLHeadingElement | null>(null);
  const detailImageRef = useRef<HTMLImageElement | null>(null);
  const enterAnimationTokenRef = useRef(0);
  const closingAnimationTokenRef = useRef(0);
  const hoveredIndexRef = useRef(initialPreviewIndex);
  const sampledHoverIndexRef = useRef(initialPreviewIndex);
  const pendingHoverIndicesRef = useRef<number[]>([]);
  const notifyHoverQueueRef = useRef<() => void>(() => {});
  const traversalDirectionRef = useRef<-1 | 0 | 1>(0);
  const itemTitleRefs = useRef(new Map<number, HTMLAnchorElement | null>());
  const warmedImagesRef = useRef(new Set<string>());
  const loadedImagesRef = useRef(new Set<string>());
  const closingTitleScrollOriginRef = useRef(0);

  const items = useMemo<RepoItem[]>(
    () =>
      sections
        .flatMap((section) =>
          section.items.map(({ description, metadata, title }) => ({
            key: `${section.heading}::${title}`,
            description,
            heading: section.heading,
            metadata,
            title,
            slug: getRepoSlugPath(title),
          })),
        )
        .map((item, index) => ({
          ...item,
          index,
          image: getRepoImage(item.title, index),
          responsiveUrls: getRepoImageResponsiveUrls(item.title, index),
          lqip: getRepoLqip(item.title, index),
        })),
    [sections],
  );

  const catalogue = useMemo(() => partitionCatalogue(items), [items]);
  const currentItems = useMemo(() => catalogue.published.flatMap((section) => section.items), [catalogue]);
  const archivedItems = useMemo(() => catalogue.archived.flatMap((section) => section.items), [catalogue]);
  const visibleItems = useMemo(
    () => showArchived ? [...currentItems, ...archivedItems] : currentItems,
    [archivedItems, currentItems, showArchived],
  );
  const activeIndex = isItemActive ?? currentItems[0]?.index ?? 0;
  const activeItem = items[activeIndex];
  const activeCopy = activeItem?.description ?? null;
  const activeDisplayTitle = activeItem ? getRepoDisplayTitle(activeItem.title) : "";
  const isMicrosoftHackathonProject = activeItem?.title.startsWith("ms26/") ?? false;
  const previewImageSrc =
    activeItem?.responsiveUrls[0] ?? activeItem?.image ?? "";
  const isPreviewImageLoaded =
    previewImageSrc !== "" && loadedImages.has(previewImageSrc);
  const isFullImageLoaded = activeItem
    ? loadedImages.has(activeItem.image)
    : false;

  const markImageLoaded = useCallback(
    (source: string | HTMLImageElement, notify = true) => {
      let src =
        typeof source === "string"
          ? source
          : source.currentSrc || source.src;

      // Normalize absolute URLs back to relative paths so they match
      // the keys used by isActiveImageLoaded.
      try {
        if (src.startsWith("http")) {
          src = new URL(src).pathname;
        }
      } catch {
        // leave src as-is
      }

      if (!src) return;
      loadedImagesRef.current.add(src);
      if (notify) {
        // Render from a snapshot; background decoding can keep warming the cache silently.
        setLoadedImages((visible) => visible.has(src) ? visible : new Set(loadedImagesRef.current));
      }
    },
    [],
  );

  const registerPreviewImage = useCallback(
    (element: HTMLImageElement | null) => {
      if (!element) {
        return;
      }

      const index = Number(element.dataset.previewImage);
      previewImageRefs.current.set(index, element);
      element.style.display =
        index === hoveredIndexRef.current ? "block" : "none";
    },
    [],
  );

  const handlePreviewImageLoad = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement>) => {
      const image = event.currentTarget;
      const index = Number(image.dataset.previewImage);

      void image.decode().then(
        () => {
          image.setAttribute("data-preview-decoded", "");
          markImageLoaded(image, index === hoveredIndexRef.current);
          notifyHoverQueueRef.current();
        },
        () => {
          image.setAttribute("data-preview-decoded", "");
          notifyHoverQueueRef.current();
          const fallback = items[index].lqip;
          if (image.getAttribute("src") !== fallback) image.src = fallback;
        },
      );
    },
    [items, markImageLoaded],
  );

  const handlePreviewImageError = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement>) => {
      const index = Number(event.currentTarget.dataset.previewImage);
      const image = event.currentTarget;
      image.setAttribute("data-preview-decoded", "");
      notifyHoverQueueRef.current();
      const fallback = items[index].lqip;
      if (image.getAttribute("src") !== fallback) image.src = fallback;
    },
    [items],
  );

  const previewImageLayers = useMemo(
    () =>
      items.map((item) => {
        const src = item.responsiveUrls[0] ?? item.image;

        return (
          <img
            ref={registerPreviewImage}
            key={item.key}
            data-preview-image={String(item.index)}
            aria-hidden="true"
            alt=""
            src={src}
            loading="eager"
            decoding="async"
            fetchPriority={
              item.index === initialPreviewIndex ? "high" : "low"
            }
            className="pointer-events-none absolute inset-0 size-full object-cover"
            style={{ display: "none" }}
            onLoad={handlePreviewImageLoad}
            onError={handlePreviewImageError}
          />
        );
      }),
    [
      handlePreviewImageError,
      handlePreviewImageLoad,
      items,
      initialPreviewIndex,
      registerPreviewImage,
    ],
  );

  const preloadImage = useCallback(
    (source: string | string[], priority: "high" | "low" = "low") => {
      if (typeof window === "undefined") {
        return;
      }

      const urls = Array.isArray(source) ? source : [source];

      for (const src of urls) {
        if (
          !src ||
          warmedImagesRef.current.has(src) ||
          loadedImagesRef.current.has(src)
        ) {
          continue;
        }

        warmedImagesRef.current.add(src);
        const image = new window.Image();
        image.decoding = "async";
        image.fetchPriority = priority;
        image.onload = () => markImageLoaded(image);
        image.onerror = () => warmedImagesRef.current.delete(src);
        image.src = src;
      }
    },
    [markImageLoaded],
  );

  // Upgrade the active list preview from its instant 300w layer to the full-quality image.
  const upgradePreviewImage = useCallback(
    (index: number) => {
      const item = items[index];
      const overlay = previewFullImageRef.current;
      if (!item || !overlay) {
        return;
      }

      const fullSrc = item.image;
      const token = previewUpgradeTokenRef.current + 1;
      previewUpgradeTokenRef.current = token;

      if (loadedImagesRef.current.has(fullSrc)) {
        if (overlay.getAttribute("src") !== fullSrc) {
          overlay.src = fullSrc;
        }
        overlay.style.opacity = "1";
        return;
      }

      overlay.style.opacity = "0";
      if (typeof window === "undefined") {
        return;
      }

      const image = new window.Image();
      image.decoding = "async";
      image.fetchPriority = "high";
      image.onload = () => {
        void image.decode().catch(() => {}).then(() => {
          markImageLoaded(fullSrc, index === hoveredIndexRef.current);
          if (
            previewUpgradeTokenRef.current !== token ||
            hoveredIndexRef.current !== index
          ) {
            return;
          }
          if (overlay.getAttribute("src") !== fullSrc) {
            overlay.src = fullSrc;
          }
          overlay.style.opacity = "1";
        });
      };
      image.src = fullSrc;
    },
    [items, markImageLoaded],
  );

  useEffect(() => {
    upgradePreviewImage(hoveredIndexRef.current);
  }, [upgradePreviewImage]);

  const selectHoveredIndex = useCallback(
    (index: number, playSound = false) => {
      if (hoveredIndexRef.current === index) {
        return;
      }

      itemTitleRefs.current
        .get(hoveredIndexRef.current)
        ?.removeAttribute("data-super-hover-active");
      itemTitleRefs.current
        .get(index)
        ?.setAttribute("data-super-hover-active", "");

      // Every small preview remains mounted and decoded. Switching layers here
      // keeps network and decode work out of the per-frame hover path.
      const previousPreview = previewImageRefs.current.get(
        hoveredIndexRef.current,
      );
      const nextPreview = previewImageRefs.current.get(index);
      if (previousPreview) {
        previousPreview.style.display = "none";
      }
      if (nextPreview) {
        nextPreview.style.display = "block";
      }

      hoveredIndexRef.current = index;
      upgradePreviewImage(index);

      if (playSound) {
        maybePlayHover();
      }
    },
    [upgradePreviewImage],
  );

  const setHoveredIndexImmediately = useCallback(
    (index: number) => {
      pendingHoverIndicesRef.current = [];
      sampledHoverIndexRef.current = index;
      traversalDirectionRef.current = 0;
      selectHoveredIndex(index);
    },
    [selectHoveredIndex],
  );

  const enqueueHoveredIndex = useCallback((index: number) => {
    const sampledIndex = sampledHoverIndexRef.current;
    if (sampledIndex === index) {
      return;
    }

    const targetPosition = visibleItems.findIndex((item) => item.index === index);
    const sampledPosition = visibleItems.findIndex((item) => item.index === sampledIndex);
    if (targetPosition < 0) return;
    const movementDirection = targetPosition > sampledPosition ? 1 : -1;
    const pendingIndices = pendingHoverIndicesRef.current;
    const reversedDirection =
      traversalDirectionRef.current !== 0 &&
      traversalDirectionRef.current !== movementDirection;
    if (reversedDirection) pendingIndices.length = 0;
    const previousIndex = reversedDirection
      ? hoveredIndexRef.current
      : pendingIndices[pendingIndices.length - 1] ?? hoveredIndexRef.current;
    const pathStart = visibleItems.findIndex((item) => item.index === previousIndex);
    const pathDirection = targetPosition > pathStart ? 1 : -1;
    for (
      let position = pathStart + pathDirection;
      pathDirection > 0 ? position <= targetPosition : position >= targetPosition;
      position += pathDirection
    ) {
      pendingIndices.push(visibleItems[position].index);
    }

    sampledHoverIndexRef.current = index;
    traversalDirectionRef.current = movementDirection;
  }, [visibleItems]);

  // Returns whether another frame is needed to keep draining the queue.
  const advanceHoveredQueue = useCallback(() => {
    const nextIndex = pendingHoverIndicesRef.current[0];
    if (nextIndex == null) {
      traversalDirectionRef.current = 0;
      return false;
    }

    // Blocked until this preview decodes; its decode handler wakes the queue.
    const nextPreview = previewImageRefs.current.get(nextIndex);
    if (!nextPreview?.hasAttribute("data-preview-decoded")) {
      return false;
    }

    pendingHoverIndicesRef.current.shift();
    selectHoveredIndex(nextIndex, true);

    if (pendingHoverIndicesRef.current.length === 0) {
      traversalDirectionRef.current = 0;
      return false;
    }

    return true;
  }, [selectHoveredIndex]);

  useEffect(() => {
    const projectList = projectListRef.current;

    if (!projectList) {
      return;
    }

    const scheduler = createHoverFrameScheduler({
      requestFrame: (callback) => window.requestAnimationFrame(callback),
      cancelFrame: (frameId) => window.cancelAnimationFrame(frameId),
      hitTest: (x, y) => {
        const hit = document.elementFromPoint(x, y);
        const projectTitle = hit?.closest<HTMLElement>("[data-super-hover]");

        if (projectTitle && projectList.contains(projectTitle)) {
          const index = Number(projectTitle.dataset.superHover);

          if (!Number.isNaN(index) && index >= 0 && index < items.length) {
            enqueueHoveredIndex(index);
          }
        }
      },
      advanceQueue: advanceHoveredQueue,
    });

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      scheduler.pointerMoved(event.clientX, event.clientY);
    };

    notifyHoverQueueRef.current = () => {
      if (pendingHoverIndicesRef.current.length > 0) scheduler.queueChanged();
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    // Smooth scrolling moves titles under a stationary pointer.
    window.addEventListener("scroll", scheduler.contentMoved, { passive: true });
    window.addEventListener("blur", scheduler.pointerLeft);
    document.addEventListener("pointerleave", scheduler.pointerLeft);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", scheduler.contentMoved);
      window.removeEventListener("blur", scheduler.pointerLeft);
      document.removeEventListener("pointerleave", scheduler.pointerLeft);
      notifyHoverQueueRef.current = () => {};
      scheduler.dispose();
    };
  }, [advanceHoveredQueue, enqueueHoveredIndex, items.length]);

  const resetOpeningSnapshots = useCallback(() => {
    setSourceTitleSnapshot(null);
    setTargetTitleSnapshot(null);
    setSourceImageSnapshot(null);
    setSourceImageSrcSnapshot(null);
    setTargetImageSnapshot(null);
  }, [setSourceTitleSnapshot, setSourceImageSnapshot, setSourceImageSrcSnapshot]);

  const resetClosingAnimationState = useCallback(() => {
    closingAnimationTokenRef.current += 1;
    setIsClosing(false);
    setClosingTitleSource(null);
    setClosingTitleTarget(null);
    setClosingImageSource(null);
    setClosingImageSrc(null);
    setClosingImageTarget(null);
    closingProgressRef.current = { title: false, image: false };
    setClosingTitleScrollOffset(0);
  }, []);

  const syncRoute = useCallback(
    (itemIndex: number | null, mode: "push" | "replace" = "replace") => {
      if (typeof window === "undefined") {
        return;
      }

      const nextPath = itemIndex == null ? "/" : `/${items[itemIndex].slug}`;
      const currentPath = normalizeRepoSlugPath(window.location.pathname);
      const targetPath = normalizeRepoSlugPath(nextPath);

      if (currentPath === targetPath) {
        return;
      }

      if (mode === "push") {
        window.history.pushState({ repoSlug: targetPath }, "", nextPath);
        return;
      }

      window.history.replaceState({ repoSlug: targetPath }, "", nextPath);
    },
    [items],
  );

  const syncStateFromPath = useCallback(
    (pathname: string) => {
      const normalizedPath = normalizeRepoSlugPath(pathname);
      const matchedIndex =
        normalizedPath == null
          ? null
          : items.findIndex((item) => item.slug === normalizedPath);

      resetClosingAnimationState();
      resetOpeningSnapshots();

      if (matchedIndex == null || matchedIndex < 0) {
        setIsItemActive(null);
        return;
      }

      if (items[matchedIndex].metadata.archived) setShowArchived(true);
      returnFocusIndexRef.current = matchedIndex;
      detailDialogRef.current?.scrollTo({ top: 0, behavior: "instant" });
      preloadImage(items[matchedIndex].image, "high");
      setHoveredIndexImmediately(matchedIndex);
      setIsItemActive(matchedIndex);
    },
    [
      items,
      preloadImage,
      resetClosingAnimationState,
      resetOpeningSnapshots,
      setHoveredIndexImmediately,
    ],
  );

  const openItem = useCallback(
    (itemIndex: number, titleElement: HTMLElement) => {
      if (isClosing) {
        resetClosingAnimationState();
      }

      returnFocusIndexRef.current = itemIndex;
      const item = items[itemIndex];
      preloadImage(item.image, "high");
      enterAnimationTokenRef.current += 1;
      setSourceTitleSnapshot(snapshotTitle(titleElement));
      setTargetTitleSnapshot(null);

      const previewImage = previewImageRefs.current.get(itemIndex);
      if (previewFrameRef.current?.getBoundingClientRect().width && previewImage) {
        const previewSrc = item.responsiveUrls[0] ?? item.image;
        const snapshotSrc = loadedImagesRef.current.has(item.image)
          ? item.image
          : loadedImagesRef.current.has(previewSrc)
            ? previewImage.currentSrc || previewImage.src
            : item.lqip;
        setSourceImageSnapshot(snapshotBox(previewFrameRef.current));
        setSourceImageSrcSnapshot(snapshotSrc);
      }

      setTargetImageSnapshot(null);
      setHoveredIndexImmediately(itemIndex);
      setIsItemActive(itemIndex);
      syncRoute(itemIndex, "push");
    },
    [
      isClosing,
      items,
      preloadImage,
      resetClosingAnimationState,
      setHoveredIndexImmediately,
      syncRoute,
    ],
  );

  useLayoutEffect(() => {
    if (!isDetailOpen) {
      // Restore focus after the browser has removed the dialog from the top layer.
      const frame = requestAnimationFrame(() => {
        const index = returnFocusIndexRef.current;
        if (index != null) itemTitleRefs.current.get(index)?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
    if (!introComplete) return;
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      dialog.close();
    };
  }, [isDetailOpen, introComplete]);

  useLayoutEffect(() => {
    if (isItemActive == null) return;
    if (detailImageRef.current?.complete && detailImageRef.current.naturalWidth > 0) {
      markImageLoaded(detailImageRef.current);
    }

    const frameId = window.requestAnimationFrame(() => {
      if (!detailTitleMeasureRef.current) {
        return;
      }

      setTargetTitleSnapshot(snapshotTitle(detailTitleMeasureRef.current));
      if (detailImageRef.current) {
        setTargetImageSnapshot(snapshotBox(detailImageRef.current));
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [isItemActive, activeItem?.title, activeItem?.image, markImageLoaded]);

  useLayoutEffect(() => {
    if (!isClosing || isItemActive == null) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      const titleTarget = itemTitleRefs.current.get(isItemActive);

      if (titleTarget) {
        setClosingTitleTarget(snapshotTitle(titleTarget));
      }

      if (previewFrameRef.current) {
        setClosingImageTarget(snapshotBox(previewFrameRef.current));
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [isClosing, isItemActive, activeItem?.title, activeItem?.image]);

  const finishClosingPart = useCallback((part: "title" | "image", token: number) => {
    if (closingAnimationTokenRef.current !== token) return;
    closingProgressRef.current[part] = true;
    if (!closingProgressRef.current.title || !closingProgressRef.current.image) return;
    resetClosingAnimationState();
    setIsItemActive(null);
    resetOpeningSnapshots();
  }, [resetClosingAnimationState, resetOpeningSnapshots]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (!isClosing) {
      closingTitleScrollOriginRef.current = window.scrollY;
      return;
    }

    closingTitleScrollOriginRef.current = window.scrollY;

    let frameId: number | null = null;

    const syncScrollOffset = () => {
      frameId = null;
      setClosingTitleScrollOffset(
        window.scrollY - closingTitleScrollOriginRef.current,
      );
    };

    const handleScroll = () => {
      if (frameId != null) {
        return;
      }

      frameId = window.requestAnimationFrame(syncScrollOffset);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId != null) {
        window.cancelAnimationFrame(frameId);
      }

    };
  }, [isClosing]);

  useEffect(() => {
    const handlePopState = () => {
      syncStateFromPath(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [syncStateFromPath]);

  const closeActiveItem = useCallback(() => {
    if (isItemActive == null || isClosing) {
      return;
    }

    setHoveredIndexImmediately(isItemActive);
    const returnTarget = itemTitleRefs.current.get(isItemActive);
    if (returnTarget) {
      const box = returnTarget.getBoundingClientRect();
      if (box.top < 0 || box.bottom > window.innerHeight) {
        returnTarget.scrollIntoView({ block: "center", behavior: "instant" });
      }
    }

    const currentTitleSource = detailTitleRef.current
      ? snapshotTitle(detailTitleRef.current)
      : null;
    const currentImageSource =
      detailImageRef.current && previewFrameRef.current?.getBoundingClientRect().width
      ? snapshotBox(detailImageRef.current)
      : null;
    const currentImageSrc = detailImageRef.current
      ? loadedImagesRef.current.has(activeItem.image)
        ? activeItem.image
        : previewImageSrc !== "" && loadedImagesRef.current.has(previewImageSrc)
          ? previewImageSrc
          : activeItem.lqip
      : null;

    if (!currentTitleSource && !currentImageSource) {
      syncRoute(null);
      setIsItemActive(null);
      resetOpeningSnapshots();
      return;
    }

    closingAnimationTokenRef.current += 1;
    setClosingTitleSource(currentTitleSource);
    setClosingTitleTarget(null);
    setClosingImageSource(currentImageSource);
    setClosingImageSrc(currentImageSrc);
    setClosingImageTarget(null);
    closingProgressRef.current = { title: currentTitleSource == null, image: currentImageSource == null };
    setIsClosing(true);
    cuelumePlay("release");
    syncRoute(null);
  }, [
    activeItem.image,
    activeItem.lqip,
    isClosing,
    isItemActive,
    previewImageSrc,
    resetOpeningSnapshots,
    setHoveredIndexImmediately,
    syncRoute,
  ]);

  const navigateActiveItem = useCallback(
    (direction: -1 | 1) => {
      if (
        isItemActive == null ||
        isClosing ||
        sourceTitleSnapshot != null ||
        sourceImageSnapshot != null
      ) {
        return;
      }

      const nextIndex = getAdjacentProjectIndex(visibleItems, isItemActive, direction);
      if (nextIndex == null) return;

      if (nextIndex === isItemActive) {
        return;
      }

      const nextItem = items[nextIndex];
      preloadImage(nextItem.image, "high");
      setHoveredIndexImmediately(nextIndex);
      returnFocusIndexRef.current = nextIndex;
      detailDialogRef.current?.scrollTo({ top: 0, behavior: "instant" });
      setIsItemActive(nextIndex);
      syncRoute(nextIndex);
      maybePlayNav();
    },
    [
      isClosing,
      isItemActive,
      items,
      visibleItems,
      preloadImage,
      sourceImageSnapshot,
      sourceTitleSnapshot,
      setHoveredIndexImmediately,
      syncRoute,
    ],
  );

  useEffect(() => {
    if (isItemActive == null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        closeActiveItem();
        return;
      }

      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateActiveItem(-1);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateActiveItem(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeActiveItem, isItemActive, navigateActiveItem]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "m" || event.key === "M") {
        toggleSfx();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!activeItem || !activeCopy) {
    return null;
  }

  const hasPendingTitleAnimation =
    isItemActive != null && sourceTitleSnapshot != null;
  const shouldAnimateTitle =
    hasPendingTitleAnimation && targetTitleSnapshot != null;
  const hasPendingImageAnimation =
    isItemActive != null &&
    sourceImageSnapshot != null &&
    sourceImageSrcSnapshot != null;
  const shouldAnimateImage =
    hasPendingImageAnimation && targetImageSnapshot != null;
  const shouldAnimateClosingTitle =
    isClosing && closingTitleSource != null && closingTitleTarget != null;
  const shouldAnimateClosingImage =
    isClosing && closingImageSource != null && closingImageTarget != null;
  const shouldShowPreviewThumbnail = isItemActive == null && visibleItems.length > 0;
  const currentEnterAnimationToken = enterAnimationTokenRef.current;
  const currentClosingAnimationToken = closingAnimationTokenRef.current;

  return (
    <div className="relative flex min-h-screen w-full justify-center overflow-x-hidden px-4 py-20 lg:w-screen lg:px-0 lg:py-32">
      <ProgressiveBlur
        position="top"
        positioning="fixed"
        backgroundColor="#121212"
        className="-top-16 z-10 hidden lg:block"
        style={{
          left: "calc(15% + 12rem)",
          width: "calc(85% - 12rem)",
        }}
      />
      <ProgressiveBlur
        position="bottom"
        positioning="fixed"
        backgroundColor="#121212"
        className="z-10"
      />
      {isItemActive != null ? (
        <motion.div
          className="pointer-events-none fixed inset-y-0 right-0 z-[15] w-full bg-[#121212] lg:w-[calc(85%_-_12rem)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: isClosing ? 0 : 1 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        />
      ) : null}
      {/* Opening and closing animations are state-driven; keep the catalogue mounted. */}
      <>
        <motion.div
          key="repo-list"
          className="w-full"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
        >
            {shouldShowPreviewThumbnail ? (
              <>
                <img
                  aria-hidden="true"
                  alt=""
                  src={activeItem.lqip}
                  className="hidden lg:block fixed left-1/2 top-20 z-[19] aspect-video w-[min(calc(100vw-2rem),22rem)] -translate-x-1/2 overflow-hidden rounded-[25px] lg:left-[15%] lg:top-[10%] lg:h-50 lg:w-auto"
                  style={{
                    imageRendering: "pixelated",
                    objectFit: "cover",
                    opacity: isPreviewImageLoaded ? 0 : 1,
                  }}
                />
              </>
            ) : null}

          <motion.div
            ref={previewFrameRef}
            drag
            transition={sharedSpring}
            style={{
              borderRadius: "25px",
              visibility: shouldShowPreviewThumbnail ? "visible" : "hidden",
            }}
            className="hidden lg:block fixed left-1/2 top-20 z-20 aspect-video w-[min(calc(100vw-2rem),22rem)] -translate-x-1/2 overflow-hidden border border-foreground/10 lg:left-[15%] lg:top-[10%] lg:h-50 lg:w-[22.222rem]"
          >
            {previewImageLayers}
            <img
              ref={previewFullImageRef}
              data-preview-full-image=""
              aria-hidden="true"
              alt=""
              decoding="async"
              className="pointer-events-none absolute inset-0 size-full object-cover"
              style={{ opacity: 0 }}
            />
          </motion.div>

          <ul ref={projectListRef} className="mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col gap-2 pb-[18vh] pt-8 lg:ml-auto lg:mr-[10%] lg:w-fit lg:max-w-none lg:pb-[20vh] lg:pt-[42vh]">
            {[false, true].map((archived) => (
              <React.Fragment key={String(archived)}>
                {archived && archivedItems.length > 0 ? (
                  <li className="mt-12 border-t border-foreground/20 pt-4">
                    <button
                      ref={archiveToggleRef}
                      type="button"
                      aria-expanded={showArchived}
                      aria-controls="archived-projects"
                      aria-haspopup={showArchived ? undefined : "dialog"}
                      onClick={() => {
                        if (!showArchived) {
                          archiveNoticeRef.current?.showModal();
                          return;
                        }
                        setShowArchived(false);
                        if (currentItems[0]) setHoveredIndexImmediately(currentItems[0].index);
                        archiveToggleRef.current?.focus({ preventScroll: true });
                      }}
                      className="flex min-h-11 w-full items-center gap-3 text-left text-sm text-foreground/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      <Lock aria-hidden="true" className="size-3.5" />
                      <span>{showArchived ? "Hide archived projects" : "Show archived projects"}</span>
                      <span className="ml-auto tabular-nums">{archivedItems.length}</span>
                      <ChevronDown aria-hidden="true" className={`size-4 ${showArchived ? "rotate-180" : ""}`} />
                    </button>
                  </li>
                ) : null}
                <li id={archived ? "archived-projects" : undefined} hidden={archived && !showArchived}>
                  <ul className="flex flex-col gap-2">
                    {(archived ? catalogue.archived : catalogue.published).map((section) => (
                      <React.Fragment key={`${archived ? "archived" : "current"}-${section.heading}`}>
                        <li className="mt-8 flex w-full items-center gap-3 text-xs uppercase opacity-50 first:mt-0 lg:text-sm">
                          {section.heading}
                          <span className="bg-foreground h-px flex-1"></span>
                        </li>
                        {section.items.map((item) => {
                          const displayTitle = getRepoDisplayTitle(item.title);

                          return (
                            <li key={item.key} className="max-w-full lg:w-fit">
                              <a
                                href={`/${item.slug}`}
                                ref={(element) => {
                                  itemTitleRefs.current.set(item.index, element);

                                  if (element && item.index === hoveredIndexRef.current) {
                                    element.setAttribute("data-super-hover-active", "");
                                  }
                                }}
                                data-super-hover={String(item.index)}
                                style={{
                                  opacity:
                                    isClosing && isItemActive === item.index ? 0 : undefined,
                                }}
                                className="relative flex w-full max-w-full cursor-pointer items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground break-words text-[clamp(1.7rem,9vw,2.25rem)] leading-none tracking-tight opacity-50 data-[super-hover-active]:opacity-100 [&[data-super-hover-active]_.hover-indicator]:opacity-100 lg:w-fit lg:text-4xl lg:tracking-tighter"
                                onFocus={() => setHoveredIndexImmediately(item.index)}
                                onPointerEnter={() => {
                                  enqueueHoveredIndex(item.index);
                                  notifyHoverQueueRef.current();
                                }}
                                onClick={(event) => {
                                  if (
                                    event.button !== 0 || event.metaKey || event.ctrlKey ||
                                    event.shiftKey || event.altKey
                                  ) return;
                                  event.preventDefault();
                                  cuelumePlay("press");
                                  openItem(item.index, event.currentTarget);
                                }}
                              >
                                {displayTitle}
                                <span aria-hidden="true" className="hover-indicator bg-foreground absolute left-full ml-2.5 size-1 rounded-full opacity-0" />
                              </a>
                            </li>
                          );
                        })}
                      </React.Fragment>

                    ))}
                  </ul>
                </li>
              </React.Fragment>
            ))}
          </ul>
        </motion.div>

        {isItemActive != null ? (
          <dialog
            ref={detailDialogRef}
            key="repo-detail"
            aria-labelledby="project-detail-title"
            data-portfolio-detail-scroll
            data-lenis-prevent
            className={`portfolio-detail overlay-scrollbar-none fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-foreground overscroll-contain touch-pan-y backdrop:bg-transparent ${isClosing ? "overflow-hidden" : "overflow-y-auto"}`}
            onCancel={(event) => {
              event.preventDefault();
              closeActiveItem();
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeActiveItem();
            }}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: isClosing ? 0 : 1 }}
              transition={{ duration: 0.15 }}
              type="button"
              aria-label="Close project"
              onClick={closeActiveItem}
              className="fixed right-[max(0.5rem,env(safe-area-inset-right))] top-[max(0.5rem,env(safe-area-inset-top))] z-40 flex size-11 items-center justify-center rounded-full text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            </motion.button>
            {/* Title copies (z-31) paint above image copies (z-30): the image path crosses the title path, and the real heading stays hidden until its copy lands. */}
            {hasPendingTitleAnimation ? (
              <motion.div
                className="pointer-events-none fixed z-[31] whitespace-normal break-words lg:whitespace-nowrap"
                initial={{
                  top: sourceTitleSnapshot.top,
                  left: sourceTitleSnapshot.left,
                  width: sourceTitleSnapshot.width,
                  height: sourceTitleSnapshot.height,
                  fontFamily: sourceTitleSnapshot.fontFamily,
                  fontSize: sourceTitleSnapshot.fontSize,
                  fontWeight: sourceTitleSnapshot.fontWeight,
                  letterSpacing: sourceTitleSnapshot.letterSpacing,
                  lineHeight: sourceTitleSnapshot.lineHeight,
                  opacity: 1,
                }}
                animate={{
                  top: shouldAnimateTitle
                    ? targetTitleSnapshot.top
                    : sourceTitleSnapshot.top,
                  left: shouldAnimateTitle
                    ? targetTitleSnapshot.left
                    : sourceTitleSnapshot.left,
                  width: shouldAnimateTitle
                    ? targetTitleSnapshot.width
                    : sourceTitleSnapshot.width,
                  height: shouldAnimateTitle
                    ? targetTitleSnapshot.height
                    : sourceTitleSnapshot.height,
                  fontFamily: shouldAnimateTitle
                    ? targetTitleSnapshot.fontFamily
                    : sourceTitleSnapshot.fontFamily,
                  fontSize: shouldAnimateTitle
                    ? targetTitleSnapshot.fontSize
                    : sourceTitleSnapshot.fontSize,
                  fontWeight: shouldAnimateTitle
                    ? targetTitleSnapshot.fontWeight
                    : sourceTitleSnapshot.fontWeight,
                  letterSpacing: shouldAnimateTitle
                    ? targetTitleSnapshot.letterSpacing
                    : sourceTitleSnapshot.letterSpacing,
                  lineHeight: shouldAnimateTitle
                    ? targetTitleSnapshot.lineHeight
                    : sourceTitleSnapshot.lineHeight,
                  opacity: 1,
                }}
                transition={sharedSpring}
                style={{ transformOrigin: "top left" }}
                onAnimationComplete={() => {
                  if (
                    !shouldAnimateTitle ||
                    enterAnimationTokenRef.current !== currentEnterAnimationToken
                  ) {
                    return;
                  }
                  setSourceTitleSnapshot(null);
                }}
              >
                {activeDisplayTitle}
              </motion.div>
            ) : null}

            {sourceImageSnapshot && sourceImageSrcSnapshot ? (
              <motion.img
                className="pointer-events-none fixed z-30 border border-foreground/10 object-cover"
                src={sourceImageSrcSnapshot}
                alt=""
                width={1280}
                height={720}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                initial={{
                  top: sourceImageSnapshot.top,
                  left: sourceImageSnapshot.left,
                  width: sourceImageSnapshot.width,
                  height: sourceImageSnapshot.height,
                  borderRadius: sourceImageSnapshot.borderRadius,
                  opacity: 1,
                }}
                animate={{
                  top: shouldAnimateImage
                    ? targetImageSnapshot.top
                    : sourceImageSnapshot.top,
                  left: shouldAnimateImage
                    ? targetImageSnapshot.left
                    : sourceImageSnapshot.left,
                  width: shouldAnimateImage
                    ? targetImageSnapshot.width
                    : sourceImageSnapshot.width,
                  height: shouldAnimateImage
                    ? targetImageSnapshot.height
                    : sourceImageSnapshot.height,
                  borderRadius: shouldAnimateImage
                    ? targetImageSnapshot.borderRadius
                    : sourceImageSnapshot.borderRadius,
                  opacity: 1,
                }}
                transition={sharedSpring}
                style={{ transformOrigin: "top left" }}
                onAnimationComplete={() => {
                  if (
                    !shouldAnimateImage ||
                    enterAnimationTokenRef.current !== currentEnterAnimationToken
                  ) {
                    return;
                  }
                  setSourceImageSnapshot(null);
                  setSourceImageSrcSnapshot(null);
                }}
              />
            ) : null}

            {closingTitleSource ? (
              <motion.div
                className="pointer-events-none fixed z-[31] whitespace-normal break-words lg:whitespace-nowrap"
                initial={{
                  top: closingTitleSource.top,
                  left: closingTitleSource.left,
                  width: closingTitleSource.width,
                  height: closingTitleSource.height,
                  fontFamily: closingTitleSource.fontFamily,
                  fontSize: closingTitleSource.fontSize,
                  fontWeight: closingTitleSource.fontWeight,
                  letterSpacing: closingTitleSource.letterSpacing,
                  lineHeight: closingTitleSource.lineHeight,
                  opacity: 1,
                }}
                animate={{
                  top: shouldAnimateClosingTitle
                    ? closingTitleTarget.top
                    : closingTitleSource.top,
                  left: shouldAnimateClosingTitle
                    ? closingTitleTarget.left
                    : closingTitleSource.left,
                  width: shouldAnimateClosingTitle
                    ? closingTitleTarget.width
                    : closingTitleSource.width,
                  height: shouldAnimateClosingTitle
                    ? closingTitleTarget.height
                    : closingTitleSource.height,
                  fontFamily: shouldAnimateClosingTitle
                    ? closingTitleTarget.fontFamily
                    : closingTitleSource.fontFamily,
                  fontSize: shouldAnimateClosingTitle
                    ? closingTitleTarget.fontSize
                    : closingTitleSource.fontSize,
                  fontWeight: shouldAnimateClosingTitle
                    ? closingTitleTarget.fontWeight
                    : closingTitleSource.fontWeight,
                  letterSpacing: shouldAnimateClosingTitle
                    ? closingTitleTarget.letterSpacing
                    : closingTitleSource.letterSpacing,
                  lineHeight: shouldAnimateClosingTitle
                    ? closingTitleTarget.lineHeight
                    : closingTitleSource.lineHeight,
                  opacity: 1,
                }}
                transition={sharedSpring}
                style={{ transformOrigin: "top left", y: -closingTitleScrollOffset }}
                onAnimationComplete={() => {
                  if (
                    !shouldAnimateClosingTitle ||
                    closingAnimationTokenRef.current !== currentClosingAnimationToken
                  ) {
                    return;
                  }
                  finishClosingPart("title", currentClosingAnimationToken);
                }}
              >
                {activeDisplayTitle}
              </motion.div>
            ) : null}

            {closingImageSource && closingImageSrc ? (
              <motion.img
                className="pointer-events-none fixed z-30 border border-foreground/10 object-cover"
                src={closingImageSrc}
                alt=""
                width={1280}
                height={720}
                loading="eager"
                decoding="async"
                initial={{
                  top: closingImageSource.top,
                  left: closingImageSource.left,
                  width: closingImageSource.width,
                  height: closingImageSource.height,
                  borderRadius: closingImageSource.borderRadius,
                  opacity: 1,
                }}
                animate={{
                  top: shouldAnimateClosingImage
                    ? closingImageTarget.top
                    : closingImageSource.top,
                  left: shouldAnimateClosingImage
                    ? closingImageTarget.left
                    : closingImageSource.left,
                  width: shouldAnimateClosingImage
                    ? closingImageTarget.width
                    : closingImageSource.width,
                  height: shouldAnimateClosingImage
                    ? closingImageTarget.height
                    : closingImageSource.height,
                  borderRadius: shouldAnimateClosingImage
                    ? closingImageTarget.borderRadius
                    : closingImageSource.borderRadius,
                  opacity: 1,
                }}
                transition={sharedSpring}
                style={{ transformOrigin: "top left" }}
                onAnimationComplete={() => {
                  if (
                    !shouldAnimateClosingImage ||
                    closingAnimationTokenRef.current !== currentClosingAnimationToken
                  ) {
                    return;
                  }
                  finishClosingPart("image", currentClosingAnimationToken);
                }}
              />
            ) : null}

            <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 px-4 pt-16 pb-28 sm:px-6 lg:gap-12 lg:pt-[78px] lg:pb-32">
              <div className="w-full max-w-xl space-y-12">
                <div className="font-cal-sans relative text-[clamp(2.4rem,15vw,4.5rem)] leading-[0.95] font-medium lg:text-7xl lg:leading-none">
                  <div
                    ref={detailTitleMeasureRef}
                    aria-hidden="true"
                    className="invisible inline-block max-w-full break-words lg:whitespace-nowrap"
                  >
                    {activeDisplayTitle}
                  </div>
                  <motion.h1
                    id="project-detail-title"
                    ref={detailTitleRef}
                    className="absolute inset-0 inline-block max-w-full break-words lg:whitespace-nowrap"
                    style={{
                      opacity:
                        hasPendingTitleAnimation || isClosing ? 0 : 1,
                    }}
                  >
                    {activeDisplayTitle}
                  </motion.h1>
                </div>

                <div className="relative aspect-video w-full lg:h-84 lg:aspect-auto">
                  <img
                    aria-hidden="true"
                    alt=""
                    src={activeItem.lqip}
                    className="absolute inset-0 overflow-hidden rounded-[25px]"
                    style={{
                      imageRendering: "pixelated",
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                      visibility:
                        hasPendingImageAnimation || isClosing ? "hidden" : "visible",
                      opacity: isPreviewImageLoaded || isFullImageLoaded ? 0 : 1,
                    }}
                  />

                  {previewImageSrc !== "" && previewImageSrc !== activeItem.image ? (
                    <img
                      aria-hidden="true"
                      alt=""
                      src={previewImageSrc}
                      className="absolute inset-0 h-full w-full rounded-[25px] object-cover"
                      style={{
                        visibility:
                          hasPendingImageAnimation || isClosing ? "hidden" : "visible",
                        opacity: isPreviewImageLoaded && !isFullImageLoaded ? 1 : 0,
                      }}
                    />
                  ) : null}

                  <motion.img
                    ref={detailImageRef}
                    width={1280}
                    height={720}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    transition={sharedSpring}
                    style={{
                      borderRadius: "25px",
                      visibility:
                        hasPendingImageAnimation || isClosing ? "hidden" : "visible",
                      opacity: isFullImageLoaded ? 1 : 0,
                    }}
                    src={activeItem.image}
                    alt=""
                    className="relative h-full w-full object-cover"
                    onLoad={(event) => markImageLoaded(event.currentTarget)}
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (image.getAttribute("src") === activeItem.lqip) return;
                      const failedPath = new URL(
                        image.currentSrc || image.src,
                        window.location.href,
                      ).pathname;
                      if (
                        failedPath === activeItem.image &&
                        previewImageSrc !== "" &&
                        previewImageSrc !== activeItem.image
                      ) {
                        image.src = previewImageSrc;
                        return;
                      }
                      image.src = activeItem.lqip;
                    }}
                  />
                </div>
              </div>

              <motion.div
                initial="hidden"
                animate={isClosing ? "hidden" : "visible"}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                      delayChildren: 0.25,
                    },
                  },
                }}
                className="mx-auto w-full max-w-xl"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 },
                  }}
                  transition={{ type: "spring", stiffness: 50, damping: 10 }}
                >
                  <section className="w-full">
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-semibold tracking-tight">Overview</h2>
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.35, duration: 0.5 }}
                        className="bg-foreground h-0.5 flex-1 origin-left rounded-full"
                      />
                    </div>
                  </section>

                  <div className="text-foreground/50 mt-4 flex flex-col gap-2">
                    {activeCopy.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {isMicrosoftHackathonProject ? (
                    <p className="text-foreground/60 mt-4 inline-flex items-center gap-2 text-xs">
                      <span className="inline-flex h-3.5 w-3.5 overflow-hidden rounded-[2px]">
                        <svg viewBox="0 0 16 16" className="h-full w-full" aria-hidden="true">
                          <rect x="0" y="0" width="7" height="7" fill="#f25022" />
                          <rect x="9" y="0" width="7" height="7" fill="#7fba00" />
                          <rect x="0" y="9" width="7" height="7" fill="#00a4ef" />
                          <rect x="9" y="9" width="7" height="7" fill="#ffb900" />
                        </svg>
                      </span>
                      Built for the Microsoft AI Dev Days Hackathon 2026.
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-foreground/60">
                    <p>
                      Languages:{" "}
                      {activeCopy.languages.map((language, index) => (
                        <React.Fragment key={language}>
                          {index > 0 ? ", " : null}
                          {index === 0 ? (
                            <TextShimmer
                              duration={1.05}
                              repeatDelay={3.2}
                              spread={1.75}
                              className="inline-block font-semibold [--base-color:rgba(255,255,255,0.42)] [--base-gradient-color:rgba(255,255,255,0.62)]"
                            >
                              {language}
                            </TextShimmer>
                          ) : (
                            <span>{language}</span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                    {activeItem.metadata.archived ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Lock aria-hidden="true" className="size-3" /> Archived
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-2.5">
                    {activeItem.metadata.livePreviewUrl ? (
                      <a
                        href={activeItem.metadata.livePreviewUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="bg-foreground text-background flex h-9 items-center gap-2 rounded-xl px-3 text-sm"
                      >
                        {activeItem.metadata.livePreviewLabel ?? "Live Preview"} <CircleArrowOutUpRight className="size-3.5" />
                      </a>
                    ) : null}
                    {getRepoSourceAction(activeItem.metadata) === "private" ? (
                      <span
                        onClick={(event) => event.stopPropagation()}
                        className="bg-background flex h-9 items-center gap-2 rounded-xl px-3 text-sm font-medium opacity-80"
                      >
                        Closed Source <Lock className="size-3.5" />
                      </span>
                    ) : getRepoSourceAction(activeItem.metadata) === "source" ? (
                      <a
                        href={activeItem.metadata.sourceUrl ?? undefined}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="bg-background flex h-9 items-center gap-2 rounded-xl px-3 text-sm font-medium"
                      >
                        See Source Code <BookOpen className="size-3.5" />
                      </a>
                    ) : null}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </dialog>
        ) : null}
      </>
      <dialog
        ref={archiveNoticeRef}
        aria-labelledby="archive-notice-title"
        aria-describedby="archive-notice-description"
        className="archive-notice fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[calc(100dvh_-_2rem)] overflow-y-auto border border-foreground/20 bg-[#121212] p-6 text-foreground backdrop:bg-black/70 sm:p-8"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const box = event.currentTarget.getBoundingClientRect();
            if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
              event.currentTarget.close();
            }
          }
        }}
      >
        <button type="button" aria-label="Close archive message" onClick={() => archiveNoticeRef.current?.close()} className="absolute right-2 top-2 flex size-11 items-center justify-center text-foreground/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground">
          <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
        </button>
        <h2 id="archive-notice-title" className="font-cal-sans pr-8 text-2xl">Archived projects</h2>
        <div id="archive-notice-description" className="mt-5 space-y-3 text-sm leading-relaxed text-foreground/70">
          <p>I archive projects that are unmaintained, no longer work, were low effort, or that I simply prefer not to feature.</p>
          <p>There are still some cool ones in here. Feel free to give them a try!</p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-foreground/20 pt-4 text-sm">
          <button type="button" onClick={() => {
            setShowArchived(true);
            if (currentItems[0]) setHoveredIndexImmediately(currentItems[0].index);
            archiveNoticeRef.current?.close();
          }} className="flex min-h-11 items-center gap-2 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
            Explore archived projects <ChevronDown aria-hidden="true" className="size-4" />
          </button>
          <button type="button" onClick={() => archiveNoticeRef.current?.close()} className="min-h-11 text-foreground/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">Cancel</button>
        </div>
      </dialog>
    </div>
  );
};

export default Skiper80;
