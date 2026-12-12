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
On the homepage where the component is found, it first displays "Loading latest activity..." followed by the most recent repo that I had pushed to and its details. As soon as the component is added to the dom it sets renders with a state of loading thus allowing for the component to render with the loading text. Following this, it tries to fetch the most recent github repo that I have pushed to and when it succeeds it renders with a state of success where all the information is rendered. 

When the request is blocked the component shows the error and provides a retry button while the rest of the page stayed usable. When catching an error during fetching, the state error is passed along with the error message and the button that appears calls the fetch again when clicked. thus When the request is unblocked and I retry, the content loads like in the success state

When JavaScript is disabled, the navbar displays "JavaScript is off or is unsupported; theme switching and Github tracker widget are unavailable."

## Question 3A:
Consider `/projects/index/shore/`, HTML is generated at build time when `npm run build` is run. getStaticPaths() in src/pages/projects/\[id\].astro creates a route for each markdown file in `src/collections/projects` and Astro renders shore.md through the template and Layout.astro in the `src/astro/`. Because the page is prebuilt a visitor can read the whole page before any JavaScript runs.

## Question 4B:
A teammate would be able to add a project by copying a template file, filling in the fields, and rebuilding. In the case that they forget some field, the build should stop and tell them what fields are wrong adn from which file. 

For the maintainer, adding some entry becomes a simple step by step process where they copy the template, fill in the required fields, and build. Visitors get an indirect change as a benefit as certain fields become required and thus content can't be empty.

My code already does this in content.config.ts where fields in each md file are defined. If I add a template file for people to copy, they should be able to do this. A tradeoff however is that the validation means that a mistake can prevent the page from being built. 

## Question 5:
After sending function that fetches my most recent repo, ChatGPT provided the following response:

![first snippet](/readmeimgs/first.png)
![second snippet](/readmeimgs/second.png)
![third snippet](/readmeimgs/third.png)

Chat recomended that I move the error handling into a new function to be reused in the case that other functions need similar error handling . In github-component.js the many different error states that are possible gives valid reason for it to come to that suggestion. 

I would adopt this suggestion given that I may want to utilize other API that could utilize the same error handling. It also isn't a significant change that would completely affect the component. In the case that I do end up making this change I would test it first by making sure that the API that I use it with use the same error handling. 