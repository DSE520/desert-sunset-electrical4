
import { site } from "@/site.config";

export default function ContactPage(){
  return (
    <section className="card p-6">
      <h1 className="text-2xl font-bold">Contact</h1>
      <p className="mt-2 text-neutral-700">We’re ready to help.</p>
      <div className="mt-4 text-sm space-y-1">
        <div>Phone: <a className="underline" href="tel:+15203495277">{site.phone}</a></div>
        <div>Email: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></div>
        <div>License: {site.roc}</div>
        <div>Insurance: {site.insurance}</div>
      </div>
    </section>
  );
}
