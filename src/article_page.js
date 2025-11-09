import { expect } from '@playwright/test'

export class ArticlePage {
    constructor(page) {
        this.page = page
        this.editLink = page.getByRole('link', { name: 'Edit Article' })
        this.articleTitleInput = page.getByRole('textbox', { name: 'Article Title' })
        this.updateArticleButton = page.getByRole('button', { name: ' Update Article' })
        this.checkArticle = page.getByRole('main')
        this.commentInput = page.getByRole('textbox', { name: 'Write a comment...' })
        this.addCommentButton = page.getByRole('button', { name: 'Post Comment' })
        this.articleContent = page.locator('.row.article-content')
        this.profilePage = page.locator('.profile-page')
    }

    // Редактирование статьи
    async editArticle() {
        await this.editLink.first().click()
        await this.articleTitleInput.click()
        await this.articleTitleInput.fill('New title')
        await this.updateArticleButton.click()
    }

    // Добавление комментария
    async addComment() {
        await this.commentInput.click()
        await this.commentInput.fill('New comment 1')
        await this.addCommentButton.click()
    }
}