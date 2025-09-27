import { homeSteps } from 'test/steps/home-steps'

describe('Validate Home Is Displayed', () => {
    it('should to see home', async () => {

        await homeSteps.headerTitleIsVisible()
        await homeSteps.validarInputDocumentoVisivel()
    })
})

