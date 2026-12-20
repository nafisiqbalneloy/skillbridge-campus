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

- Frontend: HTML, CSS
- Backend: Python, Django
- Database: SQLite (Django ORM)
