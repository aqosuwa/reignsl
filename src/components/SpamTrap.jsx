// A field people never see. Automated spam fills it in, and the message is then dropped.
export default function SpamTrap() {
  return (
    <div className="spam-trap" aria-hidden="true">
      <label>Leave this empty<input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" /></label>
    </div>
  )
}
