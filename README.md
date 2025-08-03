# Software Project: SmartMail – Thunderbird Add-On Development

<p align="center">
  <a href="https://www.frankfurt-university.de/de/hochschule/fachbereich-2-informatik-und-ingenieurwissenschaften/kontakt/professorinnen-und-professoren-im-fachbereich-2/eicke-godehardt/thunderbird-add-on/" target="blank"><img src="https://www.frankfurt-university.de/typo3conf/ext/dkd_fuas/Resources/Public/Images/logo.svg" width="120" alt="FRA UAS Logo" /></a>
</p>

This repository is a monorepo containing thunderbird extensions developed by students and teachers of the Frankfurt University of Applied Sciences.

Currently there are 3 extensions in development: <!-- Huzaifa!>   

1. [GenderIcons](extensions/genderIcons@fra-uas.de/README.md)
2. [SmartCompose](extensions/smartcompose@fra-uas.de/README.md)
3. [Unsubscribe](extensions/unsubscribe@fra-uas.de/README)

This project uses [yarn classic](https://classic.yarnpkg.com/lang/en/) in combination with the [yarn workspaces](https://classic.yarnpkg.com/en/docs/workspaces) feature for dependency management. 


## Table of Contents

- [Software Project: SmartMail – Thunderbird Add-On Development](#software-project-smartmail--thunderbird-add-on-development)
  - [Table of Contents](#table-of-contents)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
      - [Ignore / Accept self-signed SSL certificate of the FRA UAS GitLab server](#ignore--accept-self-signed-ssl-certificate-of-the-fra-uas-gitlab-server)
    - [Using Hot-Reload in development](#using-hot-reload-in-development)
      - [Setup](#setup)
        - [`THUNDERBIRD_EXEC_PATH`](#thunderbird_exec_path)
        - [`THUNDERBIRD_PROFILE_PATH`](#thunderbird_profile_path)
      - [Running an extension for development](#running-an-extension-for-development)
    - [Building an extension](#building-an-extension)
  - [Debugging Thunderbird](#debugging-thunderbird)
  - [Documentation](#documentation)
  - [Automatic Creation of `schema.json`](#automatic-creation-of-schemajson)
  - [Useful literature](#useful-literature)
    - [Thunderbird](#thunderbird)
      - [How to start with Thunderbird Extensions](#how-to-start-with-thunderbird-extensions)
      - [XUL Documentation](#xul-documentation)
      - [Extension API Documentation](#extension-api-documentation)
    - [Yarn](#yarn)
    - [Git](#git)
    - [JavaScript](#javascript)
    - [TypeScript](#typescript)

## Getting Started

### Prerequisites

1. Install [Node.js 16.13.0 LTS](https://nodejs.org/en/) (**Windows-Users:** Also make sure the "Tools for Native Modules" are installed, since the `sqlite` package needs them.)
2. Install [yarn](https://classic.yarnpkg.com/lang/en/) and [Python 3](https://www.python.org/)
3. Clone the repository.
4. Run `yarn` from the repository root to install dependencies.

#### Ignore / Accept self-signed SSL certificate of the FRA UAS GitLab server

In the past, some developers ran into issues while trying to clone the repository, because the GitLab server was using a self-signed SSL certificate. If you run into issues of this kind you can try solving your problems using the following command(s):

Run

```shell
git -c http.sslVerify=false clone https://<username>@10.18.2.28/godehardt/smart-mail.git
```

to clone the repository while disabling SSL verification _or_ run

```shell
git config --global http.sslVerify false
```

to disable SSL verification globally (:warning: **Not recommended**)

### Using Hot-Reload in development

Hot-Reload enables you to easily develop your web-extension while changes automatically trigger a reload of the thunderbird environment.
This repository uses the [`web-ext`](https://github.com/mozilla/web-ext) cli tool to enable you to use this feature.

> :warning: The `web-ext` cli tool is aimed at firefox or chromium based web-extensions, so using it is _experimental_ and might not work for
> every edge-case.

#### Setup

Create a `.env` file in the project root and paste in the contents of the [.env.example](.env) file. Fill in the environment values needed for the `web-ext` to work.

##### `THUNDERBIRD_EXEC_PATH`

This is the path that points to the Thunderbird executable. Check below for your platform.

<details>
<summary>Windows</summary>
<pre><code>C:\Program Files\Mozilla Thunderbird\thunderbird.exe</code></pre>
</details>
<br>
<details>
<summary>MacOS</summary>
<pre><code>/Applications/Thunderbird.app/Contents/MacOS/thunderbird</code></pre>
</details>
<br>
<details>
<summary>Linux</summary>
<pre><code>thunderbird</code></pre>
</details>
<br>

##### `THUNDERBIRD_PROFILE_PATH`

The path to your Thunderbird profile. This enables you to reuse a previously created profile, so that you don't have to create a new one every time you restart the software. For more information you can have a look in the official [docs](https://support.mozilla.org/en-US/kb/profiles-where-thunderbird-stores-user-data).

<details>
<summary>Windows</summary>
<pre><code>C:\Users\&lt;YOUR_USERNAME&gt;\AppData\Roaming\Thunderbird\Profiles\<YOUR_PROFILE_ID></code></pre>
</details>
<br>
<details>
<summary>MacOS</summary>
<pre><code>~/Library/Thunderbird/Profiles/&lt;YOUR_PROFILE_ID&gt;</code></pre>
</details>
<br>
<details>
<summary>Linux</summary>
<pre><code>/home/&lt;YOUR_USERNAME&gt;/.thunderbird/&lt;YOUR_PROFILE_ID&gt;</code></pre>
</details>
<br>

#### Running an extension for development

To use the hot reload for an extension you need to go into one of the extensions and run `yarn start`.
This will start a Thunderbird instance from your provided executable path with your desired profile, if specified, and add the extension to it.

### Building an extension

Building an extension is as simple as running `yarn build` inside the respective project folder. This will build and zip the extension using the `web-ext` package.

Build files can be found in the `dist` folder inside the repository root.

You may also build all extensions at once running `yarn build-all` from the repository root folder.


## Debugging Thunderbird

To debug Thunderbird you may use the built-in `Developer Toolbox` of Thunderbird. You can access it using the Menu `Tools --> Developer Tools --> Developer Toolbox` or by pressing the respective shortcut:

- Windows: `CTRL + Shift + I`
- MacOS: `⌥ + ⌘ + I`

This also enables you to use the inspector if you need to debug windows or XUL Code or HTML markup.

> Note that you can select which window to debug by clicking on the window icon in the top right and selecting the respective document in the dropdown

## Documentation

If you need further information considering the repository, git workflows or general information, please checkout the [documentation](docs/README.md).

## Automatic Creation of `schema.json`

The whole process of the automated schema generation is documented at [docs/SCHEMA.md](docs/SCHEMA.md)
## Useful literature

### Thunderbird

#### How to start with Thunderbird Extensions

- <https://developer.mozilla.org/en-US/Add-ons/Thunderbird/Building_a_Thunderbird_extension>
- <https://developer.thunderbird.net/add-ons/tb68> (Changes required to get Thunderbird working under 68; There are articles for future versions too)

#### XUL Documentation

- <https://www.xulplanet.com/>

#### Extension API Documentation

- <https://webextension-api.thunderbird.net/en/91/index.html>

### Yarn

- <https://www.cheatography.com/gregfinzer/cheat-sheets/yarn-package-manager/pdf/>

### Git

- <https://ndpsoftware.com/git-cheatsheet.html>
- <https://services.github.com/on-demand/downloads/github-git-cheat-sheet.pdf>
- <http://files.zeroturnaround.com/pdf/zt_git_cheat_sheet.pdf>
- <https://raw.githubusercontent.com/hbons/git-cheat-sheet/master/preview.png>
- <http://www.cheat-sheets.org/saved-copy/git-cheat-sheet.pdf>

### JavaScript

- <http://www.cheat-sheets.org/saved-copy/jsquick.pdf>
- <https://www.cheatography.com/davechild/cheat-sheets/javascript/pdf/>
- <http://www.cheat-sheets.org/saved-copy/javascript_cheat_sheet.pdf>
- <https://www.tutorialspoint.com/javascript/index.htm>
- <https://www.tutorialspoint.com/nodejs/>
- <https://www.tutorialspoint.com/es6/>

### TypeScript
See ['Typescript' in Project Documentation](docs/typescript.md)
