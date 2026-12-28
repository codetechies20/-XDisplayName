# Full Name Display

A minimal React form that displays a user's full name after both required name
fields are submitted.

## Run locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`, matching the Crio assessment URL.

## Implementation and logic

- The page uses a semantic `<form>`, two controlled text `<input>` fields, and
  a `<button type="submit">`.
- Both inputs use the native `required` constraint, so the browser blocks an
  empty submission. The submit handler also checks trimmed values before
  displaying a result.
- Valid submissions prevent a page reload and render `Full Name: First Last`
  in a `<div>` immediately after the form.
- Editing either input clears the previous result so it cannot become stale.
- Minimal global styling preserves the plain browser-native appearance shown
  in the reference image.

## Validation

Run `npm run lint` and `npm run build`. The Crio assessment can be run with
`./run_assessment.sh` when the assessment script and its `assessment` folder
are available in the project.

After deployment, create `submit.txt` in this project folder with only the
deployed URL on its single line, then run the provided assessment script.
