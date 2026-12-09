import { Suspense } from "react";
import { RegisterOrganizations } from "../organizations/RegisterOrganizations";

const Page = () => {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-sky-600" />

              <p className="text-sm text-slate-600 dark:text-slate-400">
                Loading registration form...
              </p>
            </div>
          </div>
        }
      >
        <RegisterOrganizations />
      </Suspense>
    </main>
  );
};

export default Page;