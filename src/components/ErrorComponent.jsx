import Link from "next/link";
import React from "react";

function ErrorComponent() {
  return (
    <div className="flex flex-col">
      <h1 className="text-5xl text-center my-20 text-error">
        404 Page not found.
      </h1>
      <Link href="/" className="btn bg-amber-500 w-fit self-center">
        Return to Home
      </Link>
    </div>
  );
}

export default ErrorComponent;
