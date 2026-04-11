import { $ } from '@wdio/globals'

/**
 * sub page containing specific selectors and methods for a specific page
 */
class HomePage {
    /**
     * define selectors using getter methods
     */
    public get headerTitle () {
        return $('//android.widget.TextView[@text="TheApp"]');
    }
}

export default new HomePage();


