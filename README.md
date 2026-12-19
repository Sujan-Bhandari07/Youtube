<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=0,12,24&height=240&section=header&text=YouTube%20Clone&fontSize=58&fontColor=ffffff&fontAlignY=38&animation=twinkling&desc=React%20%C2%B7%20Vite%20%C2%B7%20Redux%20Toolkit%20Query&descSize=20&descAlignY=60" alt="YouTube Clone"/>

<a href="https://github.com/Sujan-Bhandari07/youtube-clone">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=FF3B3B&center=true&vCenter=true&width=760&height=45&lines=A+frontend-only+YouTube+clone;Built+with+React+%2B+Vite+%2B+JavaScript;Data+fetching+with+RTK+Query;No+backend+needed" alt="Typing animation"/>
</a>

<br/>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Redux Toolkit](https://img.shields.io/badge/RTK%20Query-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Frontend Only](https://img.shields.io/badge/Frontend-Only-16A34A?style=for-the-badge)

<br/>

[About](#about) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Environment Variables](#environment-variables) · [Project Structure](#project-structure) · [How RTK Query Is Used](#how-rtk-query-is-used)

</div>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## About

A YouTube clone built as a **frontend-only** project. There is no custom backend: the app talks directly to a video API and uses **RTK Query** to fetch, cache, and manage server data. It is built with React and plain JavaScript on top of Vite for fast development and hot module replacement.

## Features

- Browse videos on the home page
- Search for videos
- Watch a video in the player page
- Fast loading with RTK Query caching, so repeated requests are not refetched needlessly
- Loading and error states handled through RTK Query hooks
- Responsive layout

> [!NOTE]
> Trim this list to match what your app actually does. Add items such as categories, related videos, or comments once they are built.

## Tech Stack

<table>
  <tr>
    <td><b>Library</b></td>
    <td><img src="https://skillicons.dev/icons?i=react,vite,js&theme=dark" alt="React, Vite, JavaScript"/></td>
  </tr>
  <tr>
    <td><b>State and data fetching</b></td>
    <td><img src="https://skillicons.dev/icons?i=redux&theme=dark" alt="Redux Toolkit"/> Redux Toolkit and RTK Query</td>
  </tr>
  <tr>
    <td><b>Tooling</b></td>
    <td><img src="https://skillicons.dev/icons?i=git,github,vscode&theme=dark" alt="Tools"/> ESLint</td>
  </tr>
</table>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Sujan-Bhandari07/youtube-clone.git
cd youtube-clone
```

Install dependencies:

```bash
npm install
```

Create a `.env` file (see below), then start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment Variables

Since there is no backend, the API key lives in the frontend. Create a `.env` file in the project root:

```env
VITE_API_KEY=your_api_key_here
VITE_BASE_URL=your_api_base_url_here
```

Vite only exposes variables that start with `VITE_`. Read them in code with:

```js
const apiKey = import.meta.env.VITE_API_KEY;
```

> [!WARNING]
> Anything in a frontend `.env` file ends up in the built JavaScript, so users can see it. Do not commit your `.env` file, and restrict your API key (for example by allowed domains) in your API provider's dashboard.

## Project Structure

```text
youtube-clone/
├── public/
├── src/
│   ├── app/
│   │   └── store.js          # Redux store
│   ├── services/
│   │   └── youtubeApi.js     # RTK Query API slice
│   ├── components/           # Reusable UI components
│   ├── pages/                # Home, Search, Watch pages
│   ├── App.jsx
│   └── main.jsx
├── .env
├── index.html
└── package.json
```

> [!NOTE]
> Adjust the folder names to match your actual project.

## How RTK Query Is Used

All API calls live in one place, an API slice created with `createApi`. Each endpoint automatically generates a React hook.

```js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const youtubeApi = createApi({
  reducerPath: "youtubeApi",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_BASE_URL }),
  endpoints: (builder) => ({
    getVideos: builder.query({
      query: (category) => `/videos?category=${category}`,
    }),
    searchVideos: builder.query({
      query: (term) => `/search?q=${term}`,
    }),
  }),
});

export const { useGetVideosQuery, useSearchVideosQuery } = youtubeApi;
```

Using a generated hook inside a component:

```jsx
const { data, isLoading, error } = useGetVideosQuery("trending");
```

RTK Query handles loading state, errors, and caching, so there are no manual `useEffect` and `useState` fetch calls.

## Available Scripts

| Command | Description |
|:--|:--|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Contributing

Suggestions and improvements are welcome. Fork the repository, create a branch, commit your changes, and open a pull request.

## License

No license has been specified for this repository.

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=14&duration=4000&pause=1500&color=94A3B8&center=true&vCenter=true&width=480&height=30&lines=Keep+learning.+Keep+building.;Made+by+Sujan+Bhandari" alt="Footer"/>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=0,12,24&height=110&section=footer&animation=twinkling" alt="Footer wave"/>

</div>
