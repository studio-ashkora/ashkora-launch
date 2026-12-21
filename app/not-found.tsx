import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap section !pt-14">
      <div className="max-w-[720px] rounded-[14px] border border-[#262a33] bg-[#0d0f13] p-5 font-mono text-[13px] leading-[1.8] text-[#f2f1ec] sm:p-6">
        <p><span className="text-[#9fe8ff]">router.resolve</span> <span className="text-[#a3a6ae]">{"{ path: <this page> }"}</span></p>
        <p className="text-[#ffb454]">→ refused: no page at this address</p>
        <p className="text-[#a3a6ae]">nothing was changed · nothing to approve</p>
      </div>
      <h1 className="display h-lg mt-10 max-w-[16ch]">This page isn’t in the plan.</h1>
      <p className="lede mt-4">The address may be mistyped or the page may have moved. Start from one of these, or press Ctrl K to search.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Go to the launch page</Link>
        <Link href="/docs" className="btn btn-ghost">Read the docs</Link>
        <Link href="/request-access" className="btn btn-ghost">Request access</Link>
      </div>
    </div>
  );
}
