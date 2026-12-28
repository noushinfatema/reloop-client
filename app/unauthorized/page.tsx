import Link from "next/link";
export default function UnauthorizedPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-6xl font-extrabold text-[#C0502A]">403</p>
      <h1 className="mt-3 text-2xl font-bold">Unauthorized Access</h1>
      <p className="mt-2 text-[#2B211C]/65">You don&apos;t have permission to view this area. Your role doesn&apos;t grant access — this is enforced by the server as well.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-[#C0502A] px-5 py-2.5 font-semibold text-white hover:bg-[#9E3F1E]">Go Home</Link>
    </div>
  );
}
