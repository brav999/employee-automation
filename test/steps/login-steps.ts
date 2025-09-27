import IosLoginPage from '../page/ios/login.page'
import AndroidLoginPage from '../page/android/login.page'

const LoginPage = driver.isAndroid ? AndroidLoginPage : IosLoginPage

export const loginSteps = {
    login: async (username: string, password: string) => {
        await LoginPage.login(username, password)
    }
}