# Asthma Diagnosis Backend

> REST based backend for multiple medical projects with Somaiya Hospital.

[![Express.js](https://img.shields.io/badge/Express.js-%23404d59.svg?logo=express&logoColor=%2361DAFB)](#) [![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?logo=mongodb&logoColor=white)](#) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000)](#)

A centralized backend for multiple projects based on the [GOLD](https://goldcopd.org/wp-content/uploads/2024/12/Pocket-Guide-2025-v1.2-FINAL-covered-13Dec2024_WMV.pdf) and [GINA](https://ginasthma.org/2025-gina-severe-asthma-guide/) guidelines for the Somaiya Hospital. The backend exposes user data stored in MongoDB securely via a REST API using ExpressJS.

![Asthma diagnosis cover image](https://github.com/vinayakmalviya/AsthmaBackend/blob/master/images/github-cover.svg?raw=true)

## Routes

The backend supports 3 applications for the following diseases:

1. Asthma Diagnosis - this application is available [here](https://github.com/vinayakmalviya/AsthmaDiagnosis)
2. COPD Diagnosis
3. Pneumonia Diagnosis

Every application has routes at subpaths based on the disease name

1. `/asthma`
2. `/copd`
3. `/pneumonia`

Details regarding specific application routes can be found under `routes/<disease-name>routes.js`

## Getting started

Before getting started, make sure to setup `node` and `npm` for your OS. I would recommend using [nvm](https://github.com/nvm-sh/nvm) for simpler handling of node versions and installations along with [pnpm](https://pnpm.io/).

You'll also need a mongodb database for the backend. You can initialize and run the database anywhere and anyhow, just make sure the database url is accessible by the backend.

1. Clone the repo
   ```sh
   git clone https://github.com/vinayakmalviya/AsthmaBackend.git
   cd AsthmaBackend
   ```
2. Setup the database url under `server.js`
3. Install npm packages
   ```sh
   npm install # or use pnpm or bun
   ```
4. Start the dev server
   ```sh
   npm start
   ```

### Other commands

- `npm run populate` - loads the database with dummy data to get started
- `npm run build` - transpiles es5/6 to vanilla js for production build

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this project better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/amazing-feature`)
3. Commit your Changes (`git commit -m 'Add something awesome'`)
4. Push to the Branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

Distributed under the MIT license. See `LICENSE` for more information.
