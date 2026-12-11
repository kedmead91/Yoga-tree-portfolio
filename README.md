# yogacentreproject
A Project From  Studying  Cyber and Software Development at Tech Talent Academy

Task: The task was to create a webpage for a yoga centre with four types of yoga: Ashtanga, Hatha, Yin and Restorative.
The webpage has a timetable that uses JavaScript to fill in the class times and dates, and shows fully booked classes in a different colour.

Files for the project: 
- index.html
- styles.css
- main.js
- WebP images in the project folder
- Local Montserrat font files in the fonts folder
- Local Font Awesome files in the vendor/fontawesome-5.0.7 folder

Step 1: First I made the nav bar for my yoga centre website
Step 2: I Created the about the classes section.
Step 3: I created a table in HTML and CSS
Step 4: I sectioned my Javascript File into sections for selectors, eventlisteners and functions to make it more clear.
Step 5: I created the dates, times and classes in JavaScript.
Step 6: I used JavaScript to change the background colour and show which classes were fully booked.

Challenges: 
I had some challenges with my html and getting it to all fit together so it was clear for the user to see. 

How I solved it: I used W3 Schools and other documentation to study html and css further so I could understand furhter how to style the website and make
it all fit together to be clear for the user. 

## Running the site locally

Open the project folder and open `index.html` in a modern web browser. There is no build step or package installation needed. Keep the project files and folders together so the page can load its images, styles, JavaScript and local fonts.

## Timetable and demo booking

The timetable shows 16 example sessions from 1–7 March 2027. You can filter by class style, day and availability, and combine the filters. If there are no matching sessions, a message appears. Reset restores all 16 sessions, and fully booked sessions cannot be selected.

Selecting an available session opens a demo booking form with the class details. The form checks the name and email fields and displays a demo confirmation when they are valid. The site does not make real bookings, send form details, or save form entries.

## Contact buttons

The Email Us and Call Us buttons are placeholders. Selecting either displays a dismissible on-page notice that contact functionality is currently unavailable. No email address or phone number is configured, and the buttons do not open email or phone applications. The site does not place calls or send contact messages.

## How I worked

I built on my original coursework project, made edits myself and used GitHub Copilot to help with parts of the development, debugging and testing. I reviewed the suggested changes and worked through the JavaScript section by section to understand how it works.

## Testing and improvements

I used feedback from testing to improve the site as I worked on it.

- The timetable originally referred to “this week”, although it showed example dates. I changed the wording to make the example week clear. I also corrected a nested paragraph in the timetable description. The targeted Playwright retest passed.
- I improved colour contrast and keyboard focus behaviour using the accessibility testing feedback, then checked the changes.
- I optimised the images and added responsive WebP versions to reduce how much image data the page loads.
- I moved Montserrat and Font Awesome into the project so the site loads its fonts and icons locally. Browser checks confirmed they loaded successfully.

## Final Playwright checks

On 11 December 2026, I used Copilot and Playwright to check the desktop and mobile layouts. I tested the timetable filters, the demo booking form, the keyboard controls and both contact buttons. I also checked that the fonts and icons loaded from the project folder. These checks passed.
