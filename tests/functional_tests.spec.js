import { test, expect } from '@playwright/test';
import { createUser, createArticle } from '../src/fixtures.js';
import { RegistrationPage, CreatePage, ArticlePage, HomePage } from '../src';

const URL = 'https://realworld.qa.guru';

test.describe('Функциональные тесты для realworld.qa.guru', ()=> {

test.describe('Проверка действий со статьями', ()=> {
    test.beforeEach(async ({ page }) => {
        await page.goto(URL)
    })

    test('Создание новой статьи', async ({ page }) => {
        const user = createUser();
        const article = createArticle();
        const registrationPage = new RegistrationPage(page);
        const createPage = new CreatePage(page);
        const articlePage = new ArticlePage(page);
        await registrationPage.registration(user); // регистрация пользователя
        await createPage.makeArticle(article); // создание статьи
        await expect(articlePage.checkArticle).toContainText(article.articleTitle); // провкерка существования статьи
    })

    test('Редактирование статьи', async ({ page }) => {
        const user = createUser();
        const article = createArticle();
        const registrationPage = new RegistrationPage(page);
        const createPage = new CreatePage(page);
        const articlePage = new ArticlePage(page);
        await registrationPage.registration(user);
        await createPage.makeArticle(article); // создание статьи
        await articlePage.editArticle(); // редактирование статьи
        await expect(articlePage.checkArticle).toContainText('New title'); // проверка изменения названия статьи
    })

    test('Добавление комментария', async ({ page }) => {
        const user = createUser();
        const article = createArticle();
        const registrationPage = new RegistrationPage(page);
        const createPage = new CreatePage(page);
        const articlePage = new ArticlePage(page);
        await registrationPage.registration(user);
        await createPage.makeArticle(article); // создание статьи
        await articlePage.addComment(); // добавление комментария
        await expect(articlePage.checkArticle).toContainText('New comment 1'); // проверка добавления комментария
    })

    test('Открытие чужой статьи', async ({ page }) => {
        const user = createUser();
        const registrationPage = new RegistrationPage(page);
        const homePage = new HomePage(page);
        const articlePage = new ArticlePage(page);
        await registrationPage.registration(user);
        await homePage.openArticle(); // открытие статьи
        await expect(articlePage.articleContent).toBeVisible(); // проверка открытия статьи
    })

    test('Переход в профиль автора статьи', async ({ page }) => {
        const user = createUser();
        const registrationPage = new RegistrationPage(page);
        const homePage = new HomePage(page);
        const articlePage = new ArticlePage(page);
        await registrationPage.registration(user);
        await homePage.openProfileAuthor(); // открытие профиля автора
        await expect(articlePage.profilePage).toBeVisible(); // проверка перехода в профиль автора
    })
    })
})