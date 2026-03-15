import Image from "next/image";

export default function HelloWorld({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-5xl font-bold text-center">Hello {name}</h1>
      <Image
        src="/android-chrome-192x192.svg"
        alt="Android chrome icon"
        width={192}
        height={192}
        priority
      />
    </div>
  );
}
