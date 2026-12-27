// Jenkinsfile.windows
// Declarative Jenkins pipeline for Windows build agents


/*
Pipeline Stages:
1. Checkout: Checks out the source code from the repository.
2. Install Dependencies: Installs project dependencies using npm ci.
3. Install Playwright Browsers & Dependencies: Installs Playwright browsers and copies the .env.example file to .env if it doesn't exist.
4. Run Playwright Tests: Executes the selected Playwright test suite with the specified browser and mode (headless or headed).
5. Post Actions: Archives and publishes available test reports, then sends an email notification.
6. Email Notification: Sends an email notification with the build status and links to the reports.
7. Parameters: Allows users to select the test suite, browser, and mode for the test execution.

*/

pipeline {
  agent any
  tools {
    git 'Default'
  }
  options { timestamps() }
  parameters {
    choice(
      name: 'TEST_SUITE',
      choices: ['test:e2e', 'test:master', 'test:sanity', 'test:regression', 'test:api', 'test:web', 'test:datadriven'],
      description: 'Select the test suite to run'
    )
    choice(
      name: 'BROWSER',
      choices: ['chromium', 'firefox', 'webkit'],
      description: 'Select the browser for tests'
    )
    choice(
      name: 'MODE',
      choices: ['headless', 'headed'],
      description: 'Run tests in headless or headed mode'
    )
  }
  environment {
    NODE_ENV = 'test'
    CI = '1'
  }
  stages {
    stage('🔄 Checkout') {
      steps {
        checkout scm
      }
    }
    stage('📦 Install Dependencies') {
      steps {
         powershell 'npm ci'
      }
    }
    stage('🤖 Install Playwright Browsers & Dependencies') {
      steps {
        powershell 'npx playwright install --with-deps'
        powershell 'Copy-Item .env.example .env -ErrorAction SilentlyContinue'
      }
    }
    
    stage('▶️ Run Playwright Tests') {
      steps {
        script {
          def suite = params.TEST_SUITE
          def browserFlag = "--project=${params.BROWSER}"
          def modeFlag = params.MODE == 'headed' ? '--headed' : ''
          powershell "npm run ${suite} -- ${browserFlag} ${modeFlag}"
        }
      }
    }
  }
  post {
    always {
      script {
        // Archive generated reports
        archiveArtifacts(
          artifacts: 'reports/**,custom-report/**,allure-results/**',
          allowEmptyArchive: true
        )

        // Publish JUnit results when the XML report exists
        if (fileExists('reports/results.xml')) {
          junit(
            testResults: 'reports/results.xml',
            allowEmptyResults: false
          )
        } else {
          echo 'JUnit XML report not found.'
        }

        // Publish Allure results when available
        def allureFiles = findFiles(glob: 'allure-results/*')
        if (allureFiles.length > 0) {
          allure(
            includeProperties: false,
            results: [[path: 'allure-results']]
          )
        } else {
          echo 'Allure results not found.'
        }

        // Publish the Playwright HTML report when it exists
        if (fileExists('reports/index.html')) {
          publishHTML(target: [
            allowMissing: false,
            alwaysLinkToLastBuild: true,
            keepAll: true,
            reportDir: 'reports',
            reportFiles: 'index.html',
            reportName: 'Playwright HTML Report'
          ])
        } else {
          echo 'Playwright HTML report not found.'
        }

        // Publish the first custom HTML report when available
        def customReports = findFiles(glob: 'custom-report/*.html')
        if (customReports.length > 0) {
          publishHTML(target: [
            allowMissing: false,
            alwaysLinkToLastBuild: true,
            keepAll: true,
            reportDir: 'custom-report',
            reportFiles: customReports[0].name,
            reportName: 'Custom Test Report'
          ])
        } else {
          echo 'Custom HTML report not found. Skipping.'
        }

        def buildStatus = currentBuild.currentResult
        echo "Final Build Status: ${buildStatus}"

        def reportLinks = """
          <a href="${env.BUILD_URL}">Open Jenkins Build</a>
        """

        if (fileExists('reports/index.html')) {
          reportLinks += """
            |
            <a href="${env.BUILD_URL}Playwright_20HTML_20Report/">
              Open Playwright HTML Report
            </a>
          """
        }

        if (customReports.length > 0) {
          reportLinks += """
            |
            <a href="${env.BUILD_URL}Custom_20Test_20Report/">
              Open Custom Report
            </a>
          """
        }

        emailext(
          subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${buildStatus}",
          body: """
            <h2>Playwright Test Execution Report</h2>
            <p><b>Job:</b> ${env.JOB_NAME}</p>
            <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
            <p><b>Status:</b> ${buildStatus}</p>
            <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
            <p><b>Browser:</b> ${params.BROWSER}</p>
            <p><b>Mode:</b> ${params.MODE}</p>
            <p>${reportLinks}</p>
          """,
          to: 'ganobsuriya1@gmail.com',
          from: 'ganobsuriya1@gmail.com',
          replyTo: 'ganobsuriya1@gmail.com',
          mimeType: 'text/html'
        )
      }
    }
    success {
      powershell '''
        $resultPaths = @(
          'reports',
          'custom-report',
          'allure-results',
          'test-results'
        )

        foreach ($path in $resultPaths) {
          if (Test-Path -LiteralPath $path) {
            Remove-Item -LiteralPath $path -Recurse -Force
          }
        }
      '''
    }
  }
}
