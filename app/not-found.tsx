import Link from "next/link";

export default function NotFound() {
  return (
    <div className="panel mx-auto max-w-xl p-8 text-center">
      <p className="eyebrow">Not Found</p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950">
        This meeting does not exist in the demo data.
      </h1>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Use the meetings list to open one of the mocked examples.
      </p>
      <Link
        href="/meetings"
        className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white"
      >
        View meetings
      </Link>
    </div>
  );
}
