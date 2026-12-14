// Contact fields shared by the intake hand-off forms. Saved to Netlify, then pre-filled in JotForm.
export default function IntakeContactFields() {
  return (
    <fieldset className="intake-contact">
      <legend>Your Contact Information</legend>
      <p>We save this so our team can follow up, and pre-fill it on the secure intake form.</p>
      <div className="field-row">
        <label>First name<input name="first-name" autoComplete="given-name" required /></label>
        <label>Last name<input name="last-name" autoComplete="family-name" required /></label>
      </div>
      <div className="field-row">
        <label>Phone<input type="tel" name="phone" autoComplete="tel" required /></label>
        <label>Email<input type="email" name="email" autoComplete="email" required /></label>
      </div>
      <label className="checkbox"><input type="checkbox" name="consent" value="yes" required /> <span>I agree to be contacted by StoneOak by phone, text, or email about my request.</span></label>
    </fieldset>
  );
}
