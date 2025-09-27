import IosHomePage from '../page/ios/home.page'
import AndroidHomePage from '../page/android/home.page'

const HomePage = driver.isAndroid ? AndroidHomePage : IosHomePage

export const homeSteps = {

    async headerTitleIsVisible(){
        await expect(HomePage.headerTitle).toBeDisplayed()
    },

    async validarInputDocumentoVisivel() {
        await expect(HomePage.inputDocument).toBeDisplayed()
    }
}