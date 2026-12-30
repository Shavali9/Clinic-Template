# Clinic Template

Clinic website designs by LinQMD. Plain HTML, CSS and JavaScript, no build step.

- `builder/`: website builder with 10 templates and section designs
- `html/`: the original single clinic template

## Run

    python3 -m http.server 8090 --bind 127.0.0.1 --directory builder

Open http://127.0.0.1:8090

## Notes

- "Bring your own design" takes a pasted HTML/CSS/JS page. It runs in a sandboxed frame.
- "Build from scratch" opens a blank page to fill by drag and drop.
- Sites are saved in the browser. Use Export / Import to move them.
- Publish downloads one HTML file. It does not host the site.
- Contact and newsletter forms are not connected to a backend.
