# Run-Registration

Frontend prototype of a 10K run registration flow (tickets → participants → review → payment).

## Run it

The JavaScript uses native **ES modules**, which browsers only load over HTTP.
Start a small static server in this folder, then open the URL:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` by double-click shows a banner with this instruction instead.)

## Project layout

```
index.html            # markup only (one <form>, four <section class="screen">)
css/                  # styles split by area, loaded in order from index.html
  base.css            #   design tokens, reset, layout, file-protocol banner
  header.css          #   event header + facts
  stepper.css         #   top progress stepper
  tickets.css         #   main panel + tickets screen
  participant.css     #   participant header, fields, choices
  nationality.css     #   searchable nationality dropdown + email hint
  category.css        #   10K time inputs + Elite/Open category box
  receipt.css         #   receipts + policy note
  review.css          #   review cards, waiver, payment slot
  buttons.css         #   primary/secondary buttons
  responsive.css      #   mobile breakpoint, reduced motion
js/
  config.js           # constants: prices, nationalities, step maps
  helpers.js          # pure functions (no DOM) — testable in Node
  state.js            # single shared state object
  dom.js              # element lookups done once
  ui.js               # error messages, invalid outlines, focus
  pricing.js          # price tier + every receipt line
  category.js         # time parsing + Elite/Open decision
  nationality.js      # dropdown render/open/close
  participant-form.js # form ⇄ participant object sync, email hint
  validation.js       # per-substep field validation
  tickets.js          # ticket count + price refresh
  review.js           # review cards, remove participant
  navigation.js       # showScreen, stepper, participant substeps
  app.js              # entry point: wires DOM events to modules
```

## How it fits together

1. `index.html` loads CSS files, then `<script type="module" src="js/app.js">`.
2. Each module `import`s only what it needs, so the dependency graph is visible at the top of each file.
3. `state.js` owns the data (`state.participants[]`, current screen/substep). Everything else reads/writes `state`.
4. `app.js` attaches event listeners; feature modules contain logic.
5. The final submit writes all participants into hidden inputs (`serializeParticipants`) and posts the form normally.

## Manual test checklist

- Tickets: +/− change count and total (max 10), Continue → Participants.
- Participant: name empty disables Continue; each substep validates; time `42:29` = ELITE MEN, `42:30` = OPEN MEN.
- Review: Edit returns to participant, Back from edit returns to Review; trash removes a participant.
- Review: waiver must be checked to reach Payment.
- Stepper: completed steps can be clicked to jump back.
