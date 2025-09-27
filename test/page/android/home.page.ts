import { $ } from '@wdio/globals'

/**
 * sub page containing specific selectors and methods for a specific page
 */
class HomePage {
    /**
     * define selectors using getter methods
     */
    public get headerTitle () {
        return $('//android.widget.TextView[@text="Seja bem-vindo ao Domínio para Você!"]');
    }

    public get inputDocument () {
        return $('~inputWelcomeScreenDocument');
    }
}

export default new HomePage();


