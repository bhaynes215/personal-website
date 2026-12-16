const days = [
  { name: 'Busy morning', am: 'Busy', pm: 'Workout' },
  { name: 'Busy evening', am: 'Workout', pm: 'Busy' },
];

export function Schedule() {
  return <fieldset className="schedule">
    <legend>Try a sample day</legend>
    <p>Choose when you’re busy to see where a workout fits.</p>
    <div className="switch">
      {days.map((day, index) =>
        <label key={day.name}>
          <input type="radio" name="schedule" defaultChecked={index === 0} />
          {day.name}
        </label>)}
    </div>
    <div aria-live="polite">
      {days.map(day => <dl key={day.name}>
        <div><dt>7 AM</dt><dd>{day.am}</dd></div>
        <div><dt>6 PM</dt><dd>{day.pm}</dd></div>
      </dl>)}
    </div>
    <small>Illustrative schedule. Durra’s actual interface and scheduling logic may differ.</small>
  </fieldset>;
}
