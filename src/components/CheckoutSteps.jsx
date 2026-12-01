import './OrderSummary.css';

const STEPS = ['Details', 'Payment', 'Confirmation'];

export default function CheckoutSteps({ current }) {
  return (
    <ol className="steps" aria-label="Checkout progress">
      {STEPS.map((label, i) => (
        <li key={label} aria-current={i === current ? 'step' : undefined}>
          {i + 1} {label}
        </li>
      ))}
    </ol>
  );
}
