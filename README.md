# Wedding invitation: Anisha Gupta weds Ritik Gupta

**Client project.** A one-page digital wedding invitation, designed and built for a client by Aditya R Gupta. Plain HTML, CSS and JavaScript, no build step and no dependencies.

Live: https://adityaraj8118.github.io/wedding-invitation/

## Features

- Doors that open into the invitation
- Live countdown to the wedding day
- Engagement, Mehndi, Haldi and Wedding, each with its own look, time and calendar link, plus a map link where the venue is set
- Two threads, one for each person, that tie into a knot at the wedding
- WhatsApp reply button
- Personal greeting for each guest
- Visit counter
- Works on phones, tablets and laptops

## Edit the details

Everything a guest reads about the events is in `js/config.js`: dates, times, venues, map links, RSVP number and music. Leave a value empty to hide it.

To greet a guest by name, add `?to=` to the link:

    https://adityaraj8118.github.io/wedding-invitation/?to=Rahul

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Page structure and drawings |
| `css/style.css` | Colours, type and layout |
| `js/config.js` | Invitation details |
| `js/main.js` | Doors, countdown, events, threads |
| `assets/photos/` | Photos (replace a file, keep its name) |
| `assets/sarthiitech.png` | Company logo in the footer |
| `assets/share.jpg` | Preview image shown in WhatsApp |

After changing a file in `css/` or `js/`, raise the `?v=` number for it in `index.html`, so phones load the new copy instead of a saved one.

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000

## Publish

Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Client and usage

This website was made for a client. The names, photos and contact details belong to the couple. Please do not copy or reuse them.

## Contact

Designed and developed by **Aditya R Gupta**, SarthiiTECH Solutions

- WhatsApp: [+91 98525 92510](https://wa.me/919852592510)
- Email: adityarajgupta0807@gmail.com
