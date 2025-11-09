import { expect } from '@playwright/test'

export class HomePage {
    constructor(page) {
        this.page = page
        this.globalFeedButton = page.getByRole('button', { name: 'Global Feed' })
        this.previewLink = page.locator('.preview-link')
        this.authorLink = page.locator('.author')
    }

// Открытие чужой статьи
    async openArticle() {
        await this.globalFeedButton.click()
        await this.previewLink.first().click()
    }

// Переход в профиль автора статьи
    async openProfileAuthor() {
        await this.globalFeedButton.click()
        await this.previewLink.first().click()
        await this.authorLink.first().click()
    }
}  


