export default function PinForm({
  action,
  title,
  label,
  button,
  error,
}: {
  action: (formData: FormData) => Promise<void>;
  title: string;
  label: string;
  button: string;
  error?: string;
}) {
  return (
    <form action={action} className="card form pin-form">
      <h2>{title}</h2>
      {error && <p className="alert warn">{error}</p>}
      <label>
        {label}
        <input
          name="pin"
          type="password"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={4}
          required
          autoFocus
          autoComplete="off"
          className="pin-input"
        />
      </label>
      <button className="btn big">{button}</button>
    </form>
  );
}
