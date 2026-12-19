# SkillBridge Campus

**Learn from Peers. Share What You Know.**

A free web platform where UIU students find approved peer tutors, book a session, chat, and leave a review.

Course: CSE 4165 Web Programming, Fall 2026, Section K
Team: Krypton

## The problem

Students often need help with a course or want to learn a skill like Python or Graphic Design. Help exists inside the university, but it is hard to find. Most people ask in random Facebook or WhatsApp groups, with no way to know who is reliable.

## Our idea

SkillBridge Campus puts everything in one place. A student searches for a tutor by subject and sends a request. The tutor accepts, and they agree a time and a way to meet (in person, Google Meet or Discord). They chat inside the site, and after the session the student leaves a rating and review. An admin approves every tutor. Everything is free.

## Users

- **Student**: browses subjects and tutors, requests sessions, chats, reviews tutors.
- **Tutor**: a student the admin has approved. Accepts or declines requests.
- **Admin**: approves tutor applications, manages subjects and users, handles reports.

Everyone signs up as a student, then can apply to become a tutor.

## Core features

- Sign up and log in with a UIU email
- Profile with an optional WhatsApp number
- Tutor application and admin approval
- Subjects (courses and skills) and posts with search and filters
- Tutor list ranked by average rating
- Session requests: accept, decline, cancel, mark completed
- No double booking for a tutor
- Chat for each session
- Rating and review after a completed session
- Reports and admin moderation
- Separate dashboards for student, tutor and admin

## Tech stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python, Django
- Database: SQLite (Django ORM)

## Progress

- [x] Frontend pages (HTML and CSS)
- [ ] Backend: Django models, views and database
- [ ] Connect the pages to Django templates
- [ ] Tests

The frontend pages use sample data and the forms do not save anything yet.

## How to run

For now, open `frontend/index.html` in a browser. Open `frontend/pages.html` to see every page.

Once the backend is added:

```
pip install django
python manage.py migrate
python manage.py loaddata seed_data.json
python manage.py runserver
```

Then open http://127.0.0.1:8000/

## Folders

```
frontend/
  index.html      landing page
  pages.html      list of all pages
  public/         login, register, error pages
  student/        student pages
  tutor/          tutor pages
  admin/          admin pages
  static/css/     base.css (colours and basic reset)
```

Every HTML page has its own CSS file next to it with the same name (for example `student/dashboard.html` and `student/dashboard.css`). There is no JavaScript yet.

## How we work with Git

- Every member works on their own branch, named `feature_studentID` (for example `student-pages_0112330617`).
- We write clear commit messages that say what changed.
- When a feature works, we open a pull request into `main`.

## Team

| Member | Student ID | Features |
|---|---|---|
| Nafis Iqbal Neloy | 0112330617 | Student pages |
| | | |
| | | |
| | | |
