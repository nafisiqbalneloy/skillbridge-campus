SkillBridge Campus - frontend
Double-click index.html to open the site. Open pages.html to see every screen in one list (30 pages).
No server or Python is needed. Pages use sample data. Forms do not save anything yet.

Folders:
  index.html, pages.html   landing page and the list of all pages
  public/    login, register, 403, 404
  student/   student pages
  tutor/     tutor pages
  admin/     admin pages
  static/css/base.css      only colours (variables) and basic reset
  Each page has its own CSS file next to it, same name, with all that page's styles
  (example: student/dashboard.html and student/dashboard.css)
  No JavaScript yet.

The landing page is the only page with a footer.
Different states of one page (empty, error, pending and so on) will be shown by Django with the same template.
