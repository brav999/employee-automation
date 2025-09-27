import { $ } from '@wdio/globals'

/**
 * sub page containing specific selectors and methods for a specific page
 */
class HomePage {
    public get headerTitle () {
        return $('');
    }

    public get inputDocument () {
        return $('');
    }
}

export default new HomePage();


