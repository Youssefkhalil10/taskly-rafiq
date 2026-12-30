"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

import ListHeader from "../organisms/ListHeader";
import EpicsList from "../organisms/EpicsList";
import Pagenation from "../../../projects/molecules/Pagenation";
import { getEpics } from "../logic/getEpics";
import EmptyList from "../molecules/EmptyList";
import ErrorPage from "@/features/projects/molecules/ErrorPage";
import LoadingList from "../molecules/LoadingList";
import LoadingListHeader from "../molecules/LoadingListHeader";
import EpicPopDetails from "../epics-Popup/templates/EpicPopDetails";

export default function Content() {
  const { projectId } = useParams<{ projectId: string }>();
  const searchParams = useSearchParams();
  const observerRef = useRef<HTMLDivElement>(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [mobileOffset, setMobileOffset] = useState(6);
  const [hasMore, setHasMore] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  const limit = 6;
  const currentPage = Number(searchParams.get("page") || 1);
  const offset = (currentPage - 1) * limit;
  const [epics, setEpics] = useState<
    Awaited<ReturnType<typeof getEpics>>["epics"]
  >([]);
  const [total, setTotal] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("title") || "");

  // epicsPopDetails
  const [selectedEpicTitle, setSelectedEpicTitle] = useState<string | null>(
    null,
  );

  const totalPage = Math.ceil(total / limit);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(false);
        const fetchOffset = isMobile ? 0 : offset;
        const [epicsData] = await Promise.all([
          getEpics(projectId, limit, fetchOffset, searchTerm),
        ]);

        setEpics(epicsData.epics);
        setTotal(epicsData.total);

        setMobileOffset(fetchOffset + epicsData.epics.length);
        setHasMore(fetchOffset + epicsData.epics.length < epicsData.total);
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    if (projectId) {
      fetchData();
    }
  }, [projectId, retryCount, offset, isMobile, searchTerm]);

  useEffect(() => {
    if (!searchParams.has("page")) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", "1");
      router.replace(`/project/${projectId}/epics?${params.toString()}`);
    }
  }, [projectId, router, searchParams]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];

      if (entry.isIntersecting && !isFetchingMore && hasMore && !isLoading) {
        async function loadMoreEpics() {
          try {
            setIsFetchingMore(true);

            const epicsData = await getEpics(
              projectId,
              limit,
              mobileOffset,
              searchTerm,
            );

            setEpics((prev) => [...prev, ...epicsData.epics]);

            setMobileOffset((prev) => prev + epicsData.epics.length);

            setHasMore(mobileOffset + epicsData.epics.length < epicsData.total);
          } catch {
            setError(true);
          } finally {
            setIsFetchingMore(false);
          }
        }

        loadMoreEpics();
      }
    });

    const currentElement = observerRef.current;

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      observer.disconnect();
    };
  }, [hasMore, isFetchingMore, isLoading, mobileOffset, projectId, searchTerm]);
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
  function handleSearch(value: string) {
    setSearchTerm(value);
    const trimmedValue = value.trim();

    if (trimmedValue) {
      setSearchTerm(trimmedValue);
    } else {
      setSearchTerm("");
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1");

    if (trimmedValue) {
      params.set("title", trimmedValue);
    } else {
      params.delete("title");
    }

    router.replace(`/project/${projectId}/epics?${params.toString()}`);
  }
  return (
    <div>
      {isLoading && epics.length === 0 && !searchTerm ? (
        <>
          <LoadingListHeader />
          <LoadingList />
        </>
      ) : (
        <>
          <ListHeader searchTerm={searchTerm} setSearchTerm={handleSearch} />

          {isLoading ? (
            <LoadingList />
          ) : error ? (
            <ErrorPage
              title="epics"
              onRetry={() => setRetryCount((prev) => prev + 1)}
            />
          ) : epics.length === 0 && searchTerm ? (
            <p className="text-status-error ml-8">
              No epics found matching your search
            </p>
          ) : epics.length === 0 ? (
            <EmptyList />
          ) : (
            <>
              <EpicsList
                epics={epics}
                observerRef={observerRef}
                isFetchingMore={isFetchingMore}
                setSelectedEpicTitle={setSelectedEpicTitle}
              />
              {selectedEpicTitle && (
                <EpicPopDetails
                  title={selectedEpicTitle}
                  setSelectedEpicTitle={setSelectedEpicTitle}
                />
              )}
            </>
          )}

          <div className="mt-20 mb-5 hidden sm:block">
            <Pagenation
              totalPage={totalPage}
              currentPage={currentPage}
              basePath={`/project/${projectId}/epics`}
            />
          </div>
        </>
      )}
    </div>
  );
}
