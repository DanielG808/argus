import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-300">
      <div className="flex items-center gap-x-12">
        <Image
          src="/argus-purple-logo.png"
          alt="Argus purple logo"
          width={140}
          height={140}
          priority
        />

        <Image
          src="/argus-wordmark-purple.png"
          alt="Argus purple logo"
          width={500}
          height={140}
          priority
        />

        <Image
          src="/argus-black-logo.png"
          alt="Argus black logo"
          width={140}
          height={140}
          priority
        />

        <Image
          src="/argus-wordmark-black.png"
          alt="Argus black logo"
          width={500}
          height={140}
          priority
        />

        <Image
          src="/argus-wordmark-white.png"
          alt="Argus black logo"
          width={500}
          height={140}
          priority
        />
      </div>
    </main>
  );
}
