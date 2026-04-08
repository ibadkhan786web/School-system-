# Greenwood Academy – School System Website

A complete multi-page school management website built with HTML, CSS and JavaScript.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero section, statistics, quick-access cards, announcements and upcoming events |
| About | `about.html` | School mission, vision, values and key facts |
| Students | `students.html` | Searchable student directory table with GPA, attendance and status |
| Teachers | `teachers.html` | Faculty profile cards with subject and experience details |
| Courses | `courses.html` | Subject catalogue cards with instructor and enrollment info |
| Admissions | `admissions.html` | 4-step online application form for prospective students |
| Contact | `contact.html` | Contact details and enquiry form |

## Structure

```
School-system-/
├── index.html        # Homepage
├── about.html        # About the school
├── students.html     # Student directory
├── teachers.html     # Teacher/faculty listing
├── courses.html      # Course catalogue
├── admissions.html   # Online student application form
├── contact.html      # Contact & enquiry form
├── css/
│   └── style.css     # Responsive stylesheet (CSS variables, grid, flexbox)
└── js/
    ├── main.js       # Mobile nav, animated counters, search filter, form handler
    └── admissions.js # Admissions form validation and success handler
```

## Features

- **Responsive design** – works on desktop, tablet and mobile
- **Animated statistics** – counters count up when scrolled into view
- **Live search** – filter the student table in real time
- **Contact form** – client-side submission with success feedback
- **Sticky navbar** with mobile hamburger menu
- No build tools or external dependencies required – open `index.html` directly in a browser
