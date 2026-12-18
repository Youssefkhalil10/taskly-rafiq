import Error from "@/assets/Error.svg";
type ErrorPageProps = {
  onRetry: () => void;
  title?: string;
};
export default function ErrorPage({ onRetry, title }: ErrorPageProps) {
  return (
    <div className="mt-70 text-center">
      <div className="flex justify-center">{<Error />}</div>
      <div>
        <h4 className="text-primary text-heading-h3 mt-6 mb-2">
          Something went wrong
        </h4>
        <p className="text-palette-001 text-body-large mb-6">
          We&apos;re having trouble retrieving your <br />
          {title ? title : "projects"} right now. Please try <br /> again in a
          moment.
        </p>
      </div>
      <div className="mx-auto w-50">
        <button
          onClick={onRetry}
          className="bg-primary text-label-large w-full rounded-md px-6 py-3 text-white hover:cursor-pointer"
        >
          Retry Connection
        </button>
      </div>
    </div>
  );
}
