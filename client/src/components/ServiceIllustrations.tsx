import { Branches, Cabinet, Terminal } from "@lucasmarkes/hairline/react";

export function ServiceIllustration({ id }: { id: string }) {
  return (
    <div className="relative flex h-[176px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#EEF5FF] px-4 py-2 dark:bg-[#162338]">
      {id === "cicd" ? (
        <Branches
          play
          intensity={0.65}
          theme="auto"
          className="h-full w-full max-w-[220px]"
          aria-hidden="true"
        />
      ) : id === "cloud-iac" ? (
        <Cabinet
          play
          intensity={0.65}
          theme="auto"
          className="h-full w-full max-w-[220px]"
          aria-hidden="true"
        />
      ) : (
        <Terminal
          play
          intensity={0.65}
          theme="auto"
          className="h-full w-full max-w-[220px]"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
