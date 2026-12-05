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
                    npm --version
                    npm ci
                    npm run build
                '''
            }
        }

        stage('Test') {
            steps {
                sh '''
                    test -f .next/BUILD_ID
                    npm run lint
                    npm test
                '''
            }
        }

        stage('E2E') {
            steps {
                sh 'npm run test:e2e'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
                }
            }
        }
    }
}
