import { test, expect } from '@playwright/test';
import { createUser, createArticle } from '../src/fixtures.js';
import { MainPage, RegistrationPage } from '../src';

const URL = 'https://realworld.qa.guru';

test.describe('Функциональные тесты для realworld.qa.guru', ()=> {

test.describe('Проверка действий со статьями', ()=> {
    test.beforeEach(async ({ page }) => {
        await page.goto(URL)
    })

    test('Создание новой статьи', async ({ page }) => {
        const article = createArticle()
        const user = createUser()
        const mainPage = new MainPage(page);
        const registrationPage = new RegistrationPage(page);
        await registrationPage.registration(user); // регистрация пользователя
        await mainPage.makeArticle(article); // создание статьи
        await expect(mainPage.checkArticle).toContainText(article.articleTitle); // провкерка существования статьи
    })

    test('Редактирование статьи', async ({ page }) => {
        const article = createArticle()
        const user = createUser()
        const mainPage = new MainPage(page);
        const registrationPage = new RegistrationPage(page);
        await registrationPage.registration(user);
        await mainPage.makeArticle(article); // создание статьи
        await mainPage.editArticle() // редактирование статьи
        await expect(mainPage.checkArticle).toContainText('New title'); // проверка изменения названия статьи
    })

    test('Добавление комментария', async ({ page }) => {
        const article = createArticle();
        const user = createUser();
        const mainPage = new MainPage(page);
        const registrationPage = new RegistrationPage(page);
        await registrationPage.registration(user);
        await mainPage.makeArticle(article); // создание статьи
        await mainPage.addComment(); // добавление комментария
        await expect(mainPage.checkArticle).toContainText('New comment 1'); // проверка добавления комментария
    })

    test('Открытие чужой статьи', async ({ page }) => {
        const user = createUser();
        const mainPage = new MainPage(page);
        const registrationPage = new RegistrationPage(page);
        await registrationPage.registration(user);
        await mainPage.openArticle(); // открытие статьи
        await expect(mainPage.articleContent).toBeVisible(); // проверка открытия статьи
    })

    test('Переход в профиль автора статьи', async ({ page }) => {
        const user = createUser();
        const mainPage = new MainPage(page);
        const registrationPage = new RegistrationPage(page);
        await registrationPage.registration(user);
        await mainPage.openProfileAuthor(); // открытие профиля автора
        await expect(mainPage.profilePage).toBeVisible(); // проверка перехода в профиль автора
    })
    })
})