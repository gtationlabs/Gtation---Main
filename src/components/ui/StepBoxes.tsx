export function StepBoxes({ steps }: { steps: { number: string; title: string; text: string }[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {steps.map((step) => (
        <li key={step.number} className="rounded-sm bg-surface p-[30px]">
          <span
            aria-hidden
            className="font-heading text-[40px] leading-none font-semibold text-theme-strong"
          >
            {step.number}.
          </span>
          <h4 className="mt-4 mb-2 text-xl">{step.title}</h4>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
