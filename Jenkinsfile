pipeline {
    agent any

    stages {
        stage('Build') {
            agent {
                docker{
                    image 'node:26-alpin'
                    reuseNode true
                }
            }
            steps {
                sh '''
                    ls -al
                    node --verion
                    npm --version
                    npm ci
                    npm run build
                    ls -al
                '''
            }
        }

        stage('Test') {
            steps {
                echo 'Test stage'
            }
        }
    }
}
