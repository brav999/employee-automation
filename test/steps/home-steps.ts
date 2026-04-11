import IosHomePage from '../page/ios/home.page'
import AndroidHomePage from '../page/android/home.page'

export const homeSteps = {

    async headerTitleIsVisible(){
        const HomePage = driver.isAndroid ? AndroidHomePage : IosHomePage
        await expect(HomePage.headerTitle).toBeDisplayed()
    },
}