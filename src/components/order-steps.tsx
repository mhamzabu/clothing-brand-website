/** The three steps of ordering, set on whatever colour band holds them. */
export function OrderSteps({ jacketName, className = "" }: { jacketName?: string; className?: string }) {
  const steps = [
    {
      title: "Message us",
      text: jacketName
        ? `Tap Order on WhatsApp. ${jacketName} is already named; add your size and send.`
        : "Send the jacket name and your size on WhatsApp or Instagram.",
    },
    { title: "We confirm", text: "We reply with the price, the sizes we have and delivery to your city." },
    { title: "It ships", text: "Once you agree, we dispatch your jacket from Lahore." },
  ];
  return (
    <ol className={`grid gap-8 border-t border-current/20 pt-8 sm:grid-cols-3 ${className}`}>
      {steps.map((s, i) => (
        <li key={s.title}>
          <p className="display text-2xl">
            <span className="mr-3 tabular-nums opacity-60">{i + 1}</span>
            {s.title}
          </p>
          <p className="mt-2 max-w-xs opacity-80">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
