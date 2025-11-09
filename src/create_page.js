import { expect } from '@playwright/test'

export class CreatePage {
    constructor(page) {
        this.page = page
        this.newArticleLink = page.getByRole('link', { name: 'New Article' })
        this.articleTitleInput = page.getByRole('textbox', { name: 'Article Title' })
        this.articleAboutInput = page.getByRole('textbox', { name: 'What\'s this article about?' })
        this.articleDescriptionInput = page.getByRole('textbox', { name: 'Write your article (in markdown)' })
        this.articleTagInput = page.getByRole('textbox', { name: 'Enter tags' })
		this.publishArticleButton = page.getByRole('button', { name: 'Publish Article' })
    }

// Создание новой статьи
    async makeArticle(article) {    
        const { articleTitle, description, text, tag } = article;
        await this.newArticleLink.waitFor({ state: 'visible' })
        await this.newArticleLink.click()
        await this.articleTitleInput.click()
        await this.articleTitleInput.fill(articleTitle)
        await this.articleAboutInput.click()
        await this.articleAboutInput.fill(description)
        await this.articleDescriptionInput.click()
        await this.articleDescriptionInput.fill(text)
        await this.articleTagInput.click()
        await this.articleTagInput.fill(tag)
        await this.publishArticleButton.click()
    }
}