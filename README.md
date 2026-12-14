# Suvronil Chatterjee: resume website

My resume as an interactive web page. Instead of only listing projects, it lets you try a small piece of most of them.

**Live site: https://suvronil-chatterjee.vercel.app**

[![Opening of the site, with my name and three hackathon placings on yellow](docs/opening.png)](https://suvronil-chatterjee.vercel.app)

## What you can try

| Project | On the page | Code |
|---|---|---|
| NetCoop AI | Enlarge the dashboard and read a diagnosis with its cited evidence | [netcoop-ai](https://github.com/suvronilchatterjee7-create/netcoop-ai) |
| Ledger Lens | Switch 515 dots between irregularities found, missed and look-alikes | [ledger-lens](https://github.com/suvronilchatterjee7-create/ledger-lens) |
| Intent | Type a made-up PAN, Aadhaar, card, UPI ID or email and see it hidden | [intent](https://github.com/suvronilchatterjee7-create/intent) |
| RescueSwarm pose dataset | Pick a person in an aerial frame to see their keypoints, outline and posture | [NIDAR](https://github.com/suvronilchatterjee7-create/NIDAR) |
| RescueSwarm video link and simulator | Read what the simulation showed | [Nidar-video-transmission](https://github.com/suvronilchatterjee7-create/Nidar-video-transmission) |
| Highway traffic and emissions | Compare speed, vehicles and CO2 at three congestion levels | [Higway-Emission_DataDrift_JU](https://github.com/suvronilchatterjee7-create/Higway-Emission_DataDrift_JU) |
| F1 finishing positions | Filter the model's ten most important features | [f1-race-prediction-](https://github.com/suvronilchatterjee7-create/f1-race-prediction-) |
| URL shortener | Turn a database ID into its base 62 short code | [System-Design](https://github.com/suvronilchatterjee7-create/System-Design) |

Picking a skill on the page shows the projects that use it.

![The RescueSwarm section, with two annotated people in an aerial frame](docs/projects.png)

## Run it on your computer

There is nothing to install or build. You only need Python 3 to serve the files.

```bash
git clone https://github.com/suvronilchatterjee7-create/Resume.git
cd Resume
python -m http.server 8090 --bind 127.0.0.1
```

Then open http://localhost:8090. On Windows, double-clicking `start.bat` does the same and opens the browser for you.

## How it is built

The site is plain HTML, CSS and JavaScript, with no framework and no libraries.

| File | What it holds |
|---|---|
| `index.html` | All the text and the page structure |
| `style.css` | Colours, type, layout and the opening animation |
| `script.js` | Parallax and every interactive part |
| `assets/` | Project screenshots and the pose dataset frame |
| `docs/` | Screenshots for this README |
| `start.bat` | Runs the site locally on Windows |

- **Motion:** the opening stays in place while the page slides over it, and screenshots shift inside their frames. All of it turns off for visitors who prefer reduced motion.
- **Privacy:** the Intent demo checks text in the browser and sends nothing.
- **Font:** Schibsted Grotesk loads from Google Fonts. Arial is used if it can't load.

## Where the numbers come from

- **Project results** come from each project's own README and my resume.
- **Ledger Lens and NetCoop AI** figures were measured on synthetic data.
- **Highway averages** were worked out from the project's Excel file after removing 108 duplicate rows.
- **F1 importances** are read from the ExtraTrees chart in that repository.
- **The pose frame** is a synthetic image from the dataset, shown with its own annotations.

## Publishing changes

Vercel is connected to this repository. A push to `main` updates the live site.

## Contact

I'm looking for a data analyst or ML internship in Kolkata, on-site or hybrid.

- Email: [suvronil.chatterjee7@gmail.com](mailto:suvronil.chatterjee7@gmail.com)
- LinkedIn: [suvronil-chatterjee](https://www.linkedin.com/in/suvronil-chatterjee-61652830a)
- GitHub: [suvronilchatterjee7-create](https://github.com/suvronilchatterjee7-create)
