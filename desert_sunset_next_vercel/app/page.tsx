
import { site } from "@/site.config";
import Link from "next/link";

export default function HomePage(){
  return (
    <section className="grid gap-6">
      <div className="card p-6">
        <h1 className="text-3xl font-bold">Desert Sunset Electrical</h1>
        <p className="text-neutral-600 mt-2">{site.tagline}</p>
        <ul className="mt-4 text-sm list-disc pl-6 space-y-1">
          <li>Panel upgrades, service repairs, and safety inspections</li>
          <li>Residential lighting: recessed, under-cabinet, fans, LEDs</li>
          <li>Generators, pool equipment, and outdoor power</li>
        </ul>
        <div className="mt-4 flex gap-3">
          <Link href="/plans" className="px-4 py-2 rounded bg-orange-500 text-white">View Plans</Link>
          <Link href="/gallery" className="px-4 py-2 rounded bg-neutral-900 text-white">View Gallery</Link>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold">Licensed & Insured</h3>
          <p className="text-sm text-neutral-600 mt-1">ROC #329664 · State Farm</p>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold">Fast Scheduling</h3>
          <p className="text-sm text-neutral-600 mt-1">Priority service for subscribers.</p>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold">Quality Work</h3>
          <p className="text-sm text-neutral-600 mt-1">Clean installs and thorough labeling.</p>
        </div>
      </div>
    </section>
  );
}
