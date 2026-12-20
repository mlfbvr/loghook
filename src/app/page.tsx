import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="w-full flex justify-around flex-col items-center md:flex-row md:justify-between md:items-start max-w-6xl mx-auto">
        <div className="logo">
          <Image
            src="/loghook_logo.svg"
            alt="LogHook Logo"
            width={1264}
            height={842}
          />
        </div>
        <main className="p-4 max-w-2xl flex flex-col justify-center">
          <h1 className="text-2xl font-bold">Welcome to LogHook!</h1>
          <p className="mt-4">
            This is the home page of the application. You can navigate to the
            Catches page or create a new catch using the links in the header.
          </p>
          <p className="mt-4">
            To continue, please use the navigation links above to explore the
            application, or click below to login or register if you haven't done
            so already.
          </p>
          <div className="mt-6 flex flex-col gap-4">
            <Link
              href="/login"
              className="px-6 py-4 rounded-4xl border-2 border-blue-600 text-blue-600 rounded hover:bg-blue-200 text-center text-2xl"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-6 py-4 rounded-4xl border-2 border-green-600 text-green-600 rounded hover:bg-green-200 text-center text-2xl"
            >
              Register
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
