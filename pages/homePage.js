class HomePage {
  constructor(page) {
    this.page = page;
    this.url = 'https://gorest.co.in/';
    
    // Selectors
    this.selectors = {
      usersLink: 'a[href="/public/v2/users"]',
      apiDocsLink: 'text=API Documentation',
      createUserBtn: 'text=Create User',
      usersList: '.users-list',
      searchInput: 'input[placeholder="Search users"]'
    };
  }

  async navigate() {
    await this.page.goto(this.url);
  }

  async clickUsersLink() {
    await this.page.click(this.selectors.usersLink);
  }

  async searchUser(email) {
    await this.page.fill(this.selectors.searchInput, email);
    await this.page.press(this.selectors.searchInput, 'Enter');
  }

  async isUserVisible(userName) {
    return await this.page.isVisible(`text=${userName}`);
  }
}

module.exports = { HomePage };