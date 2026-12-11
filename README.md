## Build and Preview Instructions

Run all commands from inside the `ssg-exercise/` folder and ensure that the node version v22.23.4 or up:
```sh
node -v
cd ssg-exercise
npm install
npm run build
npm run preview
```
The generated site is written to the `dist/` folder.

## Rebuild Checks

The shared layout is `src/layouts/Layout.astro`, which uses `src/components/Navbar.astro` and `src/components/Footer.astro`. Changing any of these files rebuilds and updates all pages:

Home: https://adorable-lolly-c4d4b8.netlify.app/

About: https://adorable-lolly-c4d4b8.netlify.app/about-me/

Project List: https://adorable-lolly-c4d4b8.netlify.app/projects-page/

SHORE Project Page: https://adorable-lolly-c4d4b8.netlify.app/projects/shore/

Out The Archive Project Page: https://adorable-lolly-c4d4b8.netlify.app/projects/outthearchive/

Rendezview Project Page: https://adorable-lolly-c4d4b8.netlify.app/projects/rendezview/

## Portfolio Walkthrough

## Question 1:
My site is for recruiters and other individuals who are interested in my carear as a Frontend Developer and UI/UX designer. Here these people are able to see all my previous projects, know more about me, and find out what I'm currently working on. 

On the Home Page at (https://adorable-lolly-c4d4b8.netlify.app/), users are able to follow the navbar filled with links to my about page, projects page, my resume, and a link to a contact form. 

In order to see what I'm currently working on, these visitors can see the web component on the home page describing the most recent personal public repository that I have pushed to. This allows them to see what I'm working on by following the link as well as seeing how frequently I put things out. Being on the home page, this component can allow visitors to easily see this without having to look for my github profile. 

The shared layout is in `src/layout/Layout.astro` which allows every page to wrap its content in. The actual page content is defined in each file in `src/pages/` where the about page, home page, and project list page are. We also have the individual project content in the `src/collections/projects/` where the document `src/pages/projects/\[id\].astro` generates all their content as a page. The component is defined in `src/scripts/github-component.js` where it is placed in the home page `src/pages/index.astro`. 

The generator at build time turns my layouts, pages, and Markdown project files into HTML in dist/. In the browser, as soon as github-component.js is loaded it checks the local storage if the user had previously set it to be visible, the component is then added to the dom where it fetches the data from my most recent repo and displays it if it is successful or displays an error and a retry button on failure. 

## Question 2: 
