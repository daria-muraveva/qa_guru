import { expect } from '@playwright/test'

export class MainPage {
    constructor(page) {
        this.page = page
        this.homeLink = page.getByRole('link', { name: 'Home' })
        this.newArticleLink = page.getByRole('link', { name: 'New Article' })
        this.yourFeedButton = page.getByRole('button', { name: 'Your Feed' })
        this.globalFeedButton = page.getByRole('button', { name: 'Global Feed' })
        this.articleTitleInput = page.getByRole('textbox', { name: 'Article Title' })
        this.articleAboutInput = page.getByRole('textbox', { name: 'What\'s this article about?' })
        this.articleDescriptionInput = page.getByRole('textbox', { name: 'Write your article (in markdown)' })
        this.articleTagInput = page.getByRole('textbox', { name: 'Enter tags' })
		this.publishArticleButton = page.getByRole('button', { name: 'Publish Article' })
        this.editLink = page.getByRole('link', { name: 'Edit Article' }).first()
        this.deleteButton = page.getByRole('button', { name: ' Delete Article' })
        this.updateArticleButton = page.getByRole('button', { name: ' Update Article' })
		this.likeButton = page.getByRole('button', { name: '0' }).first()
        this.checkArticle = page.getByRole('main')
        this.commentInput = page.getByRole('textbox', { name: 'Write a comment...' })
        this.addCommentButton = page.getByRole('button', { name: 'Post Comment' })
        this.previewLink = page.locator('.preview-link')
        this.articleContent = page.locator('.row.article-content')
        this.authorLink = page.locator('.author')
        this.profilePage = page.locator('.profile-page')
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

    // Редактирование статьи
    async editArticle() {
        await this.editLink.click()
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