pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.65.2-noble'
            args '--ipc=host --init'
        }
    }

    environment {
        CI = 'true'
        NEXT_TELEMETRY_DISABLED = '1'
        NETLIFY_SITE_ID = '9c5c4207-2fa0-4a7d-b1e7-fb618732ba0d'
        NETLIFY_AUTH_TOKEN = credentials('netlify_token')
    }

    stages {
        stage('Build') {
            steps {
                sh '''
                    node --version
                    yarn --version
                    yarn install --frozen-lockfile
                    yarn build
                '''
            }
        }

        stage('Test') {
            steps {
                sh '''
                    test -f .next/BUILD_ID
                    yarn lint
                    yarn test
                '''
            }
        }

        stage('E2E') {
            steps {
                sh 'yarn test:e2e'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    npm install --prefix /tmp/netlify-cli --cache /tmp/.npm-cache --no-save netlify-cli@27.23.0
                    export PATH="/tmp/netlify-cli/node_modules/.bin:$PATH"
                    netlify --version
                    echo "Project Deploy.. Id:$NETLIFY_SITE_ID"
                    netlify status
                    netlify deploy --dir=out
                '''
            }
        }

        stage('Prod E2E') {
            environment {
                CI_ENVIRONMENT_URL = 'https://6b15056c1f466ea2d5ffca25--capable-bunny-3df13a.netlify.app'
                PLAYWRIGHT_HTML_OUTPUT_DIR = 'playwright-report-finally'
                PLAYWRIGHT_OUTPUT_DIR = 'test-results-finally'
            }
            steps {
                sh 'yarn test:e2e'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'playwright-report-finally/**, test-results-finally/**', allowEmptyArchive: true
                }
            }
        }
    }
}
