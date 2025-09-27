import { expect } from '@wdio/globals'
import { loginSteps } from 'test/steps/login-steps'


describe('My Login application', () => {
    it('should login with valid credentials', async () => {

        await loginSteps.login('tomsmith', 'SuperSecretPassword!')
    })
})

