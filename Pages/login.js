class LoginPage {

    constructor(page) {

        //locators
        this.page = page;
        this.Username_textbox = page.getByPlaceholder('Login');
        this.Password_textbox = page.getByPlaceholder('Password');
        this.login_Button = page.getByRole('button', { name: 'Sign In' });
    }

    async loginPageGoto() {
        await this.page.goto('https://webmail.changepond.com/aurora9/');
    }


    //actions

    async  login(username, password) {
        await this.Username_textbox.fill(username);
        await this.Password_textbox.fill(password);
        await this.login_Button.click();
    }
}
export { LoginPage };
