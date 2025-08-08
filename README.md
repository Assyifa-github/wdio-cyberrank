# WebDriverIO Project

This project uses **WebDriverIO** to automate browser tests for your application. It is configured to run tests using the **Mocha** framework.

## Prerequisites

Ensure that you have the following installed:

- **Node.js** (>=12.0.0)
- **npm** (Node Package Manager)

You can check if Node.js and npm are installed by running:

```bash
node -v
npm -v

# Setup
# Clone
git clone https://github.com/
cd your-repository-name

# Install project dependencies:
npm install
# This will install WebDriverIO, Mocha, chromedriver, and other required packages.

# Running Tests
npx wdio run wdio.conf.js
# This will execute the tests defined in the test/specs directory.

### How to use:

1. **Install dependencies**:
   After setting up your project, install the dependencies by running `npm install` in your project directory.

2. **Run tests**:
   To run your WebDriverIO tests, use `npx wdio run wdio.conf.js`. 
   
   This will run all the tests that are defined in the specs directory, according to the configuration in the wdio.conf.js file.