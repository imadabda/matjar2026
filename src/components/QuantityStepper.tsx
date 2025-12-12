import './QuantityStepper.css';

export default function QuantityStepper({
  value,
  min = 1,
  onChange
}: {
  value: number;
  min?: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="qtyStepper" aria-label="כמות">
      <button
        type="button"
        className="qtyBtn"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="הפחת כמות"
      >
        −
      </button>
      <div className="qtyValue" aria-label={`כמות נוכחית ${value}`}
      >
        {value}
      </div>
      <button
        type="button"
        className="qtyBtn"
        onClick={() => onChange(value + 1)}
        aria-label="הגדל כמות"
      >
        +
      </button>
    </div>
  );
}
