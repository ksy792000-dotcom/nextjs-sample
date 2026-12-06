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
                '''
            }
        }
    }
}
