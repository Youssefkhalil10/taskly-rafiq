"use client";
import { useEffect, useRef, useState } from "react";
import { getProjects } from "../logic/getProjects";
import ErrorPage from "../molecules/ErrorPage";
import LoadingProjects from "../molecules/LoadingProjects";
import ProjectsEmpty from "../molecules/ProjectsEmpty";
import ProjectHeader from "../organisms/ProjectHeader";
import ProjectList from "../organisms/ProjectList";
import { Project } from "../types/project";
import { useRouter, useSearchParams } from "next/navigation";

export default function Content() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const observerRef = useRef<HTMLDivElement>(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [mobileOffset, setMobileOffset] = useState(10);
  const [hasMore, setHasMore] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page") || 1);
  const limit = 10;
  const offset = (currentPage - 1) * limit;
  const totalPage = Math.ceil(total / limit);

  useEffect(() => {
    let isActive = true;
    async function loadProjects() {
      setError(false);
      setIsLoading(true);

      const fetchOffset = isMobile ? 0 : offset;

      try {
        const data = await getProjects(limit, fetchOffset);
        if (isActive) {
          setProjects(data.projects);
          setTotal(data.total);

          setMobileOffset(offset + data.projects.length);
          setHasMore(offset + data.projects.length < data.total);
        }
      } catch {
        if (isActive) {
          setError(true);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }
    loadProjects();
    return () => {
      isActive = false;
    };
  }, [retryCount, offset, isMobile]);
  useEffect(() => {
    if (!searchParams.has("page")) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", "1");
      router.replace(`/project?${params.toString()}`);
    }
  }, [router, searchParams]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];

      if (entry.isIntersecting && !isFetchingMore && hasMore && !isLoading) {
        async function loadMoreProjects() {
          setIsFetchingMore(true);

          try {
            const data = await getProjects(limit, mobileOffset);

            setProjects((prev) => [...prev, ...data.projects]);

            setMobileOffset((prev) => prev + data.projects.length);

            setHasMore(mobileOffset + data.projects.length < data.total);
          } catch {
            setError(true);
          } finally {
            setIsFetchingMore(false);
          }
        }

        loadMoreProjects();
      }
    });
    const currentElement = observerRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }
    return () => {
      observer.disconnect();
    };
  }, [isFetchingMore, isLoading, hasMore, mobileOffset]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");

    function handleScreenChange() {
      setIsMobile(mediaQuery.matches);
    }

    handleScreenChange();

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener("change", handleScreenChange);
    };
  }, []);
  function handleRetry() {
    setError(false);
    setIsLoading(true);
    setRetryCount((prev) => prev + 1);
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      {isLoading ? (
        <>
          <ProjectHeader isLoading={isLoading} />
          <LoadingProjects />
        </>
      ) : error ? (
        <ErrorPage onRetry={handleRetry} />
      ) : projects.length === 0 ? (
        <ProjectsEmpty />
      ) : (
        <>
          <ProjectHeader isLoading={isLoading} />

          <ProjectList
            projects={projects}
            totalPage={totalPage}
            currentPage={currentPage}
            observerRef={observerRef}
            isFetchingMore={isFetchingMore}
          />
        </>
      )}
    </div>
  );
}
