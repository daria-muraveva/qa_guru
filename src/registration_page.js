import { expect } from '@playwright/test'

export class RegistrationPage {
    constructor(page) {
        this.page = page
		this.signUpLink = page.getByRole('link', { name: 'Sign up' })
        this.logInLink = page.getByRole('link', { name: 'Login' })
        this.nameInput = page.getByRole('textbox', { name: 'Your Name' })
        this.emailInput = page.getByRole('textbox', { name: 'Email' })
        this.passwordInput = page.getByRole('textbox', { name: 'Password' })
        this.signUpButton = page.getByRole('button', { name: 'Sign up' })
        this.logInButton = page.getByRole('button', { name: 'Login' })
    }

    // Регистрация нового пользователя
    async registration(user) {    
        const { name, email, password } = user;
        await this.signUpLink.waitFor({ state: 'visible' })
        await this.signUpLink.click()
        await this.nameInput.click()
        await this.nameInput.fill(name)
        await this.emailInput.click()
        await this.emailInput.fill(email)
        await this.passwordInput.click()
        await this.passwordInput.fill(password)
        await this.signUpButton.click()
    }

    // Авторизация пользователя
    async authorization(user) {
        await this.logInLink.waitFor({ state: 'visible' })
        await this.logInLink.click()
        await this.emailInput.click()
        await this.emailInput.fill(user.email)
        await this.passwordInput.click()
        await this.passwordInput.fill(user.password)
        await this.logInButton.click()
    }
}