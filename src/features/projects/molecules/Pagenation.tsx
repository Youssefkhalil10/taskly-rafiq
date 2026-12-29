"use client";
import Collapse from "@/assets/collaspe.svg";
import Next from "@/assets/Next.svg";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
type PaginationProps = {
  totalPage: number;
  currentPage: number;
  basePath: string;
};
export default function Pagination({
  totalPage,
  currentPage,
  basePath,
}: PaginationProps) {
  const searchParams = useSearchParams();
  const page = 1;

  const prevParams = new URLSearchParams(searchParams.toString());
  prevParams.set("page", `${currentPage - 1}`);
  const pref = `${basePath}?${prevParams.toString()}`;

  const nextParams = new URLSearchParams(searchParams.toString());
  nextParams.set("page", `${currentPage + 1}`);
  const next = `${basePath}?${nextParams.toString()}`;

  const params = new URLSearchParams(searchParams.toString());
  params.set("page", `${page}`);
  const href = `${basePath}?${params.toString()}`;

  const lastPageParams = new URLSearchParams(searchParams.toString());
  lastPageParams.set("page", `${totalPage}`);
  const lastPageHref = `${basePath}?${lastPageParams.toString()}`;
  if (totalPage <= 1) {
    return null;
  }

  return (
    <div className="text-palette-001 text-label-large mr-3 flex items-center justify-end gap-2">
      {/* back */}
      {currentPage <= 1 ? (
        <button
          disabled
          className={`flex size-8 items-center justify-center hover:cursor-pointer disabled:cursor-not-allowed`}
        >
          <Collapse width={18} height={18} />
        </button>
      ) : (
        <Link
          href={pref}
          className={`flex size-8 items-center justify-center hover:cursor-pointer`}
        >
          <Collapse width={18} height={18} />
        </Link>
      )}

      {/* CASE---> totalPage <= 5  */}
      {totalPage <= 5 ? (
        <>
          {Array.from({ length: totalPage }).map((_, index) => {
            const page = index + 1;
            const params = new URLSearchParams(searchParams.toString());
            params.set("page", `${page}`);
            const href = `${basePath}?${params.toString()}`;
            return (
              <Link
                href={href}
                key={page}
                className={`border-palette-006-30 ${
                  currentPage === page ? "bg-primary text-background" : ""
                } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
              >
                {page}
              </Link>
            );
          })}
        </>
      ) : currentPage <= 3 ? (
        <>
          <Link
            href={href}

            className={`border-palette-006-30 ${
              currentPage === page ? "bg-primary text-background" : ""
            } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
          >
            {page}
          </Link>

          {Array.from({ length: Math.min(2, totalPage - 1) }).map(
            (_, index) => {
              const page = index + 2;
              const params = new URLSearchParams(searchParams.toString());
              params.set("page", `${page}`);
              const href = `${basePath}?${params.toString()}`;
              return (
                <Link
                  href={href}
                  key={page}
                  className={`border-palette-006-30 ${
                    currentPage === page ? "bg-primary text-background" : ""
                  } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
                >
                  {page}
                </Link>
              );
            },
          )}

          {totalPage > 3 && (
            <>
              <span
                className={`border-palette-006-30 } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
              >
                ...
              </span>
              <Link
                href={lastPageHref}
                className={`border-palette-006-30 ${
                  currentPage === totalPage ? "bg-primary text-background" : ""
                } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
              >
                {totalPage}
              </Link>
            </>
          )}
        </>
      ) : currentPage < totalPage - 2 ? (
        <>
          <Link
            href={href}

            className={`border-palette-006-30 ${
              currentPage === page ? "bg-primary text-background" : ""
            } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
          >
            {page}
          </Link>
          <span
            className={`border-palette-006-30 } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
          >
            ...
          </span>
          {Array.from({ length: 3 }).map((_, index) => {
            const page = currentPage + index - 1;
            const params = new URLSearchParams(searchParams.toString());
            params.set("page", `${page}`);
            const href = `${basePath}?${params.toString()}`;
            return (
              <Link
                href={href}
                key={page}
                className={`border-palette-006-30 ${
                  currentPage === page ? "bg-primary text-background" : ""
                } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
              >
                {page}
              </Link>
            );
          })}
          {totalPage === currentPage + 2 || totalPage === currentPage + 1 ? (
            <Link
              href={lastPageHref}
              className={`border-palette-006-30 ${
                currentPage === totalPage ? "bg-primary text-background" : ""
              } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
            >
              {totalPage}
            </Link>
          ) : (
            <>
              <span
                className={`border-palette-006-30 } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
              >
                ...
              </span>
              <Link
                href={lastPageHref}
                className={`border-palette-006-30 ${
                  currentPage === totalPage ? "bg-primary text-background" : ""
                } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
              >
                {totalPage}
              </Link>
            </>
          )}
        </>
      ) : currentPage >= totalPage - 2 ? (
        <>
          <Link
            href={href}

            className={`border-palette-006-30 ${
              currentPage === page ? "bg-primary text-background" : ""
            } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
          >
            {page}
          </Link>
          <span
            className={`border-palette-006-30 } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
          >
            ...
          </span>
          {Array.from({ length: 3 }).map((_, index) => {
            const page = totalPage - 2 + index;
            const params = new URLSearchParams(searchParams.toString());
            params.set("page", `${page}`);
            const href = `${basePath}?${params.toString()}`;
            return (
              <Link
                href={href}
                key={page}
                className={`border-palette-006-30 ${
                  currentPage === page ? "bg-primary text-background" : ""
                } flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px] hover:cursor-pointer`}
              >
                {page}
              </Link>
            );
          })}
        </>
      ) : null}

      {/* next */}
      {currentPage >= totalPage ? (
        <button
          disabled
          className={`border-palette-006-30 flex size-8 items-center justify-center hover:cursor-pointer disabled:cursor-not-allowed`}
        >
          <Next width={18} height={18} />
        </button>
      ) : (
        <Link
          href={next}
          className={`border-palette-006-30 flex size-8 items-center justify-center hover:cursor-pointer`}
        >
          <Next width={18} height={18} />
        </Link>
      )}
    </div>
  );
}
