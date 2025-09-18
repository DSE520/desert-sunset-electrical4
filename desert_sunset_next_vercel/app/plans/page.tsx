
export default function PlansPage(){
  return (
    <section className="grid gap-6">
      <h1 className="text-2xl font-bold">Subscription Plans</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold">Essential — $20/mo</h3>
          <ul className="text-sm mt-2 list-disc pl-5 space-y-1">
            <li>Priority scheduling</li>
            <li>Annual safety inspection</li>
            <li>5% off standard rates</li>
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold">Power Plus — $40/mo</h3>
          <ul className="text-sm mt-2 list-disc pl-5 space-y-1">
            <li>Everything in Essential</li>
            <li>Load testing & panel labeling cleanup</li>
            <li>10% off standard rates</li>
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold">Elite — $60/mo</h3>
          <ul className="text-sm mt-2 list-disc pl-5 space-y-1">
            <li>24/7 dispatch access</li>
            <li>Infrared scan (as needed)</li>
            <li>Extended warranty support</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
