import Image from "next/image";
import React, { PropsWithChildren } from "react";
import type { ReactElement } from "react";

function AuthLayout({ children }: PropsWithChildren): ReactElement {
  return (
    <div className="w-full h-screen flex flex-col lg:flex-row">
      <div
        className="w-full h-[50dvh] md:h-screen relative flex flex-col justify-between p-6 py-16 md:p-16 bg-[url('/asset/pattern/background-pattern.png')] bg-repeat bg-auto"
        aria-label="Auth Background"
      >
        <Image
          src="/asset/image/grego-logo.svg"
          alt="Grego Logo"
          width={75}
          height={22}
        />

        <div className="hidden md:flex flex-col">
          <h2 className="max-w-[470.88px] text-white text-5xl font-bold leading-tight">
            Cut Code Review Time & Bugs in Half. Instantly
          </h2>
          <p className="text-gray-300 text-sm">
            Supercharge your team to ship faster with the most advanced AI code
            reviews.
          </p>
        </div>
      </div>

      <div
        className={`w-full lg:w-[612px] h-full md:min-h-screen bg-card flex flex-col items-center justify-center`}
      >
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;
