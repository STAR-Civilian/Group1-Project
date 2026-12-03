# STAR Civilian
**Live site:** https://100-57-237-178.sslip.io
**Repo:** https://github.com/STAR-Civilian/Group1-Project



## The problem
Veterans leaving the military often struggle to explain their experience in civilian terms. Military job titles (MOS codes/rates), acronyms, and duties don't map clearly to civilian roles, so strong candidates get overlooked.

Behavioral interviews make it harder: hiring managers expect STAR-method answers (Situation, Task, Action, Result), and many vets don't know how to turn their service into those stories.



## Our solution
STAR Civilian helps veterans translate their military experience into civilian resumes and interview answers, in 4 steps:

1. **Experience:** add your work history, military and civilian, one position at a time (duties + achievements), plus education, training, certifications, and awards. School names autocomplete from the U.S. Department of Education's College Scorecard.
2. **Target Careers:** search civilian careers that match your military job, or any career you're interested in (powered by O*NET). Save the ones you want, with job descriptions, salary, and outlook. Click **How do I fit?** for an AI summary of which of your skills transfer and where the gaps are.
3. **Resume:** generate a civilian-language resume for one of your target careers (powered by Claude). Edit it, choose what to show (summary, skills, full or shortened older positions), add your contact info and links, and print or save it as a PDF.
4. **STAR Answers:** get example answers to behavioral interview questions, built from your resume, each with a coaching tip. Edit them, or write your own story and have it reshaped into STAR format.

A **dashboard** and a **progress timeline** at the top of every page show what's complete and what to do next. Everything is saved, so you never re-enter your history. Forgot your password? Reset it from a link sent by email.

⚠️ STAR Civilian is an independent capstone prototype. It is not affiliated with or endorsed by the U.S. Department of Veterans Affairs or the Department of Defense. AI-generated answers are examples to edit, not scripts to memorize.



## MVP
**Must have**
- [✅] Sign up / log in
- [✅] Military job (MOS) lookup
- [✅] O*NET integration (civilian careers)
- [✅] LLM: translate experience into a civilian resume and STAR-method interview answers
- [✅] Search form (branch, military job, civilian career interests)

**Should have**
- [✅] Career-change path (vets targeting careers outside their military field)
- [✅] Dashboard + progress timeline
- [✅] Password reset by email
- [✅] "How do I fit?" job-fit summary

**Could have**
- [ ] Local job listings
- [ ] Resume upload + text extraction *(moved out of the MVP)*
- [ ] Joint Services Transcript (JST) import

**Won't have (this version)**
- Mock interviews/live AI voice chat
- Suggested document checklist



## Team
  Name         |   Features owned (end-to-end)                                         |   GitHub
---------------|-----------------------------------------------------------------------|----------------------
Alana Karp     |   Group lead · jobs app, O*NET API · UX                               |   @Karp-636
Liz Burk       |   accounts app (auth, profile, password reset), config · UX           |   @IzzyVIII
Steph Asauskas |   history app · frontend pages, timeline, dashboard · README, WORKFLOW |   @activedutymodel
Su Gardner     |   llm app, resumes app, saved target careers · AWS deployment         |   @SuGardner18

*All members tested the app end-to-end.*



## Contributions
- **Alana Karp:** led the team and kept everyone on schedule. Built the `jobs` app: the O*NET client (`jobs/onet.py`), plus civilian search, military search, and skills-based job match endpoints. Worked on UX across the app (profile card, dashboard, credentials). Tested the full app end to end.
- **Liz Burk:** built the `accounts` app: sign-up and login with DRF token auth, the `Profile` model, `GET/PUT /api/profile/me/`, password rules, and name/city/phone validators. Built password reset by email (links expire after 1 hour). Set up Postgres and Django settings (required `SECRET_KEY`, `DEBUG` off by default). Worked on UX across the app. Tested the full app end to end.
- **Steph Asauskas:** built the `history` app (`Position` and `Credential` models, serializers, CRUD endpoints, 16 tests). Built the frontend pages: login/sign up, Experience (work + education, with pop-up forms), Target Careers, Resume (collapsible input section), STAR Answers, and Dashboard. Built the progress timeline, the resume contact info section (optional phone, LinkedIn, GitHub, website), the header, and the disclaimer footer. Wrote the README and WORKFLOW docs.
- **Su Gardner:** built the `llm` app (Claude client with mock mode, prompts, and validators for resumes, STAR answers, rewrites, and job fit) and the `resumes` app (`Resume`, `StarAnswer`, `JobFit`). Added saved target careers with descriptions and salary. Redesigned the Target Careers and Resume pages. Integrated the College Scorecard API (api.data.gov) for school name suggestions on the Experience page. Deployed the app to AWS EC2 with Docker, Nginx, and Caddy (automatic HTTPS).

**All team members contributed edits and additions to the user interface.**



## Screenshots
*(To-do: add images to `docs/`.)*

| Log In | Dashboard |
|---|---|
| ![Log In](docs/01-login.png) | ![Dashboard](docs/02-dashboard.png) |

| Experience | Target Careers |
|---|---|
| ![Experience](docs/03-experience.png) | ![Target Careers](docs/04-target-careers.png) |

| Resume | STAR Answers |
|---|---|
| ![Resume](docs/05-resume.png) | ![STAR Answers](docs/06-star-answers.png) |



## Tech stack
  Layer        |   Tools
---------------|-----------------------------------------------------------
Frontend       |   React 19, React Router 7, Vite 8
Backend        |   Python 3.12, Django 6.1, Django REST Framework (token auth), Gunicorn
Database       |   PostgreSQL 16
APIs           |   O*NET Web Services, Anthropic Claude, College Scorecard
Containers     |   Docker, Docker Compose
Deployment     |   AWS EC2, Caddy (HTTPS), Nginx



## Third-party APIs
- **O*NET Web Services (API v2):** civilian occupation data, military-to-civilian career matching, job descriptions, salary, and outlook. Used in `jobs/onet.py`, `jobs/details.py`, and `jobs/views.py`. Details are fetched once per occupation and saved to the database after that. Needs `ONET_API_KEY`.
- **Anthropic Claude:** writes the resume, STAR answers, STAR rewrites, and job-fit summaries. Used in `llm/client.py` and `llm/views.py`. Set `USE_MOCK_LLM=true` to use saved sample replies from `llm/mocks/` instead (no API key needed). The live site uses a paid API key from the Claude Console.
- **College Scorecard (U.S. Department of Education, via api.data.gov):** school name suggestions for the Education section (U.S. schools only). Used in `jobs/schools.py` and `jobs/views.py` (`school_search`). Needs a free key from api.data.gov, set as `COLLEGE_SCORECARD_API_KEY`.

Includes information from O*NET Web Services. O*NET® is a trademark of USDOL/ETA.



## Data model
```text
User ──> Profile                         (one)
User ──> Position, Credential            (many: work history, education + training)
User ──> TargetJob ──> Occupation        (many: saved civilian careers)
User ──> JobMatch ──> Occupation         (many: skills-based matches)
User ──> Resume ──> StarAnswer           (many)
User ──> JobFit                          (many)
MilitaryJobKeyword <──> Occupation       (many-to-many: military job → civilian careers)
```

  Model               |  App       |  Key fields
----------------------|------------|----------------------------------------------------------------
Profile               |  accounts  |  user, first/last name, phone (optional), city, state, branch, rank, military job (code or title), LinkedIn/GitHub/website URLs + website title (optional)
Position              |  history   |  user, experience_type (military/civilian, default military), title, start/end dates, duties, achievements · *military:* branch, rank, mos_code, unit · *civilian:* employer, location
Credential            |  history   |  user, credential_type (certification/training/award/education), name, issuer, date_earned, description
Occupation            |  jobs      |  onet_code, title, description, salary min/median/max, outlook, O*NET link
MilitaryJobKeyword    |  jobs      |  branch, code type, military title, keyword, related occupations
JobMatch              |  jobs      |  user, occupation, match score, matched skills, missing skills
TargetJob             |  jobs      |  user, occupation
Resume                |  resumes   |  user, target_job_title, onet_code, mos_code, content (JSON)
StarAnswer            |  resumes   |  resume, question, skill, tip, situation, task, action, result
JobFit                |  resumes   |  user, target_job_title, onet_code, content (JSON: summary, transfers, gaps)

Full CRUD: Position, Credential, Resume, StarAnswer (resumes and answers are created by the AI endpoints, then viewed, edited, and deleted through their own endpoints).



## API endpoints
Every endpoint requires a token except sign-up, login, and password reset.

  Area       |   Endpoints
-------------|----------------------------------------------------------------
Accounts     |   `POST /api/signup/` · `POST /api/login/` · `GET/PUT /api/profile/me/` · `POST /api/password-reset/` · `POST /api/password-reset/confirm/`
History      |   `/api/history/positions/` and `/api/history/credentials/` (list, create, retrieve, update, delete)
Jobs         |   `GET /api/jobs/civilian-search/` · `GET /api/jobs/military-search/` · `GET /api/jobs/matches/` · `GET/POST /api/jobs/target-jobs/` · `DELETE /api/jobs/target-jobs/<id>/` · `GET /api/jobs/occupation-details/` · `GET /api/jobs/school-search/`
LLM          |   `POST /api/llm/generate-resume/` · `POST /api/llm/resumes/<id>/generate-star/` · `POST /api/llm/star-answers/<id>/rewrite/` · `POST /api/llm/job-fit/`
Resumes      |   `/api/resumes/` and `/api/star-answers/` (list, retrieve, edit, delete) · `/api/job-fits/` (list, retrieve, delete)



## Project structure
```text
.
├── backend/
│   ├── star_civilian/
│   │   ├── accounts/        sign-up, login, profile, password reset
│   │   ├── history/         work history, education + training
│   │   ├── jobs/            O*NET search, military job lookup, target careers, school search
│   │   ├── llm/             Claude client, prompts, validators, mocks/
│   │   ├── resumes/         saved resumes, STAR answers, job fits
│   │   └── config/          Django settings + URLs
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   └── star-civilian/       React app (pages, components, hooks, css-styling)
├── nginx/                   serves the React build, proxies /api/ and /admin/ to Django
├── caddy/                   HTTPS in production
├── docker-compose.yml       local dev (Postgres + Django)
├── docker-compose.prod.yml  production (Postgres, Django, Nginx, Caddy)
├── setup.sh / stop.sh       start / stop local Docker
├── WORKFLOW.md              team git workflow
└── .env.example             environment variables
```



## Getting started
**Prerequisites:** Docker + Docker Compose, Node.js, and Git. Optional: an O*NET Web Services key, an Anthropic API key (optional: without one, set `USE_MOCK_LLM=true` and the app uses saved sample answers instead of calling Claude), and an api.data.gov key.

1. **Clone the repo**
```bash
git clone https://github.com/STAR-Civilian/Group1-Project.git
cd Group1-Project
```

2. **Set up environment variables**
```bash
cp .env.example .env
cp frontend/star-civilian/.env.example frontend/star-civilian/.env
```
Open `.env` and fill in the values:

  Group            |   Variables
-------------------|------------------------------------------------------------------
App                |   SECRET_KEY (required; e.g. `openssl rand -base64 50`), DEBUG, ALLOWED_HOSTS
Frontend / CORS    |   CORS_ALLOWED_ORIGINS
Database           |   DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
O*NET              |   ONET_API_KEY
College Scorecard  |   COLLEGE_SCORECARD_API_KEY
LLM                |   USE_MOCK_LLM, ANTHROPIC_API_KEY, LLM_MODEL · optional: LLM_RESUME_MODEL, LLM_RESUME_EFFORT
Password reset     |   FRONTEND_URL, FRONTEND_RESET_PATH · optional: EMAIL_HOST, EMAIL_PORT, EMAIL_USE_TLS, EMAIL_HOST_USER, EMAIL_HOST_PASSWORD, DEFAULT_FROM_EMAIL

Without `EMAIL_HOST`, password reset emails are printed in the backend logs instead of sent. Keep `DEBUG=True` locally.

Never commit `.env`. Only `.env.example` belongs in git.

3. **Start the backend** (Postgres + Django in Docker)
```bash
./setup.sh
```
This builds the containers and runs migrations. The API runs at http://localhost:8000. Stop it with `./stop.sh`.

4. **Start the frontend** (in a second terminal)
```bash
cd frontend/star-civilian
npm install
npm run dev
```
Open http://localhost:5173.

5. **(Optional) Create an admin user**
```bash
docker compose exec backend python manage.py createsuperuser
```

6. **Try it out:** sign up, add a position on Experience, pick a target career, generate a resume, then get STAR answers.



## Team workflow
See [WORKFLOW.md](WORKFLOW.md) for the full commands.
- Branch from `main`: `feature/<short-name>` or `fix/<short-name>`
- Never push straight to `main`
- Every PR: at least 1 approval
- Keep PRs small and single-purpose
- Disclose materially AI-generated code in the PR description
- After pulling, run migrations: `docker compose exec backend python manage.py migrate`



## Running tests
24 backend tests:
- **history (16):** positions + credentials models, CRUD, and owner-only access (another user's records return 404)
- **accounts (8):** profile rules: optional phone and rank, phone formatting (including international numbers), resume links saved as HTTPS, bad links rejected, website title

```bash
docker compose exec backend python manage.py test
```



## Deployment
Runs on AWS EC2 with Docker Compose (`docker-compose.prod.yml`). Images are published to Docker Hub as `sgardner18/star-civilian-api` and `sgardner18/star-civilian-web`.

Request path:
```text
Browser ──HTTPS──> Caddy ──> Nginx (web container)
                               ├── serves the React build
                               └── proxies /api/ and /admin/ ──> Django + Gunicorn (api container) ──> Postgres (db container)
```

Redeploy:
1. Build and push the images: `docker compose -f docker-compose.prod.yml build && docker compose -f docker-compose.prod.yml push`
2. On the server: `docker compose -f docker-compose.prod.yml pull && docker compose -f docker-compose.prod.yml up -d`, then run `migrate` in the `api` container.



## Security notes
- Every API route except sign-up, login, and password reset requires a token, and every query is scoped to the logged-in user.
- Passwords are checked against Django's password rules. Password reset links expire after 1 hour.
- Only work history, education, and target career details are sent to the LLM. Name, email, phone, and address are added to the resume afterward and never sent.
- Secrets live in `.env`, and the app won't start without a `SECRET_KEY`. `DEBUG` is off by default.
- Production uses HTTPS (Caddy), and the API port is only open to the server itself.



## AI disclosure
AI tools were used during development, as allowed by the Code Platoon project rules.



## About
Built by Steph Asauskas, Alana Karp, Su Gardner, and Liz Burk as the group project for the Code Platoon Full-Stack Software Engineering program.